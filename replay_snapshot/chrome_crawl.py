#!/usr/bin/env python3
"""
chrome_crawl.py -- Chrome/Playwright crawl driver, replaying archived
scripts through a real pywb collection (see pywb_replay.py,
build_pywb_collection.py) instead of the old hand-rolled HTTP server.

Why pywb: it resolves every archived resource a page references by its
REAL original URL automatically (server + client-side rewriting), so a
script that needs a sibling library on the page just gets it, the same
way the original Wayback archive itself works -- no more per-job
dependency_paths list to compute and inject by hand. One pywb collection
is built once per site_dir (cached across runs) and one server serves
every job.

vendor_cache.py still applies, unchanged in spirit, but injected via
Playwright's own page.add_init_script(path=...) now rather than a
synthetic <script> tag on our old server -- for a runtime GLOBAL a script
expects (e.g. window.require) that isn't tied to any specific URL, so
pywb's URL-based resolution can't help with it regardless.

Network isolation: context.route("**/*", ...) allows only 127.0.0.1
(where pywb itself listens) -- unchanged from before.

Output, per job, in --data-dir:
  calls_<job_id>.jsonl     one line per instrumented API call/read (both visits);
                           if a visit recorded nothing, a {"_meta": "no_calls_recorded",
                           "shim_loaded": bool} row is written instead
  network_<job_id>.jsonl   one line per outgoing request (both visits), tagged
                           "allowed": true/false
  storage_<job_id>.jsonl   one line per visit: cookies + localStorage + probe
  errors_<job_id>.jsonl    page JS exceptions and console.error/warning output
  vendor_match_<job_id>.json   what vendor_cache matched (if the cache is enabled)

Requires: `pip install playwright pywb warcio && playwright install chromium`
(the Chromium binary download needs real internet access.)
"""
import argparse
import json
import logging
import re
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

import pywb_replay
import vendor_cache
from chrome_instrument import INIT_SCRIPT

logger = logging.getLogger("chrome_pipeline")

SIGNAL_PROBE_JS = """
() => {
  const out = {};
  try { out.language = navigator.language; } catch (e) {}
  try { out.platform = navigator.platform; } catch (e) {}
  try { out.hardwareConcurrency = navigator.hardwareConcurrency; } catch (e) {}
  try { out.deviceMemory = navigator.deviceMemory; } catch (e) {}
  try { out.maxTouchPoints = navigator.maxTouchPoints; } catch (e) {}
  try { out.webdriver = navigator.webdriver; } catch (e) {}
  try {
    const c = document.createElement('canvas');
    const ctx = c.getContext('2d');
    ctx.textBaseline = 'top'; ctx.font = '14px Arial';
    ctx.fillText('fp-probe', 2, 2);
    out.canvasDataUrl = c.toDataURL();
  } catch (e) {}
  return out;
}
"""


def _route_allow_only_local(route, request):
    if request.url.startswith("http://localhost") or request.url.startswith("http://127.0.0.1"):
        route.continue_()
    else:
        route.abort()


def _install_error_listeners(page, sink: list):
    def on_pageerror(exc):
        sink.append(str(exc))

    def on_console(msg):
        if msg.type in ("error", "warning"):
            sink.append(msg.text)

    page.on("pageerror", on_pageerror)
    page.on("console", on_console)


def _apply_init_scripts(page, extra_vendor_scripts, matched_vendor_paths):
    page.add_init_script(INIT_SCRIPT)
    for path in list(extra_vendor_scripts or []) + list(matched_vendor_paths or []):
        page.add_init_script(path=path)


def _probe_for_missing_libraries(browser, job: dict, url: str, vendor_cache_dir, dwell: int, timeout: int):
    """One throwaway load, its own context (closed before the real visits
    start), just to see what breaks -- pywb already resolves everything
    it can from the archive, so any remaining error is either a genuinely
    missing dependency (vendor_cache might help) or something no local
    fix can help with (e.g. a live network call the isolation blocks)."""
    context = browser.new_context()
    context.route("**/*", _route_allow_only_local)
    page = context.new_page()
    page.add_init_script(INIT_SCRIPT)
    probe_errors = []
    _install_error_listeners(page, probe_errors)
    try:
        page.goto(url, timeout=timeout * 1000)
        time.sleep(min(dwell, 3))
    except Exception as e:
        logger.warning("probe load failed for %s: %s", job["job_id"], e)
    context.close()

    matched_paths, matched_names, unavailable_names = vendor_cache.match_candidates(
        probe_errors, vendor_cache_dir)
    if matched_names:
        logger.info("job %s: probe matched curated libraries %s", job["job_id"], matched_names)
    if unavailable_names:
        pkgs = " ".join(vendor_cache.CANDIDATE_LIBRARIES[n]["npm_package"] for n in unavailable_names)
        logger.warning("job %s: probe errors suggest %s, not installed -- npm install --prefix %s %s",
                        job["job_id"], unavailable_names, vendor_cache_dir, pkgs)
    return matched_paths, matched_names, unavailable_names


def _snapshot_storage(page, context, job_id, visit_label, out_path):
    try:
        local_storage = page.evaluate(
            "() => { const o = {}; for (let i = 0; i < localStorage.length; i++) "
            "{ const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; }"
        )
    except Exception as e:
        logger.warning("localStorage read failed for %s/%s: %s", job_id, visit_label, e)
        local_storage = None
    try:
        cookies = context.cookies()
    except Exception as e:
        logger.warning("cookie read failed for %s/%s: %s", job_id, visit_label, e)
        cookies = []
    try:
        probe = page.evaluate(SIGNAL_PROBE_JS)
    except Exception as e:
        logger.warning("signal probe failed for %s/%s: %s", job_id, visit_label, e)
        probe = None

    record = {
        "job_id": job_id, "visit": visit_label, "url": page.url,
        "local_storage": local_storage,
        "cookies": [{"name": c.get("name"), "value": c.get("value"), "domain": c.get("domain")} for c in cookies],
        "signal_probe": probe,
    }
    with open(out_path, "a", encoding="utf-8") as f:
        f.write(json.dumps(record) + "\n")


def run_job(browser, job: dict, url: str, data_dir: Path, dwell: int, timeout: int,
            extra_vendor_scripts: list = None, vendor_cache_dir=None):
    matched_paths, matched_names, unavailable_names = [], [], []
    if vendor_cache_dir is not None:
        matched_paths, matched_names, unavailable_names = _probe_for_missing_libraries(
            browser, job, url, vendor_cache_dir, dwell, timeout)

    vendor_match_path = data_dir / ("vendor_match_%s.json" % job["job_id"])
    with open(vendor_match_path, "w", encoding="utf-8") as f:
        json.dump({"job_id": job["job_id"], "probe_ran": vendor_cache_dir is not None,
                   "matched_libraries": matched_names, "unavailable_libraries": unavailable_names}, f)

    calls_path = data_dir / ("calls_%s.jsonl" % job["job_id"])
    net_path = data_dir / ("network_%s.jsonl" % job["job_id"])
    storage_path = data_dir / ("storage_%s.jsonl" % job["job_id"])
    errors_path = data_dir / ("errors_%s.jsonl" % job["job_id"])

    # These are appended to below (multiple writes per job, across two
    # visits) -- but re-running this job against the same --data-dir must
    # start from a clean slate each time, not silently mix rows from a
    # previous run (possibly under different code, a different pywb server
    # port, or an interrupted crawl) into the same file. That mixing is
    # exactly what made visit1/visit2 comparisons and network ports look
    # inconsistent in earlier debugging.
    for p in (calls_path, net_path, storage_path, errors_path):
        p.unlink(missing_ok=True)

    # A fresh context per job: no cookie/storage leakage between jobs'
    # persistence checks.
    context = browser.new_context()

    def route_handler(route, request):
        allowed = request.url.startswith("http://localhost") or request.url.startswith("http://127.0.0.1")
        try:
            rec = {"job_id": job["job_id"], "kind": "request", "url": request.url, "method": request.method,
                   "post_data": request.post_data, "allowed": allowed, "t": time.time()}
        except Exception:
            rec = {"job_id": job["job_id"], "kind": "request", "url": request.url,
                   "method": request.method, "allowed": allowed}
        with open(net_path, "a", encoding="utf-8") as f:
            f.write(json.dumps(rec) + "\n")
        route.continue_() if allowed else route.abort()

    def on_response(response):
        # The piece that was missing: request rows only ever recorded what
        # was *asked for*, never what came back. A 404 was invisible until
        # now -- this is what actually answers "which URL failed."
        try:
            rec = {"job_id": job["job_id"], "kind": "response", "url": response.url,
                   "status": response.status, "ok": response.ok, "t": time.time()}
        except Exception:
            return
        with open(net_path, "a", encoding="utf-8") as f:
            f.write(json.dumps(rec) + "\n")

    context.route("**/*", route_handler)
    context.on("response", on_response)
    page = context.new_page()
    _apply_init_scripts(page, extra_vendor_scripts, matched_paths)

    def on_pageerror(exc):
        with open(errors_path, "a", encoding="utf-8") as f:
            f.write(json.dumps({"job_id": job["job_id"], "kind": "pageerror",
                                 "message": str(exc), "t": time.time()}) + "\n")

    def on_console(msg):
        if msg.type not in ("error", "warning"):
            return
        with open(errors_path, "a", encoding="utf-8") as f:
            f.write(json.dumps({"job_id": job["job_id"], "kind": "console." + msg.type,
                                 "message": msg.text, "t": time.time()}) + "\n")

    page.on("pageerror", on_pageerror)
    page.on("console", on_console)

    for visit_label in ("visit1", "visit2"):
        page.goto(url, timeout=timeout * 1000)
        time.sleep(dwell)
        shim_loaded = page.evaluate("() => !!window.__fp_calls")
        calls = page.evaluate("() => window.__fp_calls || []")
        with open(calls_path, "a", encoding="utf-8") as f:
            for c in calls:
                f.write(json.dumps({"job_id": job["job_id"], "visit": visit_label, **c}) + "\n")
            if not calls:
                f.write(json.dumps({"job_id": job["job_id"], "visit": visit_label,
                                     "_meta": "no_calls_recorded", "shim_loaded": shim_loaded}) + "\n")
        _snapshot_storage(page, context, job["job_id"], visit_label, storage_path)

    context.close()


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("site_dir", help="the archived site directory (same one schedule_dynamic_jobs.py used)")
    ap.add_argument("jobs_file")
    ap.add_argument("--data-dir", default="./crawl-data-chrome")
    ap.add_argument("--pywb-root", default="./pywb-data", help="where the pywb collection is built/cached")
    ap.add_argument("--collection", default=None, help="collection name (default: the site_dir's folder name)")
    ap.add_argument("--rebuild-collection", action="store_true", help="rebuild the WARC even if one is cached")
    ap.add_argument("--dwell", type=int, default=8)
    ap.add_argument("--timeout", type=int, default=45)
    ap.add_argument("--headed", action="store_true")
    ap.add_argument("--vendor-script", action="append", default=[],
                     help="EXTRA local .js file to inject as a page init script on every job "
                          "(repeatable), for a runtime global no amount of archive replay can "
                          "supply (e.g. it was never captured at all).")
    ap.add_argument("--vendor-cache-dir", default="./vendor_cache",
                     help="directory of npm-installed common libraries (see vendor_cache.py), "
                          "auto-matched against a probe load's actual errors. Populate once: "
                          "`npm install --prefix vendor_cache requirejs jquery`. Skipped "
                          "entirely if this directory doesn't exist.")
    ap.add_argument("--no-vendor-cache", action="store_true")
    a = ap.parse_args()

    for vs in a.vendor_script:
        if not Path(vs).is_file():
            ap.error("--vendor-script path does not exist: %s" % vs)

    jobs = [json.loads(l) for l in open(a.jobs_file) if l.strip()]
    logger.info("loaded %d jobs", len(jobs))
    # pywb collection names must match ^[\w][-\w]*$ (letters/digits/
    # underscore/hyphen only) -- a site_dir named after a domain
    # ("chase.com") fails that as-is, so sanitize dots and anything else
    # invalid into underscores.
    default_collection = re.sub(r"[^\w-]", "_", Path(a.site_dir).resolve().name)
    if not re.match(r"^\w", default_collection):
        default_collection = "site_" + default_collection
    collection = a.collection or default_collection
    if not re.match(r"^[\w][-\w]*$", collection):
        ap.error("--collection %r is invalid for pywb (must match ^[\\w][-\\w]*$, "
                  "no dots) -- try %r instead" % (collection, re.sub(r"[^\w-]", "_", collection)))

    vendor_cache_dir = None
    if not a.no_vendor_cache and Path(a.vendor_cache_dir).is_dir():
        vendor_cache_dir = Path(a.vendor_cache_dir)
        installed = [n for n in vendor_cache.CANDIDATE_LIBRARIES
                     if vendor_cache.find_local_entry(n, vendor_cache_dir) is not None]
        logger.info("vendor cache active -- installed: %s (of %s known)",
                    installed, list(vendor_cache.CANDIDATE_LIBRARIES))
    else:
        logger.info("vendor cache probe disabled (no %s, or --no-vendor-cache)", a.vendor_cache_dir)

    data_dir = Path(a.data_dir)
    data_dir.mkdir(parents=True, exist_ok=True)

    logger.info("building/loading pywb collection '%s' from %s ...", collection, a.site_dir)
    entry_by_cid, page_by_cid = pywb_replay.ensure_collection(
        a.site_dir, a.pywb_root, collection=collection, rebuild=a.rebuild_collection)
    logger.info("collection ready: %d synthetic entry pages, %d real captured pages",
                len(entry_by_cid), len(page_by_cid))

    pywb_proc, base_url = pywb_replay.start_server(a.pywb_root)
    logger.info("pywb server up at %s", base_url)

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=not a.headed)
            try:
                for i, job in enumerate(jobs):
                    url = pywb_replay.replay_url(job, base_url, collection, entry_by_cid, page_by_cid)
                    if url is None:
                        logger.warning("[%d/%d] %s: no replay URL (capture not in collection), skipping",
                                        i + 1, len(jobs), job["job_id"])
                        continue
                    logger.info("[%d/%d] %s (tier=%s) -> %s", i + 1, len(jobs), job["job_id"], job["tier"], url)
                    try:
                        run_job(browser, job, url, data_dir, a.dwell, a.timeout,
                                extra_vendor_scripts=a.vendor_script, vendor_cache_dir=vendor_cache_dir)
                    except Exception:
                        logger.exception("job %s failed, continuing", job["job_id"])
            finally:
                browser.close()
    finally:
        pywb_replay.stop_server(pywb_proc)

    print("done. per-job sidecars written to %s" % data_dir)


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO)
    main()