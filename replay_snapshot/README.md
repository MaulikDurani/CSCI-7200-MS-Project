# Dynamic fingerprint replay pipeline (Chrome + pywb)

Confirms, for archived script versions `fp_flow_analyzer.py` flags as
structurally suspicious, what's actually read, sent, and persisted at
runtime — by replaying them through a real [pywb](https://github.com/webrecorder/pywb)
collection in headless Chrome ([Playwright](https://playwright.dev/)), isolated from
the live internet.

Windows-only setup (no OpenWPM/Firefox — see bottom).

## Install
```powershell
pip install playwright pywb warcio
python -m playwright install chromium
```
If `playwright install chromium` fails to find its own command, use
`python -m playwright install chromium` — see prior troubleshooting notes
for proxy/permission issues on Windows. (`pywb_replay.py` already calls
`wb-manager`/`wayback` via `python -m`, not their bare command names, for
the same reason — no separate workaround needed for those.)

## Pipeline
```powershell
python schedule_dynamic_jobs.py <site_dir> --out jobs.jsonl
python chrome_crawl.py <site_dir> jobs.jsonl --data-dir ./crawl-data-chrome
python merge_dynamic_results_chrome.py jobs.jsonl ./crawl-data-chrome --attach-to <site_dir>/analysis/analysis.json
```

1. **`schedule_dynamic_jobs.py`** picks lineage versions worth confirming
   (`cluster`/`bundle`/`identifier_forming`/`collector` tier), deduped by
   sha256.
2. **`chrome_crawl.py`** builds (once, cached) a pywb collection from the
   site's archive and replays each job through it twice (a persistence
   check across two visits in one browser profile), fully isolated —
   `context.route()` allows only the local pywb server. Writes
   `calls_/network_/storage_/errors_/vendor_match_<job_id>` sidecars.
3. **`merge_dynamic_results_chrome.py`** turns those into a `dynamic`
   block per version in the static tool's `analysis.json`.

## Why pywb
pywb resolves every archived resource a page references **by its real
URL, automatically** — the same mechanism the actual Wayback Machine uses.
A script needing a sibling library on the page just gets it; nothing
needs to be hand-detected or injected. This replaced an earlier, more
manual approach (a custom HTTP server + a hand-built `dependency_paths`
list) — verified with a real fixture where a script failing with
`myLoader not defined` succeeded once pywb replayed it, with no injection
of any kind.

One thing pywb *can't* do: supply a runtime **global** a script expects
(e.g. `window.require`) that isn't tied to any URL. That's what
`vendor_cache.py` is for — see below.

## Files
| File | Role |
|---|---|
| `fp_flow_analyzer.py` | the static analyzer this pipeline builds on (dependency) |
| `schedule_dynamic_jobs.py` | picks jobs from `analysis.json` tiers |
| `build_pywb_collection.py` | site_dir → WARC, one record per archived resource + real URL |
| `pywb_replay.py` | builds/caches the pywb collection, starts/stops the server, resolves job → replay URL |
| `chrome_instrument.py` | the JS shim (`page.add_init_script`) logging every instrumented API call |
| `vendor_cache.py` | curated library registry (RequireJS, jQuery, lodash), matched against a probe load's actual errors — never injected blanket-style |
| `chrome_crawl.py` | the crawl driver — wires all of the above together |
| `dynamic_common.py` | shared merge logic (`diff_storage`, `attach_to_static_analysis`) |
| `merge_dynamic_results_chrome.py` | sidecars → `dynamic` block per job/version |

## Vendor cache (evidence-gated)
For a global the archive genuinely can't supply (nothing pywb can resolve
by URL), populate once:
```powershell
npm install --prefix vendor_cache requirejs jquery
```
`chrome_crawl.py` then does a throwaway probe load per job, matches the
*actual* errors against the cache, and only injects what matched — never
proactively, since injecting a library the real page never had can change
which code path a script takes. `--vendor-script` supplements this with
anything not in the curated list. `--no-vendor-cache` / omitting the
`vendor_cache` directory disables the probe step entirely.

## Diagnostics
Every merged job carries a `diagnostics` block —
`shim_loaded`, `js_errors`, `requests_blocked_fraction`, and
`likely_cause_of_missing_calls` (only set when `api_calls` is empty) — so
an empty result is self-explanatory instead of requiring a raw-sidecar
dig. Check this first before assuming a "no signals" result means
anything about the site itself.

## Testing status
Everything server/data-side was tested against real components in this
session — real WARC files, a real running pywb server, real HTTP fetches
confirming automatic dependency resolution, and the full pipeline run up
to (not including) actual Chromium page loads. The one thing not
executable here is the final "inside real Chromium" step, since this
sandbox has no installable Chromium binary — run a small batch first and
sanity-check the sidecars before a full crawl.

Note: pywb collection names may only contain letters/digits/underscore/
hyphen (no dots) — `chrome_crawl.py` auto-sanitizes a domain-named
`site_dir` (e.g. `chase.com` → `chase_com`) by default; pass `--collection`
yourself if you want a different name. `--pywb-root` is resolved to an
absolute path internally regardless of whether you pass it as relative —
no need to pass an absolute path yourself.

Note: `network_*.jsonl` now records both requests (`"kind": "request"`)
and their actual responses (`"kind": "response"`, with `status`) — the
earlier version only logged what was asked for, never what came back, so
a 404 had no URL attached to it anywhere in this pipeline's own data.
`merge_dynamic_results_chrome.py`'s `network.failed_responses` surfaces
any non-2xx response directly. Re-run a crawl to get this data; old
sidecars still parse fine (treated as all-requests, no failures known).

Note: fixed a real stale-cache bug — `ensure_collection()` wrote its
manifest *before* `wb-manager add` ran, so any run where indexing failed
or was interrupted left behind a manifest that made every future call
treat the collection as already-built and silently skip indexing forever
(no CDX index, no error, no warning — replay would then 404 on every real
captured page). The manifest is now written only after indexing genuinely
succeeds, and the cache check itself verifies an index file actually
exists before trusting it. **If you hit this** (an `indexes/` folder with
nothing in it, or replay 404s on a page you know is archived), delete
that site's `pywb-data` folder — or pass `--rebuild-collection` — once to
clear the stale state; it won't recur after that with the fixed code.

Note: fixed a second, more consequential stale-data bug — per-job sidecar
files (`calls_/network_/storage_/errors_<job_id>.jsonl`) were append-only
and never cleared between runs. Re-running `chrome_crawl.py` against the
same `--data-dir` (e.g. resuming an interrupted crawl, or re-running after
a code fix) silently mixed rows from different runs — possibly under
different code versions and different pywb server ports — into the same
file. This corrupted more than it looked: `storage_persistence`'s
visit1-vs-visit2 comparison could end up comparing two visits from
*different* crawl sessions, `network` port numbers could mismatch within
what looked like one job, and error/call counts could include artifacts
from an already-fixed prior run. `run_job()` now deletes a job's sidecar
files at the very start of each run, so re-running always starts clean.
**Any `analysis_with_dynamic_chrome.json` produced before this fix, from
a `--data-dir` that was reused across multiple runs, should be treated as
unreliable** — re-run the crawl with the fixed code before trusting any
of its `storage_persistence` or per-job diagnostics.

---

## Firefox (OpenWPM) — not used, reference only
`crawl.py`, `commands.py`, `js_instrument_settings.py`,
`merge_dynamic_results.py` target OpenWPM, which **doesn't support
Windows at all**. Safe to ignore/delete — except `dynamic_common.py`,
which the Chrome pipeline also depends on.
