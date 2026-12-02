#!/usr/bin/env python3
"""
bfad_coverage.py - how many of the gaps in 2022-2025 snapshots the 2021 baseline (Wayback 2021 + BFAD fills) can fill.

Example run:
  python bfad_coverage.py wayback-output/cnn.com
  python bfad_coverage.py wayback-output/cnn.com wayback-output/coinbase.com --out bfad_coverage_out

Output (bfad_coverage_out/):
  coverage_by_snapshot.csv  one row per snapshot of every year after the baseline: expected, saved, gaps, filled, coverage before and after, % of gaps filled
  coverage_by_year.csv      per year: the AVERAGE of the snapshot percentages (each snapshot counts equally), with the lowest and highest snapshot
  unfilled.csv              the gaps the 2021 baseline cannot fill (script URL, snapshot, why it is a gap): the list for a Wayback lookup
For snapshot n of year Y, expected = scripts its HTML lists + scripts snapshot n of year Y-1 listed (for 2021, plus its BFAD fills).
Gap = expected script with no saved file in the snapshot. listed_unsaved = the snapshot's own HTML lists it; inferred = only last year's snapshot had it.
Filled = a gap whose script (matched without hashes, version folders, www.) has code in the 2021 baseline: saved in any 2021 snapshot, or only in
fills/ (BFAD's live crawl). coverage_before = saved/expected; coverage_after = (saved + filled)/expected; gaps_filled_pct = filled/gaps.
A year's figures are the mean of its snapshots' percentages, not totals pooled over the year (a snapshot with no gaps has no gaps_filled_pct and is left out of that mean). External scripts only. Fills for years
after the baseline are ignored. A fill is the 2021 version of the script, not the version that year's page loaded.
"""
import argparse, csv, hashlib, json, re
from collections import defaultdict
from pathlib import Path
from urllib.parse import urlsplit

HASH = re.compile(r"(?<=[-._~])[0-9a-f]{8,}(?=[-._~]|$)|(?<=[-._~])[A-Za-z0-9_]{20,}(?=\.js|[-._~]|$)")


def norm(u):
    s = urlsplit(u.strip().strip('"'))
    p = re.sub(r"[-._~]+(?=\.)", "", re.sub(r"-(br|gzip|deflate)(?=\.js$|$)", "", HASH.sub("", s.path)))
    return s.netloc.lower().removeprefix("www.") + re.sub(r"/\d+(?:\.\d+){1,3}(?=/)", "/{v}", p)


def pct(x, y):
    return round(100.0 * x / y, 1) if y else ""


def site_coverage(site, base, fills_dir):
    cid = {}
    for l in open(site / "captures.jsonl", encoding="utf-8-sig"):
        if l.strip():
            c = json.loads(l)
            cid[c["timestamp"]] = c["capture_id"]
    snap = {ts: {} for ts in cid}                                   # snapshot -> family -> [url, saved]
    for r in csv.DictReader(open(site / "external_scripts.csv", encoding="utf-8-sig", newline="")):
        ts, u = r["timestamp"], r["script_url"]
        if ts in snap:
            saved = (site / "external" / ("%s_%s.js" % (cid[ts], hashlib.sha256(u.encode()).hexdigest()[:20]))).exists()
            e = snap[ts].setdefault(norm(u), [u, False])
            e[1] = e[1] or saved
    ts_of = {v: k for k, v in cid.items()}
    fills = defaultdict(dict)                                       # base snapshot -> family -> live url
    if (fills_dir / "fills.jsonl").exists():
        for l in open(fills_dir / "fills.jsonl", encoding="utf-8"):
            r = json.loads(l) if l.strip() else None
            ts = r and ts_of.get(r["capture_id"])
            if ts and r.get("reason") not in ("wayback", "carried_forward") and int(ts[:4]) == base and (fills_dir / Path(r["file"]).relative_to("fills")).exists():
                fills[ts][r["family"]] = r.get("live_url") or r["url"]
    by_year = defaultdict(list)
    for ts in sorted(snap):
        by_year[int(ts[:4])].append(ts)
    wayback = {f for ts in by_year[base] for f, (_, s) in snap[ts].items() if s}
    bfad = {f for ts in by_year[base] for f in fills[ts]}

    rows, unfilled = [], []
    for y in sorted(k for k in by_year if k > base):
        prev = by_year.get(y - 1, [])
        for i, s in enumerate(by_year[y]):
            p = prev[i] if i < len(prev) else None
            prev_urls = {}
            if p:
                prev_urls = {f: u for f, (u, _) in snap[p].items()} | (dict(fills[p]) if y - 1 == base else {})
            listed = set(snap[s])
            saved = {f for f, (_, v) in snap[s].items() if v}
            expected = listed | set(prev_urls)
            gaps = expected - saved
            by_wb = {g for g in gaps if g in wayback}
            by_bfad = {g for g in gaps if g in bfad and g not in wayback}
            for g in sorted(gaps - by_wb - by_bfad):
                unfilled.append({"year": y, "snapshot_no": i + 1, "snapshot": s, "script": snap[s][g][0] if g in snap[s] else prev_urls[g],
                                 "why_gap": "listed_unsaved" if g in listed else "inferred"})
            rows.append({"year": y, "snapshot_no": i + 1, "snapshot": s, "compared_with": p or "", "expected": len(expected), "saved": len(saved),
                         "gaps": len(gaps), "gaps_listed_unsaved": len(listed - saved), "gaps_inferred": len(set(prev_urls) - listed),
                         "filled_by_wayback_2021": len(by_wb), "filled_by_bfad_only": len(by_bfad), "unfilled": len(gaps) - len(by_wb) - len(by_bfad)})
    return rows, unfilled


def write(path, rows):
    if rows:
        with open(path, "w", encoding="utf-8", newline="") as f:
            w = csv.DictWriter(f, fieldnames=list(rows[0]))
            w.writeheader()
            w.writerows(rows)


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("site", nargs="+", help="wayback-output/<domain> (one or more)")
    ap.add_argument("--base", type=int, default=2021)
    ap.add_argument("--fills", help="fills folder [<site>/fills]")
    ap.add_argument("--out", default="bfad_coverage_out")
    a = ap.parse_args()
    snaps, years, unf = [], [], []
    for s in a.site:
        site = Path(s)
        rows, un = site_coverage(site, a.base, Path(a.fills) if a.fills else site / "fills")
        for r in rows:
            filled = r["filled_by_wayback_2021"] + r["filled_by_bfad_only"]
            e = r["expected"]
            r.update(domain=site.name, coverage_before_pct=pct(r["saved"], e), coverage_after_pct=pct(r["saved"] + filled, e), increase_pts=pct(filled, e),
                     gaps_filled_pct=pct(filled, r["gaps"]), _raw=[100.0 * r["saved"] / e if e else None, 100.0 * (r["saved"] + filled) / e if e else None,
                                                                   100.0 * filled / e if e else None, 100.0 * filled / r["gaps"] if r["gaps"] else None])
        snaps += [{"domain": site.name, **{k: v for k, v in r.items() if k not in ("domain", "_raw")}} for r in rows]
        unf += [{"domain": site.name, **u} for u in un]
        for y in sorted({r["year"] for r in rows}):
            ys = [r for r in rows if r["year"] == y]
            col = lambda i: [r["_raw"][i] for r in ys if r["_raw"][i] is not None]
            mean = lambda v: round(sum(v) / len(v), 1) if v else ""
            years.append({"domain": site.name, "year": y, "snapshots": len(ys), "snapshots_with_gaps": len(col(3)),
                          "mean_expected": mean([r["expected"] for r in ys]), "mean_saved": mean([r["saved"] for r in ys]),
                          "mean_gaps": mean([r["gaps"] for r in ys]), "mean_coverage_before_pct": mean(col(0)), "mean_coverage_after_pct": mean(col(1)),
                          "mean_increase_pts": mean(col(2)), "mean_gaps_filled_pct": mean(col(3)),
                          "min_coverage_after_pct": round(min(col(1)), 1) if col(1) else "", "max_coverage_after_pct": round(max(col(1)), 1) if col(1) else "",
                          "min_gaps_filled_pct": round(min(col(3)), 1) if col(3) else "", "max_gaps_filled_pct": round(max(col(3)), 1) if col(3) else ""})
    out = Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    write(out / "coverage_by_snapshot.csv", snaps)
    write(out / "coverage_by_year.csv", years)
    write(out / "unfilled.csv", unf)
    print("mean over each year's snapshots (every snapshot counts equally)")
    print("%-14s %5s %5s %9s | %8s -> %-6s %6s | %s" % ("domain", "year", "snaps", "mean gaps", "coverage", "after", "+pts", "gaps filled: mean (lowest-highest snapshot)"))
    for r in years:
        print("%-14s %5d %5d %9s | %7s%% -> %5s%% %5s%% | %s%% (%s-%s%%)" % (r["domain"], r["year"], r["snapshots"], r["mean_gaps"], r["mean_coverage_before_pct"],
              r["mean_coverage_after_pct"], r["mean_increase_pts"], r["mean_gaps_filled_pct"], r["min_gaps_filled_pct"], r["max_gaps_filled_pct"]))
    print("wrote %s" % out)


if __name__ == "__main__":
    main()
