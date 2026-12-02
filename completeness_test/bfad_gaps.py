#!/usr/bin/env python3
"""
bfad_gaps.py - compare BFAD's 2021 live crawl with your Wayback archive, fill the gaps, and widen the hook list.
Self-contained: needs only Python 3, plus psycopg2 or pg8000 for the database, and playwright for `hooks`.

Example run:
  python bfad_gaps.py gaps  --site wayback\\cnn.com --site wayback\\coinbase.com --year 2021 --out gaps_out --fill
  python bfad_gaps.py gaps  --site wayback\\cnn.com --live-jsonl live.jsonl --year 2021
  python bfad_gaps.py gaps  --site wayback\\cnn.com --year 2021 --save-live live.jsonl      (run where the database is)
  python bfad_gaps.py hooks --domain cnn.com --domain coinbase.com --apply          (hooks.js defaults to ../dynamic_analysis/src/hooks.js)

Output:
  gaps   gaps_out/gaps.csv              one row per live script: status archived | partial | listed_not_saved | not_in_html
         gaps_out/coverage_summary.csv  counts per domain
         gaps_out/gaps_by_capture.csv   one row per snapshot and live script: saved | listed_not_saved | absent, and whether
                                        another snapshot has it (gap_confirmed) or none does (unverified)
         gaps_out/coverage_by_capture.csv  one row per snapshot: counts, loss %, days from --crawl-date
         --fill: <site>/fills/fills.jsonl, fills/files/*.js, fills/unfillable.csv (live scripts BFAD stored no source for)
  hooks  cov_out/api_usage.csv, extra_apis.csv, skipped_hot.csv; --apply writes extra_apis into BFAD_EXTRA in hooks.js
"""
import argparse
import csv
import hashlib
import json
import re
import sys
from collections import Counter
from datetime import datetime
from pathlib import Path
from urllib.parse import urlsplit

DSN = "host=localhost port=5432 dbname=experiment2 user=jane_doe password=never_gonna_give_you_up"
HASH = re.compile(r"(?<=[-._~])[0-9a-f]{8,}(?=[-._~]|$)|(?<=[-._~])[A-Za-z0-9_]{20,}(?=\.js|[-._~]|$)")
ENC = re.compile(r"-(br|gzip|deflate)(?=\.js$|$)")
API = re.compile(r"^[A-Z][A-Za-z0-9]*\.[A-Za-z_][A-Za-z0-9_]*$")


def clean(u):
    return str(u or "").strip().strip('"')


def host(u):
    u = clean(u).lower()
    return urlsplit(u if "//" in u else "//" + u).hostname or ""


def bare(d):
    return host(d).removeprefix("www.")


def norm(u):
    s = urlsplit(clean(u))
    path = ENC.sub("", HASH.sub("", s.path))
    path = re.sub(r"[-._~]+(?=\.)", "", path)
    path = re.sub(r"/\d+(?:\.\d+){1,3}(?=/)", "/{v}", path)
    return s.netloc.lower().removeprefix("www.") + path


def connect(dsn):
    try:
        import psycopg2
        return psycopg2.connect(dsn)
    except ImportError:
        import pg8000.dbapi as pg
        kv = dict(p.split("=", 1) for p in dsn.split())
        return pg.connect(host=kv["host"], port=int(kv["port"]), database=kv["dbname"], user=kv["user"], password=kv["password"])


def domain_of(row, domains):
    h = host(row.get("dom_name"))
    return next((d for d in domains if h == d or h.endswith("." + d)), None)


def load_live(a, domains, code=True):
    if a.live_jsonl:
        rows = [json.loads(l) for l in open(a.live_jsonl, encoding="utf-8") if l.strip()]
    else:
        rx = r"^https?://([^/:]*\.)?(%s)(:[0-9]+)?(/|$)" % "|".join(re.escape(d) for d in domains)
        con = connect(a.pg)
        cur = con.cursor()
        cur.execute("SELECT script_name, script_id, ori_name, dom_name, " + ("code" if code else "left(code, 300)") +
                    ", APIs FROM script WHERE dom_name ~* %s ORDER BY script_id", (rx,))
        rows = [dict(zip(("script_name", "script_id", "ori_name", "dom_name", "code", "APIs"), r)) for r in cur]
        con.close()
    rows = [dict(r, code=r.get("code") or "", APIs=r.get("APIs") or [], _d=d) for r in rows if (d := domain_of(r, domains))]
    if a.save_live:
        with open(a.save_live, "w", encoding="utf-8") as f:
            for r in rows:
                f.write(json.dumps({k: v for k, v in r.items() if k != "_d"}) + "\n")
        print("saved %d live rows to %s" % (len(rows), a.save_live))
    return rows


def live_clean(rows):
    kept, seen = [], set()
    for r in rows:
        n, p = clean(r["script_name"]), urlsplit(clean(r["script_name"]))
        if (n.startswith("visible-v8://") or "The Chromium Authors" in r["code"][:300] or n == "" or n.isdigit()
                or (not p.path.strip("/") and not p.query)):
            continue
        sig = (n, r.get("ori_name"), hash(r["code"]) if r["code"] else hash(tuple(r["APIs"])))
        if sig not in seen:
            seen.add(sig)
            kept.append(r)
    return kept


def archive(site, year, window):
    site = Path(site)
    caps = [json.loads(l) for l in open(site / "captures.jsonl", encoding="utf-8-sig") if l.strip()]
    ext = {}
    if (site / "external_scripts.csv").exists():
        for r in csv.DictReader(open(site / "external_scripts.csv", encoding="utf-8-sig", newline="")):
            ext.setdefault(r["timestamp"], []).append(r["script_url"])
    out = []
    for c in sorted(caps, key=lambda c: c["timestamp"]):
        ts = c["timestamp"]
        if int(ts[:4]) != year or (window and not window[0] <= ts[:8] <= window[1]):
            continue
        items = [(u, (site / "external" / ("%s_%s.js" % (c["capture_id"], hashlib.sha256(u.encode()).hexdigest()[:20]))).exists())
                 for u in dict.fromkeys(ext.get(ts, []))]
        out.append({"id": c["capture_id"], "ts": ts, "items": items})
    dom = bare(caps[0].get("domain") or "") if caps else ""
    return dom or site.name, out


def group(rows, dom):
    g = {}
    for r in rows:
        k = norm(r["script_name"])
        h = host(r.get("ori_name"))
        e = g.setdefault(k, {"url": clean(r["script_name"]), "code": "", "fp": False, "apis": 0})
        e["fp"] |= h == dom or h.endswith("." + dom)
        e["code"] = max(e["code"], r["code"], key=len)
        e["apis"] = max(e["apis"], len(r["APIs"]))
    return g


def cmd_gaps(a):
    sites = []
    for s in a.site:
        dom, caps = archive(s, a.year, a.window)
        if caps:
            sites.append((s, dom, caps))
        else:
            print("%s: no captures in %s" % (s, a.year))
    if not sites:
        return 1
    rows = load_live(a, [d for _, d, _ in sites])
    out = Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    gaps, summary, bycap, capsum = [], [], [], []
    for site, dom, caps in sites:
        mine = [r for r in rows if r["_d"] == dom]
        live = group(live_clean(mine), dom)
        if not live:
            print("%s: no live rows" % dom)
            continue
        saved, listed = Counter(), Counter()
        for c in caps:
            saved.update({norm(u) for u, ok in c["items"] if ok})
            listed.update({norm(u) for u, _ in c["items"]})
        n, rec = len(caps), []
        for k, e in live.items():
            st = "archived" if saved[k] == n else "partial" if saved[k] else "listed_not_saved" if listed[k] else "not_in_html"
            rec.append({"domain": dom, "script": e["url"], "status": st, "needs_fill": st != "archived", "captures_saved": saved[k],
                        "captures_listed": listed[k], "captures": n, "frame": "first_party" if e["fp"] else "third_party_frame",
                        "live_apis": e["apis"], "code_bytes": len(e["code"])})
        gaps += rec
        c = Counter(r["status"] for r in rec)
        need = [r for r in rec if r["needs_fill"]]
        summary.append({"domain": dom, "captures": n, "live_scripts": len(rec), "archived": c["archived"], "partial": c["partial"],
                        "listed_not_saved": c["listed_not_saved"], "not_in_html": c["not_in_html"], "needs_fill": len(need),
                        "needs_fill_with_code": sum(r["code_bytes"] > 0 for r in need),
                        "needs_fill_third_party": sum(r["frame"] == "third_party_frame" for r in need)})
        for c in caps:
            sv, ls = {norm(u) for u, ok in c["items"] if ok}, {norm(u) for u, _ in c["items"]}
            days = abs((datetime.strptime(c["ts"][:8], "%Y%m%d") - datetime.strptime(a.crawl_date, "%Y%m%d")).days) if a.crawl_date else ""
            cnt = Counter()
            for k, e in live.items():
                st = "saved" if k in sv else "listed_not_saved" if k in ls else "absent"
                tier = "" if st == "saved" else "gap_confirmed" if saved[k] else "unverified"
                cnt[st] += 1
                cnt[tier] += 1
                bycap.append({"domain": dom, "capture_id": c["id"], "timestamp": c["ts"], "days_from_crawl": days, "script": e["url"],
                              "frame": "first_party" if e["fp"] else "third_party_frame", "in_capture": st, "tier": tier,
                              "code_bytes": len(e["code"])})
            miss = len(live) - cnt["saved"]
            capsum.append({"domain": dom, "capture_id": c["id"], "timestamp": c["ts"], "days_from_crawl": days, "live_scripts": len(live),
                           "saved": cnt["saved"], "listed_not_saved": cnt["listed_not_saved"], "absent": cnt["absent"], "missing": miss,
                           "gap_confirmed": cnt["gap_confirmed"], "unverified": cnt["unverified"],
                           "loss_pct": round(100.0 * miss / len(live), 1), "confirmed_loss_pct": round(100.0 * cnt["gap_confirmed"] / len(live), 1)})
        if a.fill:
            fill(Path(site), dom, caps, live, saved)
    if not gaps:
        return 1
    for name, data in (("gaps.csv", gaps), ("coverage_summary.csv", summary)):
        with open(out / name, "w", encoding="utf-8", newline="") as f:
            w = csv.DictWriter(f, fieldnames=list(data[0]))
            w.writeheader()
            w.writerows(sorted(data, key=lambda r: (r["domain"], not r.get("needs_fill", True), r.get("script", ""))))
    print("%-16s %5s %5s | %8s %7s %9s %11s | %9s %9s" % ("domain", "caps", "live", "archived", "partial", "not_saved", "not_in_html",
                                                         "needs_fill", "with code"))
    for s in summary:
        print("%-16s %5d %5d | %8d %7d %9d %11d | %9d %9d" % (s["domain"], s["captures"], s["live_scripts"], s["archived"], s["partial"],
              s["listed_not_saved"], s["not_in_html"], s["needs_fill"], s["needs_fill_with_code"]))
    for name, data in (("gaps_by_capture.csv", bycap), ("coverage_by_capture.csv", capsum)):
        with open(out / name, "w", encoding="utf-8", newline="") as f:
            w = csv.DictWriter(f, fieldnames=list(data[0]))
            w.writeheader()
            w.writerows(data)
    print("\nper snapshot (missing = not saved in that snapshot; confirmed = another snapshot has it; unverified = none does)")
    print("%-14s %-15s %5s %5s | %5s %9s %6s | %7s %9s %10s | %6s %9s" % ("domain", "timestamp", "days", "live", "saved", "not_saved", "absent",
          "missing", "confirmed", "unverified", "loss%", "confirmed%"))
    for s in capsum:
        print("%-14s %-15s %5s %5d | %5d %9d %6d | %7d %9d %10d | %6.1f %9.1f" % (s["domain"], s["timestamp"], s["days_from_crawl"], s["live_scripts"],
              s["saved"], s["listed_not_saved"], s["absent"], s["missing"], s["gap_confirmed"], s["unverified"], s["loss_pct"], s["confirmed_loss_pct"]))
    print("wrote gaps.csv, coverage_summary.csv, gaps_by_capture.csv, coverage_by_capture.csv in %s" % out)
    return 0


def fill(site, dom, caps, live, saved):
    fills = site / "fills"
    (fills / "files").mkdir(parents=True, exist_ok=True)
    ids = {c["id"] for c in caps}
    old, old_unfill = [], []
    if (fills / "fills.jsonl").exists():
        old = [json.loads(l) for l in open(fills / "fills.jsonl", encoding="utf-8") if l.strip()]
    if (fills / "unfillable.csv").exists():
        old_unfill = list(csv.reader(open(fills / "unfillable.csv", encoding="utf-8", newline="")))[1:]
    for r in old:
        if r["capture_id"] in ids:
            (site / r["file"]).unlink(missing_ok=True)
    manifest = [r for r in old if r["capture_id"] not in ids]
    unfillable = [r for r in old_unfill if r[0] not in ids]
    new_n = new_u = 0
    for c in caps:
        have = {norm(u) for u, ok in c["items"] if ok}
        listed = {}
        for u, ok in c["items"]:
            if not ok:
                listed.setdefault(norm(u), []).append(u)
        for k, e in live.items():
            if k in have:
                continue
            if not e["code"].strip():
                unfillable.append([c["id"], e["url"], "no source stored in BFAD"])
                new_u += 1
                continue
            for u in listed.get(k, [e["url"]]):
                fn = "%s_%s.js" % (c["id"], hashlib.sha256(u.encode()).hexdigest()[:20])
                (fills / "files" / fn).write_text(e["code"], encoding="utf-8")
                manifest.append({"capture_id": c["id"], "url": u, "family": k, "file": "fills/files/" + fn,
                                 "reason": "listed_not_saved" if k in listed else "not_in_html", "live_url": e["url"]})
                new_n += 1
    with open(fills / "fills.jsonl", "w", encoding="utf-8") as f:
        f.writelines(json.dumps(m) + "\n" for m in manifest)
    with open(fills / "unfillable.csv", "w", encoding="utf-8", newline="") as f:
        w = csv.writer(f)
        w.writerow(["capture_id", "script", "why"])
        w.writerows(unfillable)
    print("%s: %d fills for %d captures (%d fills kept from other captures), %d without source" % (dom, new_n, len(ids), len(manifest) - new_n, new_u))


RESOLVE_JS = """names => Object.fromEntries(names.map(n => {
  const i = n.indexOf('.'), I = n.slice(0, i), m = n.slice(i + 1);
  const P = window[I] && window[I].prototype;
  const starts = I === 'Window' ? [window, window.Window && window.Window.prototype] : [P];
  if (!starts[0] && !starts[1]) return [n, ['no_interface', n]];
  for (const st of starts)
    for (let o = st; o && o !== Object.prototype && o !== Function.prototype; o = Object.getPrototypeOf(o)) {
      const d = Object.getOwnPropertyDescriptor(o, m);
      if (!d) continue;
      if (typeof d.value === 'function' && d.value.prototype !== undefined) return [n, ['constructor', n]];
      return [n, ['yes', (o === window ? 'Window' : (o.constructor && o.constructor.name) || I) + '.' + m]];
    }
  return [n, ['no_member', n]];
}))"""


def hooks_list(text, const):
    m = re.search(r"const %s = (\[.*?\]);" % const, text, re.S)
    return json.loads(m.group(1)) if m else []


def cmd_hooks(a):
    from playwright.sync_api import sync_playwright
    domains = [bare(d) for d in a.domain]
    if not domains and not a.live_jsonl:
        sys.exit("give --domain (repeatable) or --live-jsonl")
    if a.live_jsonl and not domains:
        domains = sorted({bare(json.loads(l).get("dom_name", "")) for l in open(a.live_jsonl, encoding="utf-8") if l.strip()} - {""})
    rows = live_clean(load_live(a, domains, code=False))
    use = {}
    for r in rows:
        sid = (r["_d"], r.get("script_id"), clean(r["script_name"]))
        for x in r["APIs"]:
            name = x.split(",", 1)[-1]
            if API.match(name):
                e = use.setdefault(name, {"scripts": set(), "calls": 0})
                e["scripts"].add(sid)
                e["calls"] += 1
    hp = Path(a.hooks)
    text = hp.read_text(encoding="utf-8")
    covered = set(hooks_list(text, "BFAD_IDL")) | set(hooks_list(text, "BFAD_EXTRA"))
    labels = next((p for p in (hp.with_name("hook_labels.json"), hp.parent.parent / "hook_labels.json") if p.exists()), None)   # next to hooks.js, or one level up
    if labels:
        covered |= set(json.loads(labels.read_text(encoding="utf-8")).get("labels", {}).values())
    names = sorted(set(use) | {n for n in covered if API.match(n)})
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page()
        pg.goto("about:blank")
        res = pg.evaluate(RESOLVE_JS, names)
        b.close()
    canon = {n: res[n][1] for n in names}
    status = {res[n][1]: res[n][0] for n in names}
    cov = {canon.get(n, n) for n in covered}
    merged = {}
    for n, e in use.items():
        m = merged.setdefault(canon[n], {"scripts": 0, "calls": 0})
        m["scripts"] = max(m["scripts"], len(e["scripts"]))
        m["calls"] += e["calls"]
    pairs, calls = sum(v["scripts"] for v in merged.values()), sum(v["calls"] for v in merged.values())
    pct = lambda x, y: "%.1f%%" % (100.0 * x / y) if y else "-"
    now = [k for k in merged if k in cov]
    print("live APIs: %d distinct (%d script-API pairs, %d logged calls)" % (len(merged), pairs, calls))
    print("hooked now: %s of APIs, %s of pairs, %s of calls" % (pct(len(now), len(merged)),
          pct(sum(merged[k]["scripts"] for k in now), pairs), pct(sum(merged[k]["calls"] for k in now), calls)))
    cand = [k for k in merged if k not in cov and status.get(k) == "yes" and merged[k]["scripts"] >= a.min_scripts]
    hot = [k for k in cand if merged[k]["calls"] > a.max_calls_per_script * merged[k]["scripts"]]
    add = sorted((k for k in cand if k not in hot), key=lambda k: (-merged[k]["scripts"], -merged[k]["calls"]))
    out = Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    for name, keys in (("api_usage.csv", sorted(merged, key=lambda k: (k in cov, -merged[k]["scripts"]))),
                       ("extra_apis.csv", add), ("skipped_hot.csv", sorted(hot, key=lambda k: -merged[k]["calls"]))):
        with open(out / name, "w", encoding="utf-8", newline="") as f:
            w = csv.writer(f)
            w.writerow(["api", "scripts", "calls", "hooked", "hookable"])
            for k in keys:
                w.writerow([k, merged[k]["scripts"], merged[k]["calls"], k in cov, status.get(k, "")])
    print("to add: %d APIs (skipped %d hot DOM calls); top: %s" % (len(add), len(hot), ", ".join("%s(%d)" % (k, merged[k]["scripts"]) for k in add[:6])))
    print("wrote api_usage.csv, extra_apis.csv, skipped_hot.csv in %s" % out)
    if a.apply:
        new = sorted(set(hooks_list(text, "BFAD_EXTRA")) | set(add))
        hp.write_text(re.sub(r"const BFAD_EXTRA = \[.*?\];", lambda m: "const BFAD_EXTRA = %s;" % json.dumps(new), text, count=1, flags=re.S),
                      encoding="utf-8")
        print("%s: BFAD_EXTRA now has %d APIs" % (hp, len(new)))
    return 0


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    sub = ap.add_subparsers(dest="cmd", required=True)
    for name in ("gaps", "hooks"):
        p = sub.add_parser(name)
        p.add_argument("--live-jsonl", help="live rows saved earlier with --save-live (skips the database)")
        p.add_argument("--save-live", help="write the live rows used to this jsonl file")
        p.add_argument("--pg", default=DSN)
        p.add_argument("--out", default="gaps_out" if name == "gaps" else "cov_out")
    g = sub.choices["gaps"]
    g.add_argument("--site", action="append", required=True, help="a domain folder of your Wayback crawl (repeat)")
    g.add_argument("--year", type=int, default=2021)
    g.add_argument("--window", nargs=2, metavar=("FROM", "TO"), help="YYYYMMDD YYYYMMDD")
    g.add_argument("--crawl-date", help="YYYYMMDD of BFAD's crawl (e.g. 20211015): adds days_from_crawl per snapshot")
    g.add_argument("--fill", action="store_true", help="write fills for every gap that has source")
    h = sub.choices["hooks"]
    h.add_argument("--domain", action="append", default=[])
    h.add_argument("--hooks", default=str(Path(__file__).resolve().parent.parent / "dynamic_analysis" / "src" / "hooks.js"), help="hooks.js to read and (--apply) update [../dynamic_analysis/src/hooks.js]")
    h.add_argument("--min-scripts", type=int, default=2)
    h.add_argument("--max-calls-per-script", type=int, default=500)
    h.add_argument("--apply", action="store_true")
    a = ap.parse_args()
    return cmd_gaps(a) if a.cmd == "gaps" else cmd_hooks(a)


if __name__ == "__main__":
    sys.exit(main())
