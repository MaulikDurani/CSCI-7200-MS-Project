#!/usr/bin/env python3
"""
fp.py -- command line of dynamic_analysis.

    python src/fp.py replay <site_dir> --year 2019                 one year of one domain folder (holds captures.jsonl)
    python src/fp.py replay <site_dir> --year all --out runs        every year; output runs/<domain>/<year>/<capture>/capture.jsonl
    python src/fp.py replay <site_dir> --year 2022 --capture 494709bf330f5544f84d
    python src/fp.py oracle  runs/<domain>                          value check of the flows (run after analyze)
    python src/fp.py analyze runs/<domain>                          CSV tables into analysis/<domain>/   (pip install tldextract)

First time: cd src/runtime && npm install   (Babel, needs node 18+), then  pip install playwright && playwright install chromium.
"""
import argparse
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from index import build_index, load_captures  # noqa: E402


def cmd_replay(a):
    site = Path(a.site_dir)
    if not (site / "captures.jsonl").exists():
        sys.exit("%s has no captures.jsonl" % site)
    years = sorted({int(c["timestamp"][:4]) for c in load_captures(site)})
    if a.year != "all":
        want = {int(y) for y in a.year.split(",")}
        years = [y for y in years if y in want]
    if not years:
        sys.exit("no captures for year %s in %s" % (a.year, site))
    only = set(a.capture) if a.capture else None
    from driver import run_year
    opts = {"dwell": a.dwell, "headed": a.headed, "blocked_as": a.blocked_as, "consent_text": a.consent_text,
            "nav_timeout": a.nav_timeout, "chromium_path": a.chromium_path, "user_agent": None, "use_fills": a.fills,
            "rewrite_timeout": a.rewrite_timeout, "implicit": a.implicit, "plain": a.plain, "warm": not a.no_warm, "cache": a.cache}
    domain = None
    for y in years:
        index = build_index(site, year=y)
        domain = domain or index[0]["domain"] or site.name
        if only:
            have = {c["capture_id"] for c in index}
            if not (only & have):
                continue
        out_dir = Path(a.out) / domain
        print("year %d: %d captures in %s" % (y, len(index), site))
        for c in index:
            s = c["summary"]
            print("  %s  %s  html=%s  external %d/%d served" % (c["timestamp"], c["capture_id"], "ok" if s["html_present"] else "MISSING",
                                                                s["external_served"], s["external_listed"]))
        if a.index_only:
            continue
        summary_path = out_dir / str(y) / "summary.json"
        summary_path.parent.mkdir(parents=True, exist_ok=True)

        def save(results, _p=summary_path):
            _p.write_text(json.dumps(results, indent=2), encoding="utf-8")
        results = run_year(index, opts, out_dir, only=only, on_result=save, force=a.force)
        save(results)
        for r in results:
            c = r.get("counts", {})
            print("  %s  %s  nav_error=%s %s" % (r["capture_id"], {k: c[k] for k in sorted(c)} if c else r.get("error"), r.get("nav_error"), ""))


def cmd_analyze(a):
    import analyze
    analyze.run(a.run_dir, a.out, a.with_oracle, a.min_observed, a.dyn_blocks)


def cmd_oracle(a):
    import oracle
    oracle.run(a.run_dir, a.analysis)


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    sub = ap.add_subparsers(dest="cmd", required=True)
    r = sub.add_parser("replay", help="replay captures in Chromium and write capture.jsonl")
    r.add_argument("site_dir", help="one domain directory (holds captures.jsonl)")
    r.add_argument("--year", default="all", help="a year, a comma list, or all [all]")
    r.add_argument("--capture", action="append", default=None, help="only this capture_id (repeatable)")
    r.add_argument("--out", default="runs", help="output root; a folder per domain is made inside [runs]")
    r.add_argument("--dwell", type=int, default=40, help="seconds to stay on the page after load [40]")
    r.add_argument("--implicit", action="store_true",
                   help="also track the known implicit patterns (layout measurements, feature tests); off by default")
    r.add_argument("--plain", action="store_true", help="do not rewrite the page's scripts: source reads and request logs only, no flows")
    r.add_argument("--no-warm", action="store_true",
                   help="skip the warm-up load (only for comparing with the normal two-load run; the study uses two loads: warm-up, then measured)")
    r.add_argument("--fills", action="store_true", help="also serve fills/ (files from fill_gaps.py) for scripts the archive lacks")
    r.add_argument("--force", action="store_true", help="redo captures that already have a meta.json")
    r.add_argument("--index-only", action="store_true", help="print what can be served and stop")
    r.add_argument("--cache", default=None, help="folder for rewritten scripts (default <out>/_cache)")
    r.add_argument("--rewrite-timeout", type=int, default=90, help="seconds allowed to rewrite one script before it is left as is [90]; raise for large bundles")
    r.add_argument("--blocked-as", choices=["empty", "abort"], default="empty", help="how unserved requests are answered [empty]")
    r.add_argument("--consent-text", default=None, help="regex of a consent button label to click, e.g. 'agree|accept'")
    r.add_argument("--nav-timeout", type=int, default=60, help="seconds to wait for the page load event [60]")
    r.add_argument("--chromium-path", default=None, help="path to a Chromium/Chrome executable (default: Playwright's)")
    r.add_argument("--headed", action="store_true", help="show the browser window")
    r.set_defaults(fn=cmd_replay)
    z = sub.add_parser("analyze", help="turn a run folder into the CSV tables (flows, flow_features, scripts, captures, feature_destination)")
    z.add_argument("run_dir", help="runs/<domain> written by replay")
    z.add_argument("--out", default=None, help="output folder [analysis/<domain>]")
    z.add_argument("--with-oracle", default=None, metavar="DIR", help="second pass: folder with the oracle_* files (analysis/<domain>); output goes to analysis/<domain>_linked unless --out is given")
    z.add_argument("--min-observed", type=float, default=None, help="a capture is complete when at least this share of its scripts were observed [0.9]; 1.0 = every script")
    z.add_argument("--dyn-blocks", action="store_true", default=None, help="also treat run-time code (eval, new Function) as making a capture incomplete (the old rule)")
    z.set_defaults(fn=cmd_analyze)
    o = sub.add_parser("oracle", help="value check: is the value each flow claims to carry really in what was sent? (run after analyze)")
    o.add_argument("run_dir", help="runs/<domain> written by replay")
    o.add_argument("--analysis", default=None, help="folder holding analyze's flow_features.csv [analysis/<domain>]; oracle_* files are written there")
    o.set_defaults(fn=cmd_oracle)
    a = ap.parse_args()
    if getattr(a, "cache", 1) is None:
        a.cache = str(Path(a.out) / "_cache")
    a.fn(a)


if __name__ == "__main__":
    main()
