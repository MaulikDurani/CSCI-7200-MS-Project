#!/usr/bin/env python3
"""
build_dashboard.py -- scans a directory for fp_flow_analyzer.py-style
analysis JSON files (optionally merged with dynamic replay data via
merge_dynamic_results_chrome.py's --attach-to), and generates one
interactive HTML dashboard covering all of them: a cross-site overview
table plus each site's own lineage-timeline/detail view.

Any file in the directory that isn't a valid analysis JSON (wrong schema,
not JSON at all) is skipped with a warning, not treated as fatal -- so a
folder that's a mix of analysis outputs and other files works fine.

Usage:
    python build_dashboard.py ./analyses/ --out fp_dashboard.html
"""
import argparse
import json
import logging
from pathlib import Path

logger = logging.getLogger("build_dashboard")

REQUIRED_KEYS = {"site", "lineages"}


def find_analysis_files(input_dir: Path, recursive: bool = True):
    pattern = "**/*.json" if recursive else "*.json"
    return sorted(input_dir.glob(pattern))


def extract_site_data(path: Path):
    """Returns a dashboard-ready dict for one analysis file, or None if the
    file isn't a valid analysis JSON (logged, not raised -- one bad file
    shouldn't kill a whole-directory run)."""
    try:
        d = json.loads(path.read_text(encoding="utf-8"))
    except (json.JSONDecodeError, UnicodeDecodeError) as e:
        logger.warning("skipping %s: not valid JSON (%s)", path.name, e)
        return None
    if not isinstance(d, dict) or not REQUIRED_KEYS.issubset(d.keys()):
        logger.warning("skipping %s: doesn't look like an analysis.json (missing %s)",
                        path.name, REQUIRED_KEYS - set(d.keys() if isinstance(d, dict) else []))
        return None

    lineages_out = []
    for lin in d.get("lineages", []):
        versions_with_dyn = [v for v in lin.get("versions", []) if "dynamic" in v]
        if not versions_with_dyn:
            continue
        lineages_out.append({
            "id": lin["id"], "key": lin["key"], "kind": lin.get("kind"),
            "versions": versions_with_dyn,
        })

    return {
        "site": d["site"],
        "n_snapshots": len(d.get("snapshots", [])),
        "n_files": d.get("n_files"),
        "n_lineages_total": len(d.get("lineages", [])),
        "vendor_matrix": d.get("vendor_matrix", {}),
        "lineages": lineages_out,
        "_source_file": path.name,
    }


def build_dashboard(input_dir: str, out_path: str, template_path: str = None, recursive: bool = True):
    input_dir = Path(input_dir)
    if not input_dir.is_dir():
        raise NotADirectoryError("%s is not a directory" % input_dir)

    files = find_analysis_files(input_dir, recursive=recursive)
    logger.info("found %d .json file(s) under %s", len(files), input_dir)

    sites, seen_site_names = [], {}
    for f in files:
        site = extract_site_data(f)
        if site is None:
            continue
        # Two files for the same site name (e.g. a stale copy left in the
        # directory) would silently collide in the dashboard's per-site
        # tab lookup -- keep the one with more dynamically-confirmed
        # versions rather than picking arbitrarily, and say so.
        if site["site"] in seen_site_names:
            prev = seen_site_names[site["site"]]
            logger.warning("multiple files for site '%s' (%s and %s) -- keeping whichever has "
                            "more dynamically-confirmed versions", site["site"],
                            prev["_source_file"], site["_source_file"])
            if len(site["lineages"]) <= len(prev["lineages"]):
                continue
            sites = [s for s in sites if s["site"] != site["site"]]
        seen_site_names[site["site"]] = site
        sites.append(site)
        logger.info("  %s -> site=%s, %d lineages total, %d with dynamic confirmation",
                    f.name, site["site"], site["n_lineages_total"], len(site["lineages"]))

    if not sites:
        raise ValueError("no valid analysis JSON files found under %s" % input_dir)

    template_path = Path(template_path) if template_path else Path(__file__).parent / "dashboard_template.html"
    template = template_path.read_text(encoding="utf-8")

    data_json = json.dumps(sites, separators=(",", ":")).replace("</script>", "<\\/script>")
    output = template.replace("__DASHBOARD_DATA__", data_json)

    Path(out_path).write_text(output, encoding="utf-8")
    logger.info("wrote dashboard (%d sites) to %s", len(sites), out_path)
    return sites


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("input_dir", help="directory containing analysis JSON files")
    ap.add_argument("--out", default="fp_dashboard.html")
    ap.add_argument("--template", default=None, help="override the HTML template path")
    ap.add_argument("--no-recursive", action="store_true", help="only scan the top level of input_dir")
    a = ap.parse_args()

    build_dashboard(a.input_dir, a.out, template_path=a.template, recursive=not a.no_recursive)


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO, format="%(message)s")
    main()