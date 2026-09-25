"""
dynamic_common.py -- logic shared by both merge scripts
(merge_dynamic_results.py for Firefox/OpenWPM, merge_dynamic_results_chrome.py
for Chrome/Playwright). Pure stdlib, no browser-framework dependency either
way -- this exists specifically so the Chrome pipeline never has to import
anything from a Firefox/OpenWPM-named file. If you're Chrome-only, this is
the only cross-file dependency merge_dynamic_results_chrome.py has.
"""
import json
from pathlib import Path


def diff_storage(visit1: dict, visit2: dict):
    """Compares localStorage + the fixed signal probe across two visits to
    the same page in the same browser profile/context. This is the
    persistence-and-reuse signal: a key written on visit 1 and read back
    *unchanged* on visit 2 is a stable identifier, not a one-off
    computation -- the actual signature of tracking vs. a one-off read."""
    if not visit1 or not visit2:
        return {"comparable": False}
    ls1, ls2 = (visit1.get("local_storage") or {}), (visit2.get("local_storage") or {})
    persisted_unchanged = sorted(k for k in ls1 if k in ls2 and ls1[k] == ls2[k])
    changed = sorted(k for k in ls1 if k in ls2 and ls1[k] != ls2[k])
    newly_written_visit2 = sorted(k for k in ls2 if k not in ls1)

    probe1, probe2 = (visit1.get("signal_probe") or {}), (visit2.get("signal_probe") or {})
    canvas_stable = (probe1.get("canvasDataUrl") is not None
                      and probe1.get("canvasDataUrl") == probe2.get("canvasDataUrl"))

    return {
        "comparable": True,
        "localStorage_persisted_unchanged": persisted_unchanged,
        "localStorage_changed_between_visits": changed,
        "localStorage_written_on_return_visit": newly_written_visit2,
        "canvas_probe_stable_across_visits": canvas_stable,
    }


def attach_to_static_analysis(dynamic_results: dict, analysis_json_path: str, out_path: str):
    """Merges dynamic_results (keyed by sha256) into the static tool's
    analysis.json, adding a "dynamic" field to each matching version."""
    R = json.loads(Path(analysis_json_path).read_text())
    for lin in R.get("lineages", []):
        for v in lin.get("versions", []):
            sha = v.get("sha256")
            # analysis.json truncates sha256 to 12 chars in some places
            # (see write_outputs) -- match on prefix if a full hash isn't present.
            match = dynamic_results.get(sha) or next(
                (d for full, d in dynamic_results.items() if full.startswith(sha or "\0")), None)
            if match:
                v["dynamic"] = match
    Path(out_path).write_text(json.dumps(R, indent=1, default=list))
