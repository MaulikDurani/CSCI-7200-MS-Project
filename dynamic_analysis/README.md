# dynamic_analysis

Replays archived web pages (Wayback Machine snapshots) in an offline Chromium, tracks which browser attribute a script
reads (for example `Screen.width`, `Navigator.userAgent`), follows the value to where it is sent, and writes the result as
CSV tables. Per feature it answers: which attribute, read by which script, sent by which script, to which destination.

This package contains only the dynamic analysis. It has no figure scripts (heatmap, timeline, adoption), no Chrome
roadmap or ledger code, and no archive-completeness testing.

```
snapshot folders  ->  replay  ->  analyze  ->  oracle  ->  analyze --with-oracle
(your Wayback data)   runs/       analysis/     analysis/     analysis/<domain>_linked/
```

## What is in the folder

```
run_dynamic.py          runs the whole loop for every domain and year (the usual entry point)
requirements.txt        Python packages
src/
  fp.py                 command line: replay, analyze, oracle
  index.py              decides what can be served for each capture
  driver.py             Chromium replay of one capture (warm-up load, then measured load)
  rewriter.py           runs the script rewrite (Node + Babel) with a disk cache
  analyze.py            capture.jsonl  ->  five CSV tables
  oracle.py             value check of the claimed flows
  entities.py           who owns a destination, first or third party
  runtime/              runtime.js (page-side hooks and labels), instrument.js (rewrite), package.json
  taxonomy/             the list of hooked features (taxonomy.json, sources.json, features.csv)
  selftest/selftest.py  flows with known answers, run in a real browser
  tests/                offline checks of analyze.py and oracle.py
analysis/entities/      owner and vendor data used to label destinations (see "Data and licences")
```

`runs/`, `analysis/<domain>/`, `analysis/<domain>_linked/` and `logs/` are created when you run it.

## Setup

You need Python 3 (tested on 3.13), Node 18 or newer (tested on 22), and about 1 GB of memory per replay running at once.

From this folder (PowerShell on Windows; the same commands work on macOS and Linux with `python3`):

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1                 # macOS / Linux: source .venv/bin/activate
pip install -r requirements.txt
python -m playwright install chromium        # downloads the browser Playwright drives

cd src\runtime                               # the script rewriter needs Babel
npm install
cd ..\..
```

Check that everything works (about 2 minutes; it runs a synthetic page in Chromium and must end with `PASS`):

```powershell
python src\selftest\selftest.py
python src\tests\test_analyze.py             # offline, a few seconds, must print PASS
python src\tests\test_oracle.py
```

If Chromium is installed somewhere else, pass `--chromium-path <path>` to the replay (see below).

## Input: the snapshot folders

The replay reads one folder per domain, produced by your Wayback collection step:

```
<wayback folder>/<domain>/
    captures.jsonl          one line per capture: capture_id, timestamp (YYYYMMDDhhmmss), page url, ...
    external_scripts.csv
    html/                   <capture_id>.html
    inline/                 <capture_id>_<NNN>_<hash>.js
    external/               <capture_id>_<first 20 hex of sha256(script url)>.js
    fills/                  optional: scripts filled in for gaps (used with --fills)
```

`<wayback folder>` holds many of these domain folders, for example `wayback-output-data/wayback-top100`. A folder without a
`captures.jsonl` is skipped.

## Run

### The whole loop (usual way)

From the folder that contains `dynamic_analysis\` and your wayback data (the `-w` path is relative to where you run it):

```powershell
python dynamic_analysis\run_dynamic.py -w wayback-output-data\wayback-top100 --dry-run     # preview, runs nothing
python dynamic_analysis\run_dynamic.py -w wayback-output-data\wayback-top100               # all domains, 2016-2025
python dynamic_analysis\run_dynamic.py -w wayback-output-data\wayback-top100 -d ebay.com -y 2022 --workers 4
python dynamic_analysis\run_dynamic.py -w wayback-output-data\wayback-top100 -- --fills --rewrite-timeout 300
```

For each domain and year it runs `replay`; when a domain's last year has finished it runs `analyze`, then `oracle`, then
`analyze --with-oracle`. Arguments after a lone `--` are passed to `fp.py replay`.

| option | meaning |
|---|---|
| `-w, --wayback` | folder holding the domain folders (required) |
| `-d, --domains` | comma-separated domains (default: all) |
| `-y, --years` | `2016-2025` (default), `2019`, or `2016,2018,2021` |
| `--workers N` | things running at once (default 5, at most 10); each replay is a Chromium of about 1 GB and a core |
| `--dwell N` | seconds on the page after load, per load (default 40) |
| `--force` | redo years that are already finished |
| `--replay-only` | stop after the replays |
| `--analysis-only` | skip the replays; run the three analysis steps on existing runs |
| `--redo-analysis` | run the analysis steps again even if nothing was replayed (use with `--analysis-only` to re-analyze everything) |
| `--stall-minutes N` | kill a replay whose log has had no output for N minutes and skip the domain (default 8) |
| `--capture-minutes N` | same for one capture that runs too long (default 25) |
| `--analysis-stall-minutes N` | the same limit for analyze and oracle (default 30) |
| `-n, --dry-run` | print what would run and stop |

Re-run the same command to resume: a finished year (marked with `.done`) is skipped, and inside a year `fp.py` skips captures
that already have a `meta.json`.

To run only the analysis again on every existing run (for example after changing `analyze.py`):

```powershell
python dynamic_analysis\run_dynamic.py -w wayback-output-data\wayback-top100 --analysis-only --redo-analysis
```

### One step at a time (fp.py)

```powershell
python src\fp.py replay  <wayback folder>\<domain> --year 2022 --out runs
python src\fp.py replay  <wayback folder>\<domain> --year all --out runs        # every year of the domain
python src\fp.py analyze runs\<domain>                                          # -> analysis\<domain>\
python src\fp.py oracle  runs\<domain> --analysis analysis\<domain>             # run after analyze
python src\fp.py analyze runs\<domain> --with-oracle analysis\<domain>          # -> analysis\<domain>_linked\
```

Useful `replay` options:

| option | meaning |
|---|---|
| `--year` | a year, a comma list, or `all` |
| `--capture ID` | only this capture (repeatable) |
| `--dwell N` | seconds on the page after load (default 40) |
| `--fills` | also serve scripts from `fills/` that the archive lacks |
| `--force` | redo captures that already have a `meta.json` |
| `--index-only` | print what can be served and stop |
| `--implicit` | also track implicit patterns (layout measurements, feature tests); off by default |
| `--plain` | do not rewrite scripts: source reads and request logs only, no flows |
| `--no-warm` | skip the warm-up load (only for comparison; the study uses two loads) |
| `--rewrite-timeout N` | seconds allowed to rewrite one script (default 90); raise it for large bundles |
| `--consent-text REGEX` | click a consent button whose label matches, for example `agree\|accept` |
| `--chromium-path PATH` | use a particular Chromium or Chrome executable |
| `--headed` | show the browser window |

`analyze` options: `--min-observed X` (a capture is complete when at least this share of its scripts were observed; default 0.9)
and `--dyn-blocks` (also treat run-time code such as `eval` as making a capture incomplete). `--min-observed 1.0 --dyn-blocks`
restores the old strict rule.

## How the replay works

- Each snapshot is loaded in a fresh browser context (no cookies, storage or cache carry over between snapshots). The saved HTML
  and scripts are served at their original URLs. Every other request is answered locally and never reaches the network.
- About 130 browser functions that read device or browser attributes are hooked. Each value a script reads carries a label.
  When a labelled value reaches a request, a storage write, a navigation or a message, a flow is recorded.
- Every snapshot is loaded twice in the same context. The first load is a warm-up and is discarded. The second load is measured,
  and the page then stays open for the dwell time (40 seconds by default).
- A replay stops a capture when a page makes more than 5,000 requests, the log exceeds 400 MB, or the capture runs more than 25 minutes
  or goes quiet for 8 minutes. Such captures are recorded as skipped.
- Scripts are rewritten by `runtime/instrument.js` and cached by SHA-256 in `runs/_cache`, shared by all domains.

## Output

```
runs/<domain>/<year>/<capture_id>/capture.jsonl    every event, one JSON per line
runs/<domain>/<year>/<capture_id>/meta.json        run facts and errors; written last, so it also marks the capture as finished
runs/<domain>/<year>/summary.json                  one entry per capture of the year
analysis/<domain>/                                 first pass: the five tables below, plus the oracle files
analysis/<domain>_linked/                          second pass: the same tables with the oracle's verdicts added
logs/<domain>_<year>.log, <domain>_<step>.log      one log per replay and per analysis step
```

The tables written by `analyze`:

| file | one row per |
|---|---|
| `flows.csv` | flow event: sink, destination (organisation, party, vendor), writer, features sent |
| `flow_features.csv` | flow and feature: which attribute went where (the main table) |
| `scripts.csv` | script per capture: where it came from, its state, what it read and sent |
| `captures.csv` | capture: counts and coverage (`complete` or `incomplete`, and why) |
| `feature_destination.csv` | year, feature and destination organisation, aggregated |

The oracle adds `oracle_flow_features.csv`, `oracle_summary.csv`, `oracle_markup_requests.csv` and `oracle_recall.csv`.
For each flow it checks whether the value the script read is really in what was sent, and marks it `confirmed`, `weak`
(found, but short or common), `not_found` or `not_checkable`. It tests precision, not recall, so flow counts are lower bounds.

A script is `observed` if it was served and rewritten, `not_instrumented` if it was served but could not be rewritten, and `stubbed`
if it was requested but not served. A capture is `complete` when at least 90% of its scripts were observed and something ran.
A feature that was not seen in an incomplete capture is recorded as `absent_incomplete`, not as absent.

## Data and licences

`analysis/entities/` holds the data that labels destinations as first party or third party and maps them to organisations
(`domain_entity.json`, `fp_vendors.json`, `owners_extra.json`). They come from DuckDuckGo Tracker Radar and the Disconnect
lists, both under CC BY-NC-SA 4.0, so use is non-commercial research with attribution and share-alike. See
`analysis/entities/ATTRIBUTION.md`. A domain missing from these files is treated as its own organisation, which makes it third
party to the site.

## Troubleshooting

- **A domain is skipped or a year fails.** Look at `logs/<domain>_<year>.log`. A stalled replay is killed together with its Chromium and
  node processes, and re-running the command resumes it. A capture that timed out has a `timeout.json` next to it; delete the file to try
  the capture again.
- **Out of memory.** Lower `--workers`.
- **`Executable doesn't exist` from Playwright.** Run `python -m playwright install chromium`, or pass `--chromium-path`.
- **`Cannot find module '@babel/...'`.** Run `npm install` in `src\runtime`. Node 18 or newer is required.
- **`No module named tldextract`.** Run `pip install -r requirements.txt` in the active environment.
- **A page seems stuck.** Set `FP_DEBUG=1` to print step markers into the replay log.
- **Windows.** Every replay is placed in a job object so that Chromium and node end when `run_dynamic.py` is closed. This part has not
  been tested on Windows. If the job object cannot be created, the other cleanup paths still work.

## Tests

- `python src\tests\test_analyze.py` and `python src\tests\test_oracle.py` run offline on small hand-made captures.
- `python src\selftest\selftest.py` runs a synthetic page in Chromium with known flows, in default and implicit mode, with and without the warm-up.
  Run it after changing `runtime.js`, `instrument.js` or `driver.py`; it must print `PASS`.
