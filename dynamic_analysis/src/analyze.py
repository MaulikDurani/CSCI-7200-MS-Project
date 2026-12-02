"""
analyze.py -- turn runs/<domain>/<year>/<capture>/capture.jsonl into five CSV tables.

    python src/fp.py analyze runs/ebay.com                 -> analysis/ebay.com/*.csv

  flows.csv               one row per flow event: sink, destination (org, party, vendor), writer, features sent
  flow_features.csv       one row per flow x feature: which API member went where (the headline table)
  scripts.csv             one row per script per capture: provenance, state, reads, flows, destinations
  captures.csv            one row per capture: counts, coverage (complete / incomplete) and why
  feature_destination.csv year x feature x destination organisation, aggregated; `headline` = device feature to network/resource sink

Coverage: a capture is `complete` when at least MIN_OBSERVED (default 0.9, --min-observed) of the scripts it loaded were observed
(served AND instrumented), and something ran. A few stubbed or un-instrumented scripts, and run-time code, no longer make it
`incomplete` (set --min-observed 1.0 and --dyn-blocks for the old strict rule). Every problem is still listed in `incomplete_reasons`,
the old strict verdict is kept as `coverage_strict`, and the share is in `observed_share`. Otherwise it is `incomplete`. A feature not seen in an incomplete capture is "absent_incomplete"
(it may have gone through a script we could not observe); only absence in a complete capture is evidence of absence.
"""
import csv
import json
from collections import defaultdict
from pathlib import Path
from urllib.parse import urlsplit

from entities import Entities, reg_domain

HERE = Path(__file__).resolve().parent
FEATURES_CSV = HERE / "taxonomy" / "features.csv"
HEADLINE_TIERS = {"device"}
HEADLINE_CLS = {"network", "resource"}
MIN_OBSERVED = 0.9                    # a capture is `complete` when at least this share of its scripts were observed
DYN_BLOCKS = False                    # True: any run-time code (eval, new Function...) also makes a capture incomplete (the old rule)
OK_STATUS = {"ok", "cached"}          # cached = instrumented earlier, reused from the rewrite cache


def load_features():
    with open(FEATURES_CSV, encoding="utf-8") as f:
        return {r["id"]: r for r in csv.DictReader(f)}


def base_id(fid):
    return fid.split("#", 1)[0]


def feat_info(F, fid):
    r = F.get(base_id(fid))
    if r:
        return r["family"], r["tier"], r["first_shipped"]
    if fid.startswith(("in:", "typeof:")):
        return "language_probe", "probe", ""
    return "", "", ""


def host_domain(url):
    try:
        h = urlsplit(url or "").hostname
    except ValueError:
        return ""
    return reg_domain(h) if h else ""


def script_key(url):
    return (url or "").split("#", 1)[0]


def read_events(path):
    out = []
    with open(path, encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if line:
                try:
                    out.append(json.loads(line))
                except ValueError:
                    pass
    return out


def find_captures(run_dir):
    """runs/<domain>/<year>/<cid>/ that have meta.json (the done marker)."""
    run_dir = Path(run_dir)
    for meta in sorted(run_dir.glob("*/*/meta.json")):
        yield meta.parent.parent.name, meta.parent, json.loads(meta.read_text(encoding="utf-8"))


def analyze_capture(E, F, year, cdir, meta):
    ev = read_events(cdir / "capture.jsonl") if (cdir / "capture.jsonl").exists() else []
    page = meta.get("page_url", "")
    site_dom = host_domain(page)
    site_org = E.org_of(site_dom)

    instr = {}
    for e in ev:
        if e["k"] == "instr":
            instr[script_key(e["url"]) if not e.get("inline") else e["url"]] = e
    reqs = [e for e in ev if e["k"] == "req"]
    cdp_init = {}
    for e in ev:
        if e["k"] == "cdp" and e.get("initiator_url"):
            cdp_init.setdefault(e["url"], e["initiator_url"])
    dyn = [e for e in ev if e["k"] == "dyn"]

    # ---- script table and coverage -------------------------------------------------------------------------------
    scripts = {}

    def S(url):
        return scripts.setdefault(url, {"year": year, "capture_id": meta["capture_id"], "script_url": url, "domain": host_domain(url),
                                        "provenance": "", "state": "", "reason": "", "sha256": "", "reads": 0, "features_read": set(),
                                        "flows": 0, "dest_orgs": set(), "requested_by": ""})
    for e in reqs:
        if e.get("type") == "script":
            s = S(script_key(e["url"]))
            d = e["decision"]
            if d == "served_script":
                s["provenance"] = "fill" if e.get("filled") else "archive"
            else:
                s["provenance"], s["state"], s["reason"] = "none", "stubbed", "stubbed_request:%s" % d
            s["requested_by"] = cdp_init.get(e["url"], "")
    for url, e in instr.items():
        s = S(url)
        if e.get("inline"):
            s["provenance"] = "inline"
        elif not s["provenance"]:
            s["provenance"] = "fill" if e.get("filled") else "archive"
        s["sha256"] = e.get("sha256", "")
        if e.get("status") in OK_STATUS:
            s["state"] = "observed"
        else:
            s["state"], s["reason"] = "not_instrumented", "not_instrumented:%s" % e.get("status")
            if e.get("reason"):
                s["reason"] += ":" + str(e["reason"])[:80]
    for e in dyn:
        S(script_key(e.get("writer") or "?")).setdefault("dyn", set()).add(e.get("how", "?"))

    flows, flow_feats = [], []
    for e in ev:
        if e["k"] == "read":
            s = S(script_key(e["s"]))
            s["reads"] += e.get("n", 1)
            s["features_read"].add(base_id(e["f"]))
        elif e["k"] == "flow":
            d = E.dest(e.get("url"))
            wdom = host_domain(e.get("writer"))
            worg = E.org_of(wdom)
            dparty = E.party(site_org, d["org"])
            fl = {"year": year, "capture_id": meta["capture_id"], "i": e["i"], "tw": e["tw"], "sink": e.get("sink"), "cls": e.get("cls", ""), "cls_effective": e.get("cls", ""), "via_markup": False, "via_req": "",
                  "method": e.get("method", ""), "dest_url": e.get("url"), "dest_type": d["type"], "dest_host": d["host"], "dest_domain": d["domain"],
                  "dest_org": d["org"], "dest_party": dparty, "dest_vendor": d["vendor"], "writer": e.get("writer"), "writer_domain": wdom,
                  "writer_org": worg, "writer_party": E.party(site_org, worg), "frame": e.get("fr", ""), "store": bool(e.get("store"))}
            seen = []
            for part, lst in (e.get("parts") or {}).items():
                for p in lst:
                    fam, tier, shipped = feat_info(F, p["f"])
                    flow_feats.append({
                        "year": year, "capture_id": meta["capture_id"], "flow_i": e["i"], "feature": base_id(p["f"]), "refined": p["f"],
                        "detail": p.get("d", ""), "family": fam, "tier": tier, "first_shipped": shipped, "part": part, "implicit": bool(p.get("imp")),
                        "reader": p["r"], "cross_script": script_key(p["r"]) != script_key(e.get("writer") or ""), "sink": e.get("sink"),
                        "cls": e.get("cls", ""), "cls_effective": e.get("cls", ""), "via_markup": False, "via_req": "",
                        "dest_domain": d["domain"], "dest_org": d["org"], "dest_party": dparty, "dest_vendor": d["vendor"],
                        "dest_type": d["type"], "writer": e.get("writer"), "headline": tier in HEADLINE_TIERS and e.get("cls") in HEADLINE_CLS
                        and d["type"] == "url" and not p.get("imp")})
                    seen.append(base_id(p["f"]))
                    sr = S(script_key(p["r"]))
                    sr["flows"] += 1
                    if d["org"]:
                        sr["dest_orgs"].add(d["org"])
            fl["n_features"] = len(set(seen))
            fl["features"] = ";".join(sorted(set(seen)))
            fl["headline"] = any(x["headline"] for x in flow_feats[-len(seen):]) if seen else False
            flows.append(fl)

    reasons = sorted({s["reason"].split(":")[0] + (":" + s["reason"].split(":")[1] if s["reason"].startswith("stubbed") else "")
                      for s in scripts.values() if s["reason"]} | ({"dynamic_code:" + ",".join(sorted({d.get("how", "?") for d in dyn}))} if dyn else set()))
    if not any(s["state"] == "observed" for s in scripts.values()):
        reasons.append("nothing_ran")                # page or scripts never executed: absence means nothing
        reasons.sort()
    n_script = lambda st: sum(1 for s in scripts.values() if s["state"] == st)  # noqa: E731
    seen_n = n_script("observed") + n_script("not_instrumented") + n_script("stubbed")
    obs_share = (n_script("observed") / seen_n) if seen_n else 0.0
    complete = ("nothing_ran" not in reasons and obs_share >= MIN_OBSERVED and not (DYN_BLOCKS and dyn))
    cap = {"year": year, "capture_id": meta["capture_id"], "timestamp": meta.get("timestamp", ""), "page_url": page, "site_domain": site_dom,
           "site_org": site_org, "nav_error": meta.get("nav_error") or "", "page_errors": sum(1 for x in meta.get("errors", []) if str(x).startswith("pageerror")),
           "init_hooked": next((e.get("hooked") for e in ev if e["k"] == "init" and not str(e.get("url", "")).startswith("about:")), ""),
           "scripts_requested": sum(1 for s in scripts.values() if s["provenance"] in ("archive", "fill", "none")),
           "scripts_observed": n_script("observed"), "scripts_not_instrumented": n_script("not_instrumented"), "scripts_stubbed": n_script("stubbed"),
           "scripts_filled": sum(1 for s in scripts.values() if s["provenance"] == "fill"), "dynamic_code_events": len(dyn),
           "coverage": "complete" if complete else "incomplete", "coverage_strict": "incomplete" if reasons else "complete",
           "observed_share": round(obs_share, 4), "incomplete_reasons": ";".join(reasons),
           "reads": sum(s["reads"] for s in scripts.values()), "flows": len(flows), "headline_flows": sum(1 for f in flows if f["headline"]),
           "features_read": len({f for s in scripts.values() for f in s["features_read"]}), "features_sent": len({x["feature"] for x in flow_feats}),
           "dest_orgs": len({f["dest_org"] for f in flows if f["dest_org"]}), "warm": meta.get("warm", "")}
    srows = []
    for s in scripts.values():
        s = dict(s)
        s["features_read"] = len(s["features_read"])
        s["dest_orgs"] = ";".join(sorted(s["dest_orgs"]))
        s["dynamic_code"] = ",".join(sorted(s.pop("dyn", set())))
        s["script_domain"] = s.pop("domain")
        s["party"] = E.party(site_org, E.org_of(s["script_domain"])) if s["script_domain"] else ""
        srows.append(s)
    return cap, flows, flow_feats, srows


def lineage_key(url):
    """Script identity across captures: host + path, no scheme, query or fragment (the same file is served over http in 2016 and https later)."""
    sp = urlsplit(url or "")
    return "//%s%s" % (sp.netloc.lower(), sp.path)


def _date(ts):
    return "%s-%s-%s" % (ts[:4], ts[4:6], ts[6:8]) if len(ts) >= 8 else ""


def vendor_presence(E, caps, scr, flows):
    """
    One row per (site, vendor script). Answers: when did the site first include it, when did we first see it act,
    and what do we know about before that. There is deliberately no end date: a capture we could not fully observe cannot show that
    a script was removed, so we list the captures where it was seen and the gaps, and leave the conclusion to the reader.
    """
    order = sorted(caps, key=lambda c: (c["site_domain"], c["timestamp"]))
    by_site = defaultdict(list)
    for c in order:
        by_site[c["site_domain"]].append(c)
    cov = {(c["year"], c["capture_id"]): c for c in caps}
    # which script lineages are vendor-linked: they wrote a flow to a vendor destination, or they are served from a vendor domain
    vend = {}                                   # (site, lineage) -> {"vendor": set, "dest_orgs": set}
    site_of = {(c["year"], c["capture_id"]): c["site_domain"] for c in caps}
    for f in flows:
        if f["dest_vendor"] and f["writer"]:
            k = (site_of[(f["year"], f["capture_id"])], lineage_key(f["writer"]))
            d = vend.setdefault(k, {"vendor": set(), "dest_orgs": set(), "lists": set()})
            d["vendor"].add(f["dest_vendor"])
            d["dest_orgs"].add(f["dest_org"])
            d["lists"].update(E.vendor_lists.get(f["dest_domain"], []))
    for s in scr:
        if s["provenance"] != "inline" and s["script_domain"] in E.vendors:
            k = (site_of[(s["year"], s["capture_id"])], lineage_key(s["script_url"]))
            d = vend.setdefault(k, {"vendor": set(), "dest_orgs": set(), "lists": set()})
            d["vendor"].add(E.vendors[s["script_domain"]])
            d["lists"].update(E.vendor_lists.get(s["script_domain"], []))
    in_cap = defaultdict(dict)                  # (site, lineage) -> {(year,cid): [script rows]}
    for s in scr:
        if s["provenance"] == "inline":
            continue
        k = (site_of[(s["year"], s["capture_id"])], lineage_key(s["script_url"]))
        if k in vend:
            in_cap[k].setdefault((s["year"], s["capture_id"]), []).append(s)
    acted = {(site_of[(f["year"], f["capture_id"])], lineage_key(f["writer"]), f["year"], f["capture_id"])
             for f in flows if f["dest_vendor"] and f["writer"]}      # the script itself sent something to a vendor in this capture
    rows = []
    for k, d in sorted(vend.items()):
        site, lin = k
        present = in_cap.get(k, {})
        caplist = by_site[site]
        idx = {(c["year"], c["capture_id"]): i for i, c in enumerate(caplist)}
        hit = sorted(idx[c] for c in present)
        if not hit:
            continue
        first_inc = caplist[hit[0]]
        beh = [i for i in hit if (site, lin, caplist[i]["year"], caplist[i]["capture_id"]) in acted]
        first_beh = caplist[beh[0]] if beh else None
        before = [caplist[i] for i in range(hit[0]) if "nothing_ran" not in caplist[i]["incomplete_reasons"]]   # a capture where nothing ran says nothing
        last_absent = before[-1] if before else None
        gaps = [caplist[i] for i in range(hit[0], hit[-1] + 1) if i not in hit]
        shas = {s["sha256"] for rs in present.values() for s in rs if s["sha256"]}
        rows.append({
            "site_domain": site, "script": lin, "vendor": ";".join(sorted(d["vendor"])), "vendor_lists": ";".join(sorted(d["lists"])),
            "dest_orgs": ";".join(sorted(o for o in d["dest_orgs"] if o)),
            "first_included": _date(first_inc["timestamp"]), "first_included_capture": first_inc["capture_id"],
            "first_included_state": ";".join(sorted({s["state"] for s in present[(first_inc["year"], first_inc["capture_id"])]})),
            "first_behaviour": _date(first_beh["timestamp"]) if first_beh else "", "first_behaviour_capture": first_beh["capture_id"] if first_beh else "",
            "last_not_included_before": _date(last_absent["timestamp"]) if last_absent else "",
            "last_not_included_capture_coverage": last_absent["coverage"] if last_absent else "",
            "captures_seen": len(hit), "captures_for_site": len(caplist), "years_seen": ";".join(sorted({caplist[i]["year"] for i in hit})),
            "behaviour_seen_in": len(beh), "stubbed_in": sum(1 for rs in present.values() if any(s["state"] == "stubbed" for s in rs)),
            "gap_captures_between": len(gaps), "gap_dates": ";".join(_date(c["timestamp"]) for c in gaps),
            "last_seen": _date(caplist[hit[-1]]["timestamp"]),          # last time we SAW it, not when it ended
            "content_versions": len(shas)})
    return rows


def write_csv(path, rows, cols=None):
    cols = cols or (list(rows[0]) if rows else [])
    with open(path, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=cols, extrasaction="ignore")
        w.writeheader()
        for r in rows:
            w.writerow({k: ("true" if v is True else "false" if v is False else v) for k, v in r.items()})


def feature_destination(ff, caps):
    cov = {(c["year"], c["capture_id"]): c["coverage"] for c in caps}
    g = defaultdict(lambda: {"caps": set(), "complete": set(), "n": 0, "flows": set(), "verified": set()})
    for x in ff:
        if x["dest_type"] != "url" or x["implicit"]:
            continue
        k = (x["year"], x["feature"], x["family"], x["tier"], x["dest_org"], x["dest_party"], x["dest_vendor"], x["cls_effective"], x["headline"])
        a = g[k]
        if x.get("oracle_verdict") in ("confirmed", "weak"):
            a["verified"].add((x["capture_id"], x["flow_i"]))
        a["caps"].add(x["capture_id"])
        a["flows"].add((x["capture_id"], x["flow_i"]))
        if cov[(x["year"], x["capture_id"])] == "complete":
            a["complete"].add(x["capture_id"])
    cols = ["year", "feature", "family", "tier", "dest_org", "dest_party", "dest_vendor", "cls", "headline"]      # cls here is the effective class
    rows = []
    for k, a in sorted(g.items(), key=lambda kv: (str(kv[0][0]), kv[0][1], kv[0][4])):
        r = dict(zip(cols, k))
        r.update(n_captures=len(a["caps"]), n_captures_complete=len(a["complete"]), n_flows=len(a["flows"]), n_flows_value_found=len(a["verified"]))
        rows.append(r)
    return rows


NET_TYPES = {"xhr", "fetch", "eventsource", "websocket", "ping"}


def apply_oracle(E, caps, flows, ff, odir):
    """Second pass (replay -> analyze -> oracle -> analyze). Reads the oracle's files and
      1. gives a markup flow the destination of the request its parsed markup caused (one row per request), so UA -> innerHTML -> <img src=rover...>
         is a flow to rover.ebay.com, not to nowhere;  cls stays 'markup', cls_effective becomes resource / network;
      2. adds the oracle verdict (value found in the sink or not) to every flow-feature row, and headline_value_found."""
    odir = Path(odir)
    site_org = {(c["year"], c["capture_id"]): c["site_org"] for c in caps}
    links = defaultdict(list)
    mk_path = odir / "oracle_markup_requests.csv"
    if mk_path.exists():
        for r in csv.DictReader(open(mk_path, encoding="utf-8")):
            links[(r["year"], r["capture_id"], int(r["markup_flow_i"]))].append(r)
    verdict = {}
    vp = odir / "oracle_flow_features.csv"
    if vp.exists():
        for r in csv.DictReader(open(vp, encoding="utf-8")):
            verdict[(r["year"], r["capture_id"], r["flow_i"], r["refined"], r["part"], r["reader"])] = (r["oracle_verdict"], r["oracle_how"])

    def retarget(row, L, party_org):
        row = dict(row)
        d = E.dest(L["url"])
        row.update(dest_type=d["type"], dest_domain=d["domain"], dest_org=d["org"], dest_vendor=d["vendor"], dest_party=E.party(party_org, d["org"]),
                   cls_effective="network" if L["type"] in NET_TYPES else "resource", via_markup=True, via_req=L["req_i"])
        if "dest_url" in row:
            row["dest_url"], row["dest_host"] = L["url"], d["host"]
        return row

    new_ff = []
    for x in ff:
        key = (x["year"], x["capture_id"], int(x["flow_i"]))
        base = [x] if not (x["cls"] == "markup" and key in links) else [retarget(x, L, site_org[(x["year"], x["capture_id"])]) for L in links[key]]
        for y in base:
            v = verdict.get((x["year"], x["capture_id"], str(x["flow_i"]), x["refined"], x["part"], x["reader"]), ("", ""))
            y["oracle_verdict"], y["oracle_how"] = v
            y["headline"] = bool(y["tier"] in HEADLINE_TIERS and y["cls_effective"] in HEADLINE_CLS and y["dest_type"] == "url" and not y["implicit"])
            y["headline_value_found"] = bool(y["headline"] and v[0] in ("confirmed", "weak"))
            new_ff.append(y)
    new_flows = []
    for fl in flows:
        key = (fl["year"], fl["capture_id"], fl["i"])
        rows = [fl] if not (fl["cls"] == "markup" and key in links) else [retarget(fl, L, site_org[(fl["year"], fl["capture_id"])]) for L in links[key]]
        for y in rows:
            mine = [x for x in new_ff if (x["year"], x["capture_id"], x["flow_i"], x["via_req"]) == (y["year"], y["capture_id"], y["i"], y["via_req"])]
            y["headline"] = any(x["headline"] for x in mine)
            y["headline_value_found"] = any(x["headline_value_found"] for x in mine)
            new_flows.append(y)
    for c in caps:
        mine = [f for f in new_flows if (f["year"], f["capture_id"]) == (c["year"], c["capture_id"])]
        c["headline_flows"] = len({(f["i"], f["via_req"]) for f in mine if f["headline"]})
        c["dest_orgs"] = len({f["dest_org"] for f in mine if f["dest_org"]})
    return new_flows, new_ff


def run(run_dir, out_dir=None, oracle_dir=None, min_observed=None, dyn_blocks=None):
    global MIN_OBSERVED, DYN_BLOCKS
    if min_observed is not None:
        MIN_OBSERVED = min_observed
    if dyn_blocks is not None:
        DYN_BLOCKS = dyn_blocks
    run_dir = Path(run_dir)
    out = Path(out_dir) if out_dir else HERE.parent / "analysis" / (run_dir.name + ("_linked" if oracle_dir else ""))   # a second pass never overwrites the first
    out.mkdir(parents=True, exist_ok=True)
    E, F = Entities(), load_features()
    caps, flows, ff, scr = [], [], [], []
    for year, cdir, meta in find_captures(run_dir):
        c, fl, f2, s = analyze_capture(E, F, year, cdir, meta)
        caps.append(c), flows.extend(fl), ff.extend(f2), scr.extend(s)
    if not caps:
        raise SystemExit("no finished captures (with meta.json) under %s" % run_dir)
    if oracle_dir:
        flows, ff = apply_oracle(E, caps, flows, ff, oracle_dir)
    write_csv(out / "captures.csv", caps)
    write_csv(out / "flows.csv", flows, list(flows[0]) if flows else ["year", "capture_id"])
    write_csv(out / "flow_features.csv", ff, list(ff[0]) if ff else ["year", "capture_id"])
    write_csv(out / "scripts.csv", scr)
    fd = feature_destination(ff, caps)
    write_csv(out / "feature_destination.csv", fd, ["year", "feature", "family", "tier", "dest_org", "dest_party", "dest_vendor", "cls", "headline",
                                                    "n_captures", "n_captures_complete", "n_flows", "n_flows_value_found"])
    vp = vendor_presence(E, caps, scr, flows)
    write_csv(out / "vendor_presence.csv", vp, list(vp[0]) if vp else ["site_domain", "script", "vendor"])
    print("%d captures (%d complete), %d flows, %d flow-feature rows, %d headline rows -> %s" % (
        len(caps), sum(1 for c in caps if c["coverage"] == "complete"), len(flows), len(ff), sum(1 for x in fd if x["headline"]), out))
    return out
