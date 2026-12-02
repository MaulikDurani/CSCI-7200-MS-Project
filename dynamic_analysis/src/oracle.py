"""
oracle.py -- the value check (M5). Run on its own, after `replay` and `analyze`:

    python src/fp.py oracle runs/ebay.com                 -> analysis/ebay.com/oracle_flow_features.csv, oracle_summary.csv

The taint labels over-approximate: a label on a flow means data moved, not that the feature's value is in what was sent. This script
asks the sharper question for every row of flow_features.csv: is the VALUE the script read for that feature actually in the request URL,
the request body, or the stored/written payload? Verdicts:

  confirmed   the value is in the sink (how: raw | url | json | base64 | hex | md5 | sha1 | sha256 ...)
  weak        found, but the value is short or common (e.g. 1280, en-US, 0), so it may be a coincidence
  not_found   the value was available and the sink was readable, and the value is not in it in any form we try
              (a script's own hash/concatenation of several values lands here too: it is "not shown", not "shown to be absent")
  not_checkable  no way to look: reason says why (no_value = nothing readable was logged for it, headers_only, no_sink_text,
                 value_truncated = only the first 4096 characters were logged and the prefix is not in the sink)

oracle_markup_requests.csv links markup flows (innerHTML) to the requests the parsed markup caused (an <img src=...> carrying the data).
Second file, oracle_recall.csv, goes the other way: every request the browser made is searched for the values scripts read (long ones only),
and pairs where a value is present but no label named that feature are listed. That is what the label tracking MISSED.

It reads capture.jsonl (reads, req, flow events) and the flow_features.csv written by `analyze`; it never changes either.
"""
import base64
import csv
import hashlib
import html
import json
import re
from collections import defaultdict
from pathlib import Path
from urllib.parse import quote, quote_plus, unquote, unquote_plus, urlsplit

HERE = Path(__file__).resolve().parent
WEAK_LEN = 6                       # values shorter than this are only trusted when they stand alone between non-alphanumerics, and are reported as weak
B64_TOKEN = re.compile(r"[A-Za-z0-9+/_-]{16,}={0,2}")


# ------------------------------------------------------------------------------------------------ value side
def value_text(v):
    """The string a script would have put in a request for this read value."""
    if isinstance(v, bool) or v is None:
        return None
    if isinstance(v, float) and v.is_integer():
        return str(int(v))
    return str(v)


def is_placeholder(t):
    return t is None or t in ("undefined", "null", "[?]", "") or (t.startswith("[") and t.endswith("]") and not t.startswith('["') and not t.startswith("[{")
                                                                  and not re.match(r"^\[[\d\-.]", t))


def leaves(t):
    """For a JSON list/object value: its scalar leaves, so [a,b,c] counts as found when the leaves are, wherever the script put them."""
    try:
        x = json.loads(t)
    except ValueError:
        return None
    out = []

    def walk(o):
        if isinstance(o, dict):
            for k in o:
                walk(o[k])
        elif isinstance(o, list):
            for k in o:
                walk(k)
        elif isinstance(o, (str, int, float)) and not isinstance(o, bool):
            s = value_text(o)
            if s and len(s) >= 3:
                out.append(s)
    walk(x)
    return out if isinstance(x, (dict, list)) else None


def forms(s):
    """Needle variants: (how, text). Hashes and encodings of the value."""
    b = s.encode("utf-8", "replace")
    out = [("raw", s),
           ("url", quote(s, safe="")), ("url", quote_plus(s)), ("url", quote(s, safe="-_.!~*'()")),
           ("json", json.dumps(s)[1:-1]), ("json", json.dumps(s, ensure_ascii=False)[1:-1]),
           ("hex", b.hex()), ("hex", b.hex().upper()),
           ("base64", base64.b64encode(b).decode()), ("base64", base64.urlsafe_b64encode(b).decode().rstrip("="))]
    for name in ("md5", "sha1", "sha256"):
        d = hashlib.new(name, b).digest()
        out += [(name, d.hex()), (name, d.hex().upper()), (name, base64.b64encode(d).decode().rstrip("=")),
                (name, base64.urlsafe_b64encode(d).decode().rstrip("="))]
    seen, uniq = set(), []
    for how, t in out:
        if t and (how, t) not in seen:
            seen.add((how, t))
            uniq.append((how, t))
    return uniq


# ------------------------------------------------------------------------------------------------ sink side
def decoded_views(text):
    """The sink text and what it decodes to, as (kind, text): as sent, percent-decoded (once, plus-as-space, twice), and base64 tokens decoded."""
    views = [("raw", text)]
    have = {text}

    def add(kind, t):
        if t not in have:
            have.add(t)
            views.append((kind, t))
    add("url", unquote(text))
    add("url", unquote_plus(text))
    add("url", unquote(unquote(text)))
    for _, base in list(views):
        for m in B64_TOKEN.findall(base):
            tok = m.rstrip("=")
            for dec in (base64.b64decode, base64.urlsafe_b64decode):
                try:
                    raw = dec(tok + "=" * (-len(tok) % 4))
                except Exception:
                    continue
                s = raw.decode("utf-8", "replace")
                if s and sum(c.isprintable() for c in s) >= 0.8 * len(s):
                    add("base64", s)
    return views


def standalone(needle, hay):
    """needle appears in hay as a whole token: digits are not part of a longer number (1280 in 1280x900 counts, in 12800 does not),
    other short text is not part of a longer word"""
    cls = "0-9" if needle.isdigit() else "A-Za-z0-9"
    pat = r"(?<![%s])%s(?![%s])" % (cls, re.escape(needle), cls)
    return re.search(pat, hay) is not None


def find(value, views):
    """(how, where_view_index) of the first way the value is found, or None."""
    for how, t in forms(value):
        for kind, h in views:
            if t in h:
                return kind if (how == "raw" and kind != "raw") else how
    return None


def check_value(t, views):
    """verdict for one value text against the sink views -> (verdict, how)"""
    weak = len(t) < WEAK_LEN
    if weak:
        hit = any(standalone(t, h) for k, h in views if k != "base64")
        return ("weak", "raw") if hit else ("not_found", "")
    how = find(t, views)
    if how:
        return "confirmed", how
    lv = leaves(t)
    if lv:
        strong = [x for x in lv if len(x) >= WEAK_LEN]
        pool = strong or lv
        found = sum(1 for x in pool if find(x, views))
        if pool and found / len(pool) >= 0.5:
            return "confirmed", "json_leaves"
    return "not_found", ""


# ------------------------------------------------------------------------------------------------ one capture
def load_events(path):
    ev = []
    with open(path, encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if line:
                try:
                    ev.append(json.loads(line))
                except ValueError:
                    pass
    return ev


def nofrag(u):
    return (u or "").split("#", 1)[0]


def sink_texts(events):
    """flow event index -> {"url": text, "body": text, "pay": text}, joining network flows to the request the browser actually made."""
    reqs = [e for e in events if e["k"] == "req"]
    used = set()
    out = {}
    for e in events:
        if e["k"] != "flow":
            continue
        s = {"url": nofrag(e.get("url")) if e.get("cls") in ("network", "resource", "navigation") else "", "body": "", "pay": e.get("pay") or ""}
        if e.get("cls") in ("network", "resource", "navigation") and e.get("url"):
            fu = nofrag(e["url"])
            cands = [r for r in reqs if id(r) not in used and (r["url"] == fu or (len(e["url"]) >= 400 and r["url"].startswith(fu)) or nofrag(r["url"]) == fu)]
            cands.sort(key=lambda r: (r["i"] < e["i"], abs(r["i"] - e["i"])))
            if cands:
                r = cands[0]
                used.add(id(r))
                s["url"] = r["url"]
                s["body"] = r.get("post_preview") or ""
                s["req"] = True
                s["req_i"] = r["i"]
        out[e["i"]] = s
    return out


def reads_index(events):
    idx = defaultdict(list)                         # (feature id, detail) -> [(i, reader, value, truncated, t)]
    for e in events:
        if e["k"] == "read":
            idx[(e["f"], e.get("d") or "")].append((e["i"], e.get("s") or "", e.get("v"), bool(e.get("trunc")), e.get("t", 0)))
    return idx


def cookie_parts(t):
    """document.cookie read value 'a=1; b=2' -> the individual cookie values and pairs (a write carries one cookie, not the whole jar)"""
    out = []
    for kv in (t or "").split(";"):
        kv = kv.strip()
        if "=" in kv:
            v = kv.split("=", 1)[1]
            if len(v) >= 4:
                out += [v, kv]
    return out


def candidate_values(idx, refined, detail, reader, flow_t):
    """texts the script could have sent for this feature: what that script read at or before the flow's page time (else any reader),
    or one key of an object read. Read events are merged and sent late, so their log position says nothing; their page time t does."""
    def pick(key):
        allr = idx.get(key, [])
        rows = [r for r in allr if r[4] <= flow_t] or allr
        mine = [r for r in rows if r[1] == reader]
        return mine or rows
    rows = pick((refined, detail)) or pick((refined, ""))
    texts = [(value_text(r[2]), r[3]) for r in rows]
    if not rows and "#" in refined:                     # result_keys refinement: the read holds the whole object, the label names one key
        base, key = refined.split("#", 1)
        for r in pick((base, "")):
            try:
                o = json.loads(r[2]) if isinstance(r[2], str) else r[2]
                if isinstance(o, dict) and key in o:
                    texts.append((value_text(o[key]), r[3]))
            except ValueError:
                pass
    if refined == "Document.cookie":
        texts = [(p, tr) for t, tr in texts for p in cookie_parts(t)]
    uniq, seen = [], set()
    for t, tr in texts:
        if t not in seen:
            seen.add(t)
            uniq.append((t, tr))
    return uniq


def check_capture(events, rows):
    """rows: flow_features.csv rows of this capture -> same rows with verdict columns"""
    idx = reads_index(events)
    sinks = sink_texts(events)
    flows = {e["i"]: e for e in events if e["k"] == "flow"}
    cache = {}
    out = []
    for r in rows:
        fi = int(r["flow_i"])
        res = {"verdict": "", "how": "", "where": "", "needle_len": "", "candidates": 0, "truncated": "", "reason": ""}
        s = sinks.get(fi)
        part = r["part"]
        if s is None:
            res.update(verdict="not_checkable", reason="no_sink_text")
        elif part == "headers":
            res.update(verdict="not_checkable", reason="headers_only")
        else:
            cands = candidate_values(idx, r["refined"], r["detail"], r["reader"], flows[fi].get("t", 0) if fi in flows else 0)
            cands = [(t, tr) for t, tr in cands if t is not None and not is_placeholder(t)]
            res["candidates"] = len(cands)
            if not cands:
                res.update(verdict="not_checkable", reason="no_value")          # not read as text before the flow: placeholder, boolean, async result, or reached by an object label
            else:
                where_texts = [("url", s["url"]), ("body", s["body"]), ("payload", s["pay"])]
                if not any(t for _, t in where_texts):
                    res.update(verdict="not_checkable", reason="no_sink_text")
                else:
                    best = None
                    rank = {"confirmed": 3, "weak": 2, "not_found": 1}
                    for t, trunc in cands:
                        for wname, wtext in where_texts:
                            if not wtext:
                                continue
                            key = (t, wname, wtext)
                            if key not in cache:
                                cache[key] = check_value(t, decoded_views(wtext))
                            v, how = cache[key]
                            if best is None or rank[v] > rank[best[0]]:
                                best = (v, how, wname, t, trunc)
                    v, how, wname, t, trunc = best
                    if v == "not_found" and all(tr for _, tr in cands):
                        res.update(verdict="not_checkable", reason="value_truncated", truncated="true", needle_len=len(t))   # only the first 4096 chars were logged: a hash of the whole value cannot be tested
                        out.append(dict(r, **{"oracle_" + k: x for k, x in res.items()}))
                        continue
                    res.update(verdict=v, how=how, where=wname if v != "not_found" else "", needle_len=len(t), truncated="true" if trunc else "")
        out.append(dict(r, **{"oracle_" + k: v for k, v in res.items()}))
    return out


# ------------------------------------------------------------------------------------------------ recall (the other direction)
RECALL_MIN = 8                     # only values this long are searched for without a label to point at them: shorter ones match by chance


URL_IN_MARKUP = re.compile(r"""(?:src|href|data|poster|action)\s*=\s*["']?([^"'\s>]+)""", re.I)


def markup_links(events):
    """markup flows (innerHTML ...) whose payload contains a URL the browser then requested: the label stops at the markup sink,
    but the data did leave through the request the parsed markup caused. -> {flow i: [request events]}"""
    reqs = [e for e in events if e["k"] == "req" and e.get("decision") != "served_html"]
    out = {}
    for e in events:
        if e["k"] != "flow" or e.get("cls") != "markup" or not e.get("pay"):
            continue
        cands = [html.unescape(u) for u in URL_IN_MARKUP.findall(e["pay"])]
        hits = []
        for r in reqs:
            for u in cands:
                u0 = nofrag(u)
                if len(u0) >= 20 and (r["url"] == u0 or r["url"].startswith(u0) or u0.startswith(r["url"])):
                    hits.append(r)
                    break
        if hits:
            out[e["i"]] = hits
    return out


def recall_capture(events, ents, year, cid):
    """Every request the browser made: is any value a script read in it, although no label said so? -> (missed rows, markup rows).
    This is what the labels MISSED (a boolean step, destructuring, eval, ...). It only sees values we logged, and only long ones.
    A value that is just part of a longer value also found in the request (appVersion inside the user agent) is not reported."""
    reads = {}                                          # (feature, value text) -> reader
    for e in events:
        if e["k"] == "read":
            vals = [value_text(e.get("v"))]
            if e["f"] == "Document.cookie":
                vals = [x for x in cookie_parts(vals[0]) if len(x) >= RECALL_MIN]
            for t in vals:
                if t is not None and len(t) >= RECALL_MIN and not is_placeholder(t):
                    reads.setdefault((e["f"], t), e.get("s") or "")
    sinks = sink_texts(events)
    labelled = defaultdict(set)                         # request i -> features the labels already named
    flow_feats = {}
    for e in events:
        if e["k"] == "flow":
            fs = {p["f"].split("#", 1)[0] for lst in (e.get("parts") or {}).values() for p in lst}
            flow_feats[e["i"]] = fs
            if e["i"] in sinks and sinks[e["i"]].get("req_i") is not None:
                labelled[sinks[e["i"]]["req_i"]] |= fs
    links = markup_links(events)
    via = {}                                            # request i -> (markup flow i, features that flow carried)
    mrows = []
    for fi, rs in links.items():
        for r in rs:
            via.setdefault(r["i"], []).append((fi, flow_feats.get(fi, set())))
            d = ents.dest(r["url"])
            mrows.append({"year": year, "capture_id": cid, "markup_flow_i": fi, "features": ";".join(sorted(flow_feats.get(fi, ()))), "req_i": r["i"],
                          "method": r.get("method", ""), "type": r.get("type", ""), "dest_domain": d["domain"], "dest_org": d["org"], "dest_vendor": d["vendor"],
                          "url": (r["url"] or "")[:200]})
    out = []
    if not reads:
        return out, mrows
    for r in events:
        if r["k"] != "req" or r.get("decision") == "served_html":
            continue
        views = decoded_views((r["url"] or "") + "\n" + (r.get("post_preview") or ""))
        found = [(f, t, reader) for (f, t), reader in reads.items() if find(t, views)]
        dest = ents.dest(r["url"])
        for f, t, reader in found:
            if f.split("#", 1)[0] in labelled.get(r["i"], ()):
                continue
            if any(len(t2) > len(t) and t in t2 for _, t2, _ in found):
                continue                                # part of a longer value that is also there (appVersion in the user agent)
            expl = [fi for fi, fs in via.get(r["i"], []) if f.split("#", 1)[0] in fs]
            out.append({"year": year, "capture_id": cid, "req_i": r["i"], "method": r.get("method", ""), "type": r.get("type", ""), "dest_domain": dest["domain"],
                        "dest_org": dest["org"], "dest_vendor": dest["vendor"], "url": (r["url"] or "")[:200], "feature": f, "reader": reader,
                        "how": find(t, views), "request_had_labels": "true" if labelled.get(r["i"]) else "false", "value_len": len(t),
                        "explained_by_markup_flow": ";".join(map(str, expl))})
    return out, mrows


# ------------------------------------------------------------------------------------------------ run
def run(run_dir, analysis_dir=None):
    run_dir = Path(run_dir)
    adir = Path(analysis_dir) if analysis_dir else HERE.parent / "analysis" / run_dir.name
    ff_path = adir / "flow_features.csv"
    if not ff_path.exists():
        raise SystemExit("%s not found: run `fp.py analyze %s` first" % (ff_path, run_dir))
    rows = list(csv.DictReader(open(ff_path, encoding="utf-8")))
    by_cap = defaultdict(list)
    for r in rows:
        by_cap[(r["year"], r["capture_id"])].append(r)
    out_rows = []
    for (year, cid), rs in sorted(by_cap.items()):
        p = run_dir / year / cid / "capture.jsonl"
        if not p.exists():
            continue
        out_rows += check_capture(load_events(p), rs)
    cols = list(out_rows[0]) if out_rows else []
    with open(adir / "oracle_flow_features.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=cols)
        w.writeheader()
        w.writerows(out_rows)
    from entities import Entities
    ents = Entities()
    rec, mk = [], []
    for p in sorted(run_dir.glob("*/*/capture.jsonl")):
        if (p.parent / "meta.json").exists():
            a, b = recall_capture(load_events(p), ents, p.parent.parent.name, p.parent.name)
            rec += a
            mk += b
    mcols = ["year", "capture_id", "markup_flow_i", "features", "req_i", "method", "type", "dest_domain", "dest_org", "dest_vendor", "url"]
    with open(adir / "oracle_markup_requests.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=mcols)
        w.writeheader()
        w.writerows(mk)
    rcols = ["year", "capture_id", "req_i", "method", "type", "dest_domain", "dest_org", "dest_vendor", "url", "feature", "reader", "how", "request_had_labels", "value_len",
             "explained_by_markup_flow"]
    with open(adir / "oracle_recall.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=rcols)
        w.writeheader()
        w.writerows(rec)
    print("recall: %d (request, feature) pairs where a value read by a script is in a request that no label named (%d of them explained by a markup flow); "
          "%d requests were caused by markup that carried labels" % (len(rec), sum(1 for r in rec if r["explained_by_markup_flow"]), len(mk)))
    summ = summarize(out_rows)
    scols = ["year", "tier", "cls", "sink", "dest_party", "rows", "confirmed", "weak", "not_found", "not_checkable"]
    with open(adir / "oracle_summary.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=scols)
        w.writeheader()
        w.writerows(summ)
    tot = defaultdict(int)
    for r in out_rows:
        tot[r["oracle_verdict"]] += 1
    print("%d flow-feature rows checked: %s -> %s" % (len(out_rows), ", ".join("%s %d" % (k, tot[k]) for k in ("confirmed", "weak", "not_found", "not_checkable")), adir))
    return out_rows


def summarize(rows):
    g = defaultdict(lambda: defaultdict(int))
    for r in rows:
        k = (r["year"], r["tier"], r["cls"], r["sink"], r["dest_party"])
        g[k]["rows"] += 1
        g[k][r["oracle_verdict"]] += 1
    return [dict(zip(("year", "tier", "cls", "sink", "dest_party"), k), **v) for k, v in sorted(g.items())]
