#!/usr/bin/env python3
"""
merge_dynamic_results_chrome.py -- Chrome-pipeline equivalent of
merge_dynamic_results.py. Reads the calls_/network_/storage_*.jsonl
sidecars chrome_crawl.py writes (no SQLite join needed -- everything is
already keyed by job_id, since we write the sidecars ourselves instead of
going through a framework's storage layer with its own visit_id).

Reuses diff_storage() and attach_to_static_analysis() from
dynamic_common.py (pure stdlib, no browser-framework dependency) rather
than reimplementing them, so a version's "dynamic" block in analysis.json
has the same shape regardless of which browser produced it.

Usage:
    python merge_dynamic_results_chrome.py jobs.jsonl ./crawl-data-chrome \\
        --out dynamic_results_chrome.json \\
        --attach-to <site_dir>/analysis/analysis.json
"""
import argparse
import json
from collections import defaultdict
from pathlib import Path

from dynamic_common import attach_to_static_analysis, diff_storage


def _read_jsonl(path: Path):
    if not path.exists():
        return []
    return [json.loads(l) for l in open(path, encoding="utf-8") if l.strip()]


def load_storage(data_dir: Path, job_id: str):
    visits = {}
    for rec in _read_jsonl(data_dir / ("storage_%s.jsonl" % job_id)):
        visits[rec["visit"]] = rec
    return visits


def load_calls(data_dir: Path, job_id: str):
    """Splits calls_*.jsonl into real instrumented calls and the diagnostic
    {"_meta": "no_calls_recorded", "shim_loaded": bool} rows chrome_crawl.py
    writes when a visit produced nothing -- keeping them out of call counts
    while still using them to tell "shim never injected" apart from
    "shim injected, script just didn't do anything instrumented"."""
    rows = _read_jsonl(data_dir / ("calls_%s.jsonl" % job_id))
    calls = [r for r in rows if "_meta" not in r]
    meta = [r for r in rows if "_meta" in r]
    return calls, meta


def summarize_calls(calls: list, categories_expected: list):
    """Loose category match by symbol substring, same approach as the
    OpenWPM merge's api_calls_by_category -- good for triage, not proof;
    read the raw calls_*.jsonl for anything load-bearing."""
    by_cat = defaultdict(int)
    for call in calls:
        sym = (call.get("symbol") or "").lower()
        for cat in categories_expected:
            if cat.replace("_", "") in sym.replace(":", "").replace("_", ""):
                by_cat[cat] += 1
    return {"total_calls": len(calls), "calls_by_expected_category": dict(by_cat)}


def summarize_network(data_dir: Path, job_id: str, calls: list):
    """Cross-references outgoing request URLs/bodies against values the
    instrumentation observed being read (e.g. a canvas data URL, a
    hardwareConcurrency reading) -- a hit here is much stronger evidence of
    actual exfiltration than category proximity alone. Also splits
    allowed vs. blocked requests: a high blocked fraction is itself a
    diagnostic signal (see summarize_diagnostics)."""
    rows = _read_jsonl(data_dir / ("network_%s.jsonl" % job_id))
    # "kind" distinguishes what was asked for ("request") from what came
    # back ("response") -- older sidecars have no "kind" field at all and
    # are all requests, so default to that for backward compatibility.
    requests = [r for r in rows if r.get("kind", "request") == "request"]
    responses = [r for r in rows if r.get("kind") == "response"]

    observed_values = {str(c.get("value")) for c in calls if c.get("value") not in (None, "")}
    for c in calls:
        for a in (c.get("args") or []):
            if a not in (None, ""):
                observed_values.add(str(a))
    matches = []
    for req in requests:
        haystack = (req.get("url") or "") + "|" + (req.get("post_data") or "")
        for v in observed_values:
            if len(v) >= 8 and v in haystack:  # skip trivially short values (avoid noise matches)
                matches.append({"url": req.get("url"), "matched_value_prefix": v[:40]})
                break
    blocked = [r for r in requests if r.get("allowed") is False]
    # This is what was missing before: a status-code round-trip (response
    # rows didn't exist yet), so a console "404" error had no URL attached
    # to it anywhere in this pipeline's own data. Surfaced directly now.
    failed_responses = [{"url": r.get("url"), "status": r.get("status")}
                         for r in responses if r.get("status") and r["status"] >= 400]
    return {
        "total_requests": len(requests),
        "requests_blocked": len(blocked),
        "requests_allowed": len(requests) - len(blocked),
        "requests_matching_observed_values": matches,
        "failed_responses": failed_responses,
    }


def summarize_errors(data_dir: Path, job_id: str):
    errors = _read_jsonl(data_dir / ("errors_%s.jsonl" % job_id))
    return {
        "total": len(errors),
        "pageerrors": [e["message"] for e in errors if e.get("kind") == "pageerror"][:5],
        "console_errors": [e["message"] for e in errors if e.get("kind") == "console.error"][:5],
    }


def summarize_diagnostics(meta_rows: list, errors: dict, network: dict, calls: dict):
    """Ties the above together into one plain-language read on *why* a job
    might have little or no confirmed dynamic evidence, instead of leaving
    that to be inferred from several fields separately."""
    shim_loaded = any(r.get("shim_loaded") for r in meta_rows) or calls["total_calls"] > 0
    blocked_frac = (network["requests_blocked"] / network["total_requests"]
                     if network["total_requests"] else None)
    likely_cause = None
    if calls["total_calls"] == 0:
        if not shim_loaded:
            likely_cause = "instrumentation shim did not attach to the page"
        elif errors["total"] > 0:
            likely_cause = "script threw an error before reaching any instrumented API"
        elif blocked_frac is not None and blocked_frac > 0.5:
            likely_cause = ("most subresources were blocked -- pywb has nothing archived for them; "
                             "check vendor_cache or whether they're worth a Wayback backfill")
        else:
            likely_cause = "script ran without error but never touched an instrumented API"
    return {
        "shim_loaded": shim_loaded,
        "js_errors": errors["total"],
        "requests_blocked_fraction": round(blocked_frac, 2) if blocked_frac is not None else None,
        "likely_cause_of_missing_calls": likely_cause,
    }


def build_dynamic_results(jobs_file: str, data_dir: str):
    jobs = [json.loads(l) for l in open(jobs_file) if l.strip()]
    data_dir = Path(data_dir)
    results = {}
    for job in jobs:
        job_id = job["job_id"]
        visits = load_storage(data_dir, job_id)
        calls, meta_rows = load_calls(data_dir, job_id)
        api_calls = summarize_calls(calls, job["categories_expected"])
        network = summarize_network(data_dir, job_id, calls)
        errors = summarize_errors(data_dir, job_id)
        diag = summarize_diagnostics(meta_rows, errors, network, api_calls)
        results[job["sha256"]] = {
            "job_id": job_id,
            "browser": "chrome",
            "replay_backend": "pywb",
            "tier_static": job["tier"],
            "categories_expected": job["categories_expected"],
            "convergence_expected": job["convergence_expected"],
            "storage_persistence": diff_storage(visits.get("visit1"), visits.get("visit2")),
            "api_calls": api_calls,
            "network": network,
            "errors": errors,
            "diagnostics": diag,
        }
    return results


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("jobs_file")
    ap.add_argument("data_dir")
    ap.add_argument("--out", default="dynamic_results_chrome.json")
    ap.add_argument("--attach-to", default=None)
    a = ap.parse_args()

    results = build_dynamic_results(a.jobs_file, a.data_dir)
    Path(a.out).write_text(json.dumps(results, indent=1))
    print("wrote %d dynamic records to %s" % (len(results), a.out))

    if a.attach_to:
        merged_out = str(Path(a.attach_to).with_suffix(".with_dynamic_chrome.json"))
        attach_to_static_analysis(results, a.attach_to, merged_out)
        print("merged into %s" % merged_out)


if __name__ == "__main__":
    main()