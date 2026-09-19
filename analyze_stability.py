#!/usr/bin/env python3
"""
analyze_stability.py

Implements both stability definitions from the brainstorm, as continuous
scores rather than binary yes/no:

1. Website-side persistence: how long, as a fraction of the site's whole
   observed timespan, was a signal present WITHOUT INTERRUPTION at its
   longest stretch. Built from the same merged snapshot profiles
   chrome_signal_evolution.py already produces.

2. Browser-side stability: how long, as a fraction of the same observed
   timespan, did Chrome go WITHOUT shipping any feature whose keywords
   match that signal, at its longest gap. Built from the same
   find_keyword_matches() machinery, but run once across the FULL dated
   milestone history rather than per-transition windows.

Both are deliberately defined the same way -- longest unbroken run/gap,
divided by total observed span -- so they're directly comparable on one
0-1 scale, and a score of 1.0 in either cleanly recovers the original
binary case (always present the whole time / Chrome never touched it at
all).

The two scores are reported together, and NOT collapsed into one number,
because the interesting finding is often the MISMATCH between them: a
signal Chrome kept restricting/touching, that a site kept using anyway
(high website persistence, low browser stability) is a different and
arguably more actionable story than a signal neither side ever touched.

Usage:
    python analyze_stability.py wayback_output/coinbase.com/fingerprint_signals.jsonl chrome-roadmap-40-154.json
    python analyze_stability.py wayback_output/coinbase.com/fingerprint_signals.jsonl chrome-roadmap-40-154.json \\
        --start-date 2019-01-01 --end-date 2024-01-01 -o stability_coinbase.json

Requires: pip install matplotlib
"""

import argparse
import json
import sys
from datetime import datetime
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

sys.path.insert(0, str(Path(__file__).resolve().parent))
from chrome_signal_evolution import (
    load_raw_records, merge_snapshot_profiles, load_chrome_milestones,
    find_keyword_matches, infer_domain_from_path,
)

CATEGORY_COLORS = {
    "fingerprint_property": "#378ADD",
    "tracking": "#1D9E75",
    "fingerprinting_vendor": "#D85A30",
}


def all_signal_names(snapshots: list) -> dict:
    """Returns {signal_name: category} for every signal observed in any
    snapshot, across all categories."""
    out = {}
    for snap in snapshots:
        for category, names in snap.get("signals", {}).items():
            for name in names:
                out[name] = category
    return out


def website_stability(snapshots: list, signal_name: str, category: str,
                       range_start: datetime, range_end: datetime) -> dict:
    """
    Longest unbroken run (in days) that `signal_name` was continuously
    present across consecutive snapshots, as a fraction of the total
    observed span. A run is defined over CONSECUTIVE snapshots in the
    sorted list -- a gap where the signal disappears then reappears breaks
    the run, even if intervening snapshots don't mention the signal at all
    (absence is absence, whether or not anything else changed).
    """
    total_days = (range_end - range_start).days
    if total_days <= 0:
        return {"score": None, "longest_run_days": None, "reason": "degenerate date range"}

    present_dates = []
    for snap in snapshots:
        d = datetime.fromisoformat(snap["date"])
        if not (range_start <= d <= range_end):
            continue
        is_present = signal_name in snap.get("signals", {}).get(category, [])
        present_dates.append((d, is_present))
    present_dates.sort()

    if not present_dates:
        return {"score": None, "longest_run_days": None, "reason": "no snapshots in range"}

    longest_run_days = 0
    run_start = None
    prev_present = False
    for d, present in present_dates:
        if present and not prev_present:
            run_start = d
        if present:
            longest_run_days = max(longest_run_days, (d - run_start).days)
        else:
            run_start = None
        prev_present = present

    return {
        "score": round(longest_run_days / total_days, 4),
        "longest_run_days": longest_run_days,
        "total_days": total_days,
    }


def browser_stability(chrome_milestones: list, signal_name: str,
                       range_start: datetime, range_end: datetime) -> dict:
    """
    Longest gap (in days) with NO Chrome feature matching this signal's
    keywords, within [range_start, range_end], as a fraction of the total
    span. Considers the gap from range_start to the first match, between
    consecutive matches, and from the last match to range_end. If zero
    matches exist anywhere in range, the whole span counts as one gap
    (score = 1.0 -- Chrome never touched this at all).
    """
    total_days = (range_end - range_start).days
    if total_days <= 0:
        return {"score": None, "longest_gap_days": None, "reason": "degenerate date range"}

    touch_dates = []
    for m in chrome_milestones:
        push = datetime.fromisoformat(m["push_date"])
        if not (range_start <= push <= range_end):
            continue
        if find_keyword_matches(signal_name, m["features"]):
            touch_dates.append(push)
    touch_dates.sort()

    if not touch_dates:
        return {"score": 1.0, "longest_gap_days": total_days, "touch_count": 0}

    boundaries = [range_start] + touch_dates + [range_end]
    longest_gap_days = max((b2 - b1).days for b1, b2 in zip(boundaries, boundaries[1:]))

    return {
        "score": round(longest_gap_days / total_days, 4),
        "longest_gap_days": longest_gap_days,
        "touch_count": len(touch_dates),
        "total_days": total_days,
    }


def main():
    parser = argparse.ArgumentParser(
        description="Compute continuous website-persistence and browser-stability "
                    "scores per signal, and visualize them against each other."
    )
    parser.add_argument("signals_jsonl", help="Path to one site's fingerprint_signals.jsonl")
    parser.add_argument("chrome_roadmap_file", help="Path to chrome_roadmap.json")
    parser.add_argument("--start-date", default=None, help="YYYY-MM-DD (default: site's earliest snapshot)")
    parser.add_argument("--end-date", default=None, help="YYYY-MM-DD (default: site's latest snapshot)")
    parser.add_argument("--domain", default=None, help="Override inferred domain name")
    parser.add_argument("-o", "--out", default=None, help="Output JSON path (default: stability_<domain>.json)")
    parser.add_argument("--plot-out", default=None, help="Output scatter plot PNG (default: stability_<domain>.png)")
    args = parser.parse_args()

    signals_path = Path(args.signals_jsonl)
    roadmap_path = Path(args.chrome_roadmap_file)
    for p in (signals_path, roadmap_path):
        if not p.exists():
            print(f"Error: file not found: {p}", file=sys.stderr)
            sys.exit(1)

    domain = args.domain or infer_domain_from_path(signals_path)
    raw_records = load_raw_records(signals_path)
    snapshots = merge_snapshot_profiles(raw_records)
    if not snapshots:
        print("Error: no snapshots with a parseable date found.", file=sys.stderr)
        sys.exit(1)

    range_start = datetime.fromisoformat(args.start_date) if args.start_date else \
        datetime.fromisoformat(snapshots[0]["date"])
    range_end = datetime.fromisoformat(args.end_date) if args.end_date else \
        datetime.fromisoformat(snapshots[-1]["date"])
    print(f"Site: {domain}. Analyzing {range_start.date()} to {range_end.date()} "
          f"({len(snapshots)} snapshot(s) total).", file=sys.stderr)

    chrome_milestones = load_chrome_milestones(roadmap_path)
    print(f"Loaded {len(chrome_milestones)} dated Chrome milestone(s).", file=sys.stderr)

    signals = all_signal_names(snapshots)
    print(f"Found {len(signals)} distinct signal(s) across all snapshots.\n", file=sys.stderr)

    results = []
    for signal_name, category in signals.items():
        ws = website_stability(snapshots, signal_name, category, range_start, range_end)
        bs = browser_stability(chrome_milestones, signal_name, range_start, range_end)
        results.append({
            "signal_name": signal_name,
            "category": category,
            "website_persistence": ws,
            "browser_stability": bs,
        })

    results.sort(key=lambda r: (r["website_persistence"]["score"] or 0), reverse=True)

    output = {
        "domain": domain,
        "start_date": range_start.date().isoformat(),
        "end_date": range_end.date().isoformat(),
        "signal_count": len(results),
        "signals": results,
    }
    out_path = Path(args.out) if args.out else Path(f"stability_{domain}.json")
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(output, f, indent=2, ensure_ascii=False)
    print(f"Wrote {out_path}", file=sys.stderr)

    print("\n=== Top 10 by website persistence ===")
    for r in results[:10]:
        ws, bs = r["website_persistence"]["score"], r["browser_stability"]["score"]
        print(f"  {r['signal_name']:50} website={ws}  browser={bs}")

    mismatches = [r for r in results
                  if (r["website_persistence"]["score"] or 0) >= 0.8
                  and (r["browser_stability"]["score"] or 1) <= 0.5]
    print(f"\n=== Mismatch cases (website persistent >=0.8, browser stability <=0.5): {len(mismatches)} ===")
    for r in mismatches:
        print(f"  {r['signal_name']}: website={r['website_persistence']['score']}, "
              f"browser={r['browser_stability']['score']} "
              f"({r['browser_stability'].get('touch_count', '?')} Chrome touches)")

    # Scatter: browser_stability (x) vs website_persistence (y), colored by category
    fig, ax = plt.subplots(figsize=(9, 8))
    for category, color in CATEGORY_COLORS.items():
        xs = [r["browser_stability"]["score"] for r in results
              if r["category"] == category and r["browser_stability"]["score"] is not None]
        ys = [r["website_persistence"]["score"] for r in results
              if r["category"] == category and r["website_persistence"]["score"] is not None]
        ax.scatter(xs, ys, label=category, color=color, s=70, alpha=0.75, edgecolor="white")

    ax.axvline(0.5, color="gray", linestyle="--", linewidth=0.8, alpha=0.6)
    ax.axhline(0.5, color="gray", linestyle="--", linewidth=0.8, alpha=0.6)
    ax.set_xlabel("Browser stability (1.0 = Chrome never touched this signal)")
    ax.set_ylabel("Website persistence (1.0 = present the whole observed period)")
    ax.set_title(f"Signal stability: {domain}\n({range_start.date()} to {range_end.date()})")
    ax.set_xlim(-0.05, 1.05)
    ax.set_ylim(-0.05, 1.05)
    ax.legend(title="Category")
    ax.text(0.02, 0.02, "browser churned,\nsite dropped it", fontsize=8, color="gray", alpha=0.8)
    ax.text(0.98, 0.02, "durable vector:\nboth stable", fontsize=8, color="gray", alpha=0.8, ha="right")
    ax.text(0.02, 0.98, "mismatch: site kept it\ndespite browser churn", fontsize=8, color="gray", alpha=0.8, va="top")
    fig.tight_layout()

    plot_path = Path(args.plot_out) if args.plot_out else Path(f"stability_{domain}.png")
    fig.savefig(plot_path, dpi=150)
    plt.close(fig)
    print(f"\nWrote {plot_path}")


if __name__ == "__main__":
    main()