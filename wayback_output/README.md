# Reading the fingerprint-evidence analysis

This folder holds archived (Wayback Machine) copies of each site's homepage scripts, plus the
output of `fp_flow_analyzer.py`, which reads those scripts and reports **which browser-signal
reads they contain, how tightly those reads are bundled, and how that changed over time.**

What it is: structural evidence about code that was present in a snapshot.
What it is not: proof of use or intent. It does not trace whether a value is sent anywhere, and
the tier labels are uncalibrated heuristics. Read every result as "this code was there and looked
like this", never as "this site fingerprinted users".

---

## 1. Where everything lives

Paths are relative to `wayback_output/<site>/` (for example `wayback_output/chase.com/`).

```
wayback_output/
└── <site>/                        e.g. chase.com
    ├── captures.jsonl             one line per Wayback snapshot: capture_id, timestamp, script counts
    ├── external_scripts.csv       every external script each page LISTED, in page order (archived = fetched)
    ├── external/                  fetched external scripts   <capture_id>_<sha256(url)[:20]>.js
    ├── inline/                    inline <script> blocks     <capture_id>_<slot>_<hash>.js
    ├── html/                      saved page HTML            <capture_id>.html
    │
    ├── fingerprint_signals.jsonl  ┐ from the earlier keyword-matching step (not produced by the analyzer);
    ├── signal_file_index.csv      ┘ keyword hits with ~150-character snippets and the saved file they came from
    ├── (other files, e.g. signal_matrix.json, fingerprint_timeline.html, cookie_fp_correlation_all.*,
    │    come from the earlier pipeline; they are not read or written by the analyzer)
    │
    └── analysis/                  <- OUTPUT OF fp_flow_analyzer.py  (the analysis details are here)
        ├── report.md              human-readable summary (start here)
        ├── events.csv             every detected change between consecutive script versions
        ├── versions.csv           one row per script per distinct content version
        ├── snapshot_signals.csv   site-level time series: scripts showing each signal, per snapshot
        ├── analysis.json          all of the above in one machine-readable file
        └── figures/               <- OUTPUT OF fp_visualize.py, if you point --out here (see section 7)
```

- `fp_flow_analyzer.py wayback_output/<site>` writes to `wayback_output/<site>/analysis/` unless
  you pass `--out`.
- `fp_visualize.py` writes to `./figures` unless you pass `--out`. Recommended:
  `--out wayback_output/<site>/analysis/figures`.
- The analyzer never modifies `external/`, `inline/`, `html/`, or the CSV/JSONL inputs. Files whose names
  start with `._` (macOS zip debris) are ignored.

**I want to know...**

| Question | Look at |
|---|---|
| How complete is the data for this site? | `report.md` > Coverage, or `analysis.json` > `coverage` |
| What changed, and in what window? | `events.csv` |
| The history of one script | `versions.csv`, filter on `lineage` |
| Which signals appear in each snapshot, site-wide? | `snapshot_signals.csv` |
| Which security/fraud/personalization vendors show up? | `report.md` > Vendor evidence, or `analysis.json` > `vendor_matrix` |
| The actual code behind a finding | `external/` or `inline/`, found by content hash (section 3) |
| Where a script sat in the page and what URL it had | `external_scripts.csv` |
| The old keyword-match hits | `fingerprint_signals.jsonl`, `signal_file_index.csv` |

---

## 2. Vocabulary

- **Snapshot**: one Wayback capture of the site's homepage. Timestamps are 14 digits,
  `YYYYMMDDhhmmss`. Your data has roughly a December and a January capture per year, so snapshots
  come in pairs about a month apart, and gaps (for example no 2024 capture) are real gaps.
- **Script**: a JavaScript file (external) or block (inline) that the page loaded.
- **Lineage**: one script followed across snapshots even when its URL changes. Deploy stamps
  (`/c/121316/`) and content hashes in URLs are replaced by `{stamp}` and `{h}`, so
  `.../c/121316/.../Reporting.js` and `.../c/120317/.../Reporting.js` are the same lineage. Renamed
  files are linked when their code is at least 85% similar (inline scripts: 50%).
- **Version**: a distinct content (identical bytes) within a lineage. A lineage with 17 snapshots
  can have one version (RequireJS on Chase never changed) or many.
- **Category**: a kind of browser signal read (table below).

### Signal categories

A category is counted when the code **reads** the corresponding API. That is all it means.

| Category | Counted when the code touches |
|---|---|
| `plugins` | `navigator.plugins` |
| `mimetypes` | `.mimeTypes` |
| `language` | `navigator.language` / `.languages` |
| `platform` | `navigator.platform` |
| `webdriver` | `navigator.webdriver` |
| `connection` | `navigator.connection` |
| `cookie_enabled` | `navigator.cookieEnabled` |
| `dnt` | `navigator.doNotTrack` |
| `cpu` | `hardwareConcurrency` |
| `memory` | `deviceMemory` |
| `touch` | `maxTouchPoints` |
| `client_hints` | `userAgentData`, `getHighEntropyValues` |
| `media_devices` | `enumerateDevices` |
| `dpr` | `devicePixelRatio` |
| `timezone` | `getTimezoneOffset`, `Intl...resolvedOptions()` |
| `canvas` | `toDataURL`, `getImageData` |
| `fonts` | `measureText` |
| `audio` | `OfflineAudioContext`, `createOscillator`, `createDynamicsCompressor` |
| `webgl` | the strings `webgl`, `experimental-webgl`, `webgl2`, `WEBGL_debug_renderer_info`, `UNMASKED_RENDERER_WEBGL`, or `getSupportedExtensions` |
| `battery` | `getBattery` |
| `screen` | `screen.width/height/colorDepth/pixelDepth/availWidth/availHeight` |
| `key_listener` | listener for `keydown`, `keyup`, `keypress` |
| `mouse_listener` | listener for `mousemove`, `mousedown` |
| `touch_listener` | listener for `touchstart`, `touchmove` |
| `motion_listener` | listener for `devicemotion`, `deviceorientation` |

Most of these have ordinary uses. On Chase, `language` in one version is the site's own
country-banner code, `key_listener` is a form-validation handler, and `timezone` is often date
formatting. The tool cannot tell these apart from collection.

**Direct vs scoped.** `categories_direct` counts reads through the literal `navigator` / `screen`
objects. `categories_scoped` also counts reads through variables that were assigned from them
(`var n = navigator; n.plugins`), resolved per function scope. The difference is what the report
labels `+alias-only`.

### Tiers

Tier describes how close together a version's signal reads sit in the source. Thresholds are
constants at the top of `fp_flow_analyzer.py` and are **uncalibrated**.

| Tier | Meaning |
|---|---|
| `none` | no signal reads |
| `isolated` | fewer than 4 categories fit within a 25,000-byte stretch of code (reads are scattered) |
| `cluster` | 4 or 5 categories within 25,000 bytes |
| `bundle` | 6 or more categories within 25,000 bytes |
| `identifier_forming` | a bundle with a MurmurHash-family constant within 10,000 bytes (the shape of hashing code) |

`span_k6` is the smallest stretch of code, in bytes, containing 6 categories. It is blank when the
version has fewer than 6 categories in total. The tier can change when code is merely re-arranged
(a `tier_changed` event tagged "layout-only" means the category set did not change).

### Other measures

- **similarity** (0 to 1): how alike a version is to the previous one, computed over property
  names, string literals and numbers, which minifiers do not rename. 0.99 is a small edit; 0.38 is a
  major rewrite.
- **cosmetic_only**: the token stream is identical to the previous version (only whitespace or
  comments changed).
- **opacity**: the share of property lookups whose name is computed at run time. A jump of 0.10 or
  more between versions is reported as an `obfuscation_shift`; it warns that detection quality may
  have changed.

---

## 3. From an analysis row to the actual code

Saved files are named by capture and URL, not by content:

- **`external/<capture_id>_<urlhash>.js`**. `capture_id` maps to a snapshot timestamp in
  `captures.jsonl`. `urlhash` is the first 20 hex characters of `sha256(script_url)`. It is **not a
  content hash**: the same URL can hold different code in different snapshots, and different URLs
  can hold identical code.
- **`inline/<capture_id>_<slot>_<hash>.js`**: `slot` is the block's position in the page.
- **`html/<capture_id>.html`**.

The analysis files identify versions by **content hash**: `versions.csv` has `sha256` and
`events.csv` has `prev_sha` and `new_sha`, each the first 12 hex characters of the SHA-256 of the
raw file bytes. To find the file, run this from `wayback_output/<site>/`:

```
sha256sum external/*.js inline/*.js | grep ^<12-character-prefix>
```

More than one file can match: the same bytes captured in several snapshots (for example December
and January) are separate files with the same content hash. They are the same version.

To learn a snapshot's date from a file name, look up its `capture_id` (the part before the first
underscore) in `captures.jsonl`. To learn a script's URL and page position, hash each
`script_url` in `external_scripts.csv` with SHA-256 and match the first 20 characters.

### Worked example (Chase, verified)

The row in `events.csv`:

```
category_added | timezone | from 20190115211730 | to 20191216000513 | similarity 0.3812
prev_sha 9b964bdf5145 | new_sha ae56b12e1902 | key .../apps/chase/clientlibs/foundation/scripts/Reporting.js
```

1. Meaning: between the Jan 2019 snapshot (last seen with the old version) and the Dec 2019
   snapshot (first seen with the new one), this script gained a `timezone` read. The change happened
   somewhere in that interval, not on either date.
2. `grep ^ae56b12e1902` finds `external/01362ab311ae1b8a6de2_c5bff98a714f4735b78d.js`.
   `grep ^9b964bdf5145` finds two files, the identical old version captured in Dec 2018 and Jan 2019.
3. `versions.csv` shows the new version as version 4 of this lineage: seen in one snapshot,
   74 KB, tier `isolated`, categories `plugins;screen;timezone`. Similarity 0.38 to the previous
   version says the file was substantially rewritten; it roughly doubles in size.
4. Format both files with any JavaScript formatter (minified code is one line) and `diff` them to
   see what was added.

### Details the analysis files do not save

The tightest window's location, the hash constants found, sink counts (cookie writes, XHR,
`sendBeacon`), and every vendor mention beyond the strongest one are computed but not written
out. To see them for one file:

```python
import fp_flow_analyzer as F
a = F.analyze_file("wayback_output/chase.com/external/<file>.js", "js", F.VENDORS)
a["tightness"]             # tier, span_bytes_by_k, tightest_window (start_offset = byte offset, categories)
a["hash_constants"], a["sinks"], a["category_counts_scoped"], a["vendors"]
```

To read the code at a byte offset: `head -c $((OFFSET+300)) file.js | tail -c 600`.

---

## 4. The analysis files in detail

### `report.md`
1. **Header**: file and snapshot counts, and "files with parse suspicion": files the parser hit
   syntax errors in. Signal reads there may be undercounted. The count is not itemized.
2. **Coverage**: one row per snapshot.
   - `listed`: external scripts the page referenced. `fetched`: those actually saved.
   - `unfetched` splits into `due to cap` (your crawler stops at 10 scripts, so later scripts in
     page order are skipped) and `miss/error` (everything else).
   - `vendor URLs unfetched`: unfetched scripts whose URL matches a known vendor pattern.
   - `new-lineage frac`: share of this snapshot's external scripts never seen before. A spike
     (Chase Dec 2025: 1.0) means a site rebuild.
   - The cap is only estimated when at least 3 snapshots agree ("none detected" otherwise), so a
     single snapshot with exactly 10 fetched of more than 10 listed may still be a cap effect.
3. **Vendor evidence by snapshot**: rows are vendors from the built-in table, columns snapshots
   (`2001` = Jan 2020). Each cell is the strongest kind of mention found:

   | Letter | Type | Meaning |
   |---|---|---|
   | S | sdk_code | the vendor's own code is in a fetched file (a vendor banner, or the vendor's marker strings, usually 2 or more) |
   | C | code_reference | name appears as an identifier in code |
   | L | loader_reference | a URL that loads or contacts the vendor |
   | F | config_or_flag | name appears as a configuration key or feature flag |
   | N | network_hint | an HTML `<link>`, `<meta>`, `<a>` or `<img>` reference (for example a preconnect hint or a CSP meta tag) |
   | T | text_mention | name inside prose or another string |
   | x | noise | token-boundary failure, for example "Comforter" matching "forter" |
   | U | (added) | a vendor script was listed but not fetched |

   `.` means nothing found, not that the vendor is absent. Only S proves vendor code was present;
   F, L and N show integration or intent to load, not collection.
4. **Script lineages with signal evidence**: one table per script that has at least one category.
   Columns: `ver`, `span` (first..last snapshot), `snaps`, `KB`, `tier`, `k6 span B`, `opacity`,
   `categories`, `sim`, `cosmetic`. A star in the figures marks vendor SDK code.
5. **Change events**: the same rows as `events.csv`.

### `events.csv`: one row per change

| Column | Meaning |
|---|---|
| `event` | see below |
| `detail` | the category, or a description of the change |
| `lineage`, `key` | the script (lineage id and normalized URL) |
| `from_snapshot`, `to_snapshot` | last snapshot with the old version, first with the new. The change happened in this window. Blank `from_snapshot` means the script first appeared here |
| `gap_snapshots` | snapshots between them where the script was not fetched. **Counts snapshots, not time**: with no 2024 capture, 2023-12 to 2025-01 shows 0 but spans 13 months |
| `gap_listed_but_unfetched` | of those, how many listed the script's URL but did not fetch it, so the true change date is more uncertain |
| `similarity`, `cosmetic_only` | as in section 2 |
| `prev_sha`, `new_sha` | content-hash prefixes of the old and new versions (section 3) |

Event types:
- `category_added`: the new version reads a category the old one did not.
- `category_removed`: the old version read it and the new version's source no longer mentions the
  API at all.
- `category_removed_uncertain`: the read is gone from the parsed code but the API name is still in
  the source, so it may be hidden by obfuscation rather than removed.
- `lineage_first_seen_with_signals`: a new script that already contains those categories. This is a
  new script, not a change to an existing one, and often follows a site rebuild.
- `tier_changed`, `vendor_evidence_changed`, `obfuscation_shift`: as their names say.

### `versions.csv`: one row per script version

`lineage`, `key`, `kind` (`external` or `inline`), `version` (1, 2, ... within the lineage), `first`
and `last` (snapshot timestamps), `n_snapshots`, `bytes`, `sha256` (12-character content-hash
prefix), `norm_hash` (hash of the token stream, ignoring whitespace and comments),
`similarity_to_prev`, `cosmetic_only`, `tier`, `span_k6`, `opacity`, `categories_direct`,
`categories_scoped` (semicolon-separated), `vendors` (`Vendor=type;...`).

### `snapshot_signals.csv`

One row per snapshot, one column per category that appears anywhere. Each cell is the number of
scripts (external and inline) in that snapshot showing that category. It is the site-level time
series to line up against browser release dates. Snapshots with unfetched scripts are undercounts.

### `analysis.json`

Top-level keys: `site`, `snapshots`, `fetch_cap_estimate`, `n_files`, `coverage` (the Coverage
table), `lineages` (each with its versions), `events`, `vendor_matrix` (`vendor -> snapshot -> strongest mention type`, for example `sdk_code`),
`unfetched_vendor_candidates` (`snapshot -> [{vendor, url, position, reason}]`),
`parse_suspect_files`, `runtime_seconds`.

---

## 5. How to read the results

1. **Start with Coverage.** Everything else is built only from fetched scripts. Hatched columns in
   the figures mark snapshots where scripts were listed but not fetched: a signal missing there is
   unknown, not absent.
2. **Use event windows, not single dates.** Each event is bounded by `from_snapshot` and
   `to_snapshot`. When lining events up against browser releases, an event belongs to a release only
   if the release falls inside that window, and several releases usually do.
3. **Separate site changes from browser-driven ones.** A high `new-lineage frac`, a low `similarity`,
   or a `lineage_first_seen_with_signals` event usually means the site rebuilt or upgraded a
   library. Check the `key`: a version change in a vendor's file may be a vendor release, not a
   site decision (Chase's `index.min.js` carries the Adobe Target library, and its Client Hints
   read arrived with a library version).
4. **Treat single-category hits as weak.** Ordinary UI and analytics code reads screen size,
   language, and timezone. The tiers exist to find code where many reads sit together.
5. **Treat `bundle` and `identifier_forming` as prompts to read the code**, not as verdicts.
6. **Treat `category_removed_uncertain` and `obfuscation_shift` as unresolved**, not as removals.
7. **Vendor letters are about presence.** `S` means the vendor's code was in the file. Nothing here
   says what the vendor's server did with the data.

## 6. Known limitations

- No data-flow analysis: reads are found, but not followed to a network request or cookie.
- Tier thresholds are uncalibrated and layout-sensitive.
- Your crawler appears to fetch at most 10 external scripts per snapshot, in page order (seen on Walmart
  and Coinbase; Chase only reaches it in Dec 2025). Scripts later in the
  page (for example a vendor sensor pushed down by new script tags) can be missed for reasons
  unrelated to the site's behavior.
- Renamed files split into separate lineages (Chase: `chase-ux.min.js` ends in Jan 2019 and
  `home.min.js` starts in Dec 2019 with the same categories). Inline-script lineages use looser
  matching and are less reliable.
- Obfuscated sensors can hide reads; `opacity` and the "uncertain" removals are the warnings.
- The vendor list is a starting set and is extendable. Add vendors with `--vendors extra.json`
  (same shape as the `VENDORS` table in `fp_flow_analyzer.py`: `kind`, `names`, `markers`,
  `min_markers`, `urls`, optional `banner`).
- Parse-suspect files are counted, not listed.

## 7. Regenerating the output

```
pip install tree-sitter tree-sitter-javascript matplotlib

# analysis for one site -> wayback_output/<site>/analysis/
python fp_flow_analyzer.py wayback_output/chase.com

# charts for one or many sites (comparison chart when two or more)
python fp_visualize.py wayback_output/chase.com/analysis --out wayback_output/chase.com/analysis/figures
python fp_visualize.py wayback_output/*/analysis --out figures

# optional: draw browser events (CSV with columns date,label; date = YYYY-MM-DD) on the time charts
python fp_visualize.py wayback_output/*/analysis --out figures --chrome-events chrome_events.csv

# after changing the detection logic
python test_fp_flow_analyzer.py
```

Figures: `<site>_1_signals_heatmap`, `_2_lineage_timeline`, `_3_events`, `_4_coverage`, `_5_vendors`,
`_6_bundle_space`, and `compare_sites` (all `.png`). On every time chart, hatching marks snapshots
with unfetched scripts, dotted lines between bars are the uncertainty window between versions, and
event bars span the window in which the change occurred.