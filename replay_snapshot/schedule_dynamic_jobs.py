#!/usr/bin/env python3
"""
schedule_dynamic_jobs.py -- decides which archived script versions are worth
a real browser replay, and emits one job per selected version with
everything the replay stage needs to load it.

Rather than re-parsing the site archive, this imports fp_flow_analyzer.py
directly and reuses its own load_site/collect_instances/build_lineages/
versions_of functions -- the static tool has already solved "which file on
disk is which version of which script," so the scheduler doesn't re-solve it.

Selection: only lineage *versions* whose static tightness tier suggests
something worth confirming dynamically (WORTH_REPLAYING below). This is
deliberately conservative -- version count is usually far smaller than
snapshot count (many snapshots share one version, see versions_of()), so
even a modest site archive keeps the number of real browser runs small.

Usage:
    python schedule_dynamic_jobs.py wayback_output/coinbase.com --out jobs.jsonl
"""
import argparse
import json
import sys
from pathlib import Path

# fp_flow_analyzer.py is expected alongside this file, or on PYTHONPATH.
sys.path.insert(0, str(Path(__file__).resolve().parent))
import fp_flow_analyzer as fpa  # noqa: E402

# Tiers worth a dynamic run. "isolated"/"none"/"bundle_loose" are skipped --
# either nothing to confirm, or the static tool already suspects coincidence.
WORTH_REPLAYING = {"cluster", "bundle", "identifier_forming", "collector"}


def build_jobs(site_dir, vendors=None, tiers=WORTH_REPLAYING):
    vendors = vendors or dict(fpa.VENDORS)
    site, caps, ts_by_cid, cid_by_ts, rows = fpa.load_site(site_dir)
    inst, rows_by_snap = fpa.collect_instances(site, caps, ts_by_cid, cid_by_ts, rows)
    for it in inst:
        it["analysis"] = fpa.analyze_file(it["path"], "html" if it["kind"] == "html" else "js", vendors)

    scripts = [it for it in inst if it["kind"] in ("external", "inline")]
    lineages = fpa.build_lineages(scripts)

    jobs = []
    for L in lineages:
        for v in fpa.versions_of(L):
            a = v["instance"]["analysis"]
            tier = a["tightness"]["tier"]
            if tier not in tiers:
                continue
            tightness = a["tightness"]
            jobs.append({
                "job_id": "%s_L%d_v%s" % (site.name, L["id"], v["sha256"][:10]),
                "site": site.name,
                "lineage_id": L["id"],
                "lineage_key": L["key"],
                "script_kind": L["kind"],                    # external | inline
                "sha256": v["sha256"],
                "tier": tier,
                "capture_id": v["instance"]["cid"],           # matches pywb_replay's collection keys
                "snapshot_ts": v["first"],
                "n_snapshots_covered": len(v["snapshots"]),   # how many real snapshots this one run stands in for
                "script_path": v["instance"]["path"],          # archived JS file on disk (informational)
                "script_url": v["instance"].get("url"),         # original URL, external scripts only
                "categories_expected": a["categories_scoped"],    # what static analysis says to look for
                "convergence_expected": tightness.get("convergence", []),
            })

    # De-dupe by sha256: two lineages sharing a vendored copy of the same
    # script shouldn't burn two browser runs.
    seen, deduped = set(), []
    for j in jobs:
        if j["sha256"] in seen:
            continue
        seen.add(j["sha256"])
        deduped.append(j)
    return deduped


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("site_dir")
    ap.add_argument("--out", default="jobs.jsonl")
    ap.add_argument("--tiers", nargs="*", default=None,
                     help="override which tiers count as worth replaying")
    a = ap.parse_args()
    tiers = set(a.tiers) if a.tiers else WORTH_REPLAYING
    jobs = build_jobs(a.site_dir, tiers=tiers)
    with open(a.out, "w") as f:
        for j in jobs:
            f.write(json.dumps(j) + "\n")
    print("wrote %d jobs (of tiers %s) to %s" % (len(jobs), sorted(tiers), a.out))


if __name__ == "__main__":
    main()
