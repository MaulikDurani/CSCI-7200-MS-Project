# paypal.com: fingerprint-evidence report

209 files, 16 snapshots (2015-10 to 2025-11), 0 files with parse suspicion, 12s.

Structural evidence only (no data-flow analysis); tiers are heuristic and uncalibrated.

## Coverage

Estimated fetch cap: none detected

| snapshot | listed | fetched | inline | unfetched | due to cap | miss/error | vendor URLs unfetched | new-lineage frac |
|---|---|---|---|---|---|---|---|---|
| 2015-10 | 5 | 5 | 9 | 0 | 0 | 0 | 0 |  |
| 2016-12 | 5 | 5 | 10 | 0 | 0 | 0 | 0 | 0.4 |
| 2017-01 | 4 | 4 | 9 | 0 | 0 | 0 | 0 | 0.0 |
| 2017-05 | 4 | 4 | 8 | 0 | 0 | 0 | 0 | 0.25 |
| 2019-10 | 3 | 3 | 10 | 0 | 0 | 0 | 0 | 0.33 |
| 2019-10 | 3 | 3 | 10 | 0 | 0 | 0 | 0 | 0.0 |
| 2020-02 | 5 | 4 | 9 | 1 | 0 | 1 | 0 | 1.0 |
| 2020-12 | 5 | 5 | 11 | 0 | 0 | 0 | 0 | 0.2 |
| 2021-01 | 5 | 5 | 11 | 0 | 0 | 0 | 0 | 0.0 |
| 2021-12 | 4 | 4 | 1 | 0 | 0 | 0 | 0 | 0.75 |
| 2022-01 | 6 | 5 | 8 | 1 | 0 | 1 | 0 | 0.4 |
| 2022-12 | 4 | 3 | 1 | 1 | 0 | 1 | 0 | 0.0 |
| 2023-12 | 8 | 7 | 6 | 1 | 0 | 1 | 0 | 0.57 |
| 2024-01 | 8 | 7 | 6 | 1 | 0 | 1 | 0 | 0.0 |
| 2024-10 | 5 | 4 | 14 | 1 | 0 | 1 | 0 | 0.5 |
| 2025-11 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1.0 |

new-lineage frac = share of this snapshot's external scripts with no earlier lineage; a spike suggests a site rebuild.

## Vendor evidence by snapshot

S=SDK code, C=code reference, L=loader reference, F=config/flag, N=network hint, T=text mention, x=noise only, U=vendor URL listed but unfetched

| vendor | 1510 | 1612 | 1701 | 1705 | 1910 | 1910 | 2002 | 2012 | 2101 | 2112 | 2201 | 2212 | 2312 | 2401 | 2410 | 2511 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Adobe Target | T | T | . | . | . | . | . | . | . | . | . | . | . | . | . | . |

### Example evidence per vendor (strongest type, first snapshot seen)

- **Adobe Target** best evidence `text_mention` in 2015-10 (03f299219135080d11e7_b18ccfc): `=""  /* Visitor Migration */ s.trackingServer="paypal.d1.sc.omtrdc.net" s.visitorMigrationKey="51437A79" s.vis` [string]

## Script lineages with signal evidence

Versions are grouped by identical bytes. `sim` is rename-invariant similarity to the previous version; `cosmetic` means the token stream is unchanged.

### www.paypalobjects.com/tagmgmt/bs.js  (lineage 0, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2015-10..2015-10 | 1 | 62 | isolated | - | 0.16 | timezone |  |  |
| 2 | 2016-12..2017-01 | 2 | 64 | isolated | - | 0.16 | timezone | 0.9763 | no |
| 3 | 2017-05..2017-05 | 1 | 63 | isolated | - | 0.15 | timezone | 0.9066 | no |
| 4 | 2019-10..2019-10 | 2 | 69 | isolated | - | 0.15 | timezone | 0.9041 | no |

### www.paypalobjects.com/eboxapps/js/bc/{h}.js  (lineage 2, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2015-10..2015-10 | 1 | 8 | isolated | - | 0.03 | mouse_listener |  |  |

### www.paypalobjects.com/eboxapps/js/c1/{h}.js  (lineage 3, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2015-10..2015-10 | 1 | 518 | isolated | - | 0.05 | key_listener,mouse_listener,screen |  |  |
| 2 | 2016-12..2016-12 | 1 | 517 | isolated | - | 0.05 | key_listener,mouse_listener,screen,touch_listener | 0.8647 | no |
| 3 | 2017-01..2017-05 | 2 | 521 | isolated | - | 0.05 | key_listener,mouse_listener,screen,touch_listener | 0.9997 | no |

### www.paypalobjects.com/pa/js/pa.js  (lineage 4, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2015-10..2015-10 | 1 | 67 | cluster | - | 0.11 | cookie_enabled,mimetypes,plugins,screen,timezone |  |  |
| 2 | 2021-12..2021-12 | 1 | 60 | bundle | 2568 | 0.10 | connection,cookie_enabled,dpr,language,mimetypes,plugins,screen,timezone (+language) | 0.1555 | no |
| 3 | 2022-12..2022-12 | 1 | 56 | cluster | 36550 | 0.10 | connection,cookie_enabled,dpr,language,screen,timezone (+language) | 0.8801 | no |

### www.paypalobjects.com/pa/js/min/pa.js  (lineage 14, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2016-12..2016-12 | 1 | 29 | cluster | - | 0.08 | cookie_enabled,mimetypes,plugins,screen,timezone |  |  |
| 2 | 2017-01..2017-01 | 1 | 28 | cluster | - | 0.07 | cookie_enabled,mimetypes,plugins,screen,timezone | 0.6922 | no |
| 3 | 2017-05..2017-05 | 1 | 34 | cluster | - | 0.06 | cookie_enabled,mimetypes,plugins,screen,timezone | 0.778 | no |
| 4 | 2019-10..2019-10 | 2 | 42 | bundle | 23026 | 0.08 | connection,cookie_enabled,dpr,mimetypes,plugins,screen,timezone | 0.3351 | no |
| 5 | 2020-12..2020-12 | 1 | 50 | bundle | 2369 | 0.09 | connection,cookie_enabled,dpr,language,mimetypes,plugins,screen,timezone (+language) | 0.6187 | no |
| 6 | 2021-01..2021-01 | 1 | 50 | bundle | 2369 | 0.09 | connection,cookie_enabled,dpr,language,mimetypes,plugins,screen,timezone (+language) | 0.9908 | no |
| 7 | 2022-01..2022-01 | 1 | 59 | bundle | 2568 | 0.10 | connection,cookie_enabled,dpr,language,mimetypes,plugins,screen,timezone (+language) | 0.8051 | no |
| 8 | 2023-12..2023-12 | 1 | 70 | cluster | 36659 | 0.09 | connection,cookie_enabled,dpr,language,screen,timezone (+language) | 0.7222 | no |
| 9 | 2024-01..2024-01 | 1 | 70 | cluster | 37072 | 0.09 | connection,cookie_enabled,dpr,language,screen,timezone (+language) | 0.9832 | no |

### www.paypalobjects.com/eboxapps/js/c8/{h}.js  (lineage 15, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2016-12..2016-12 | 1 | 169 | isolated | - | 0.09 | touch_listener |  |  |
| 2 | 2017-01..2017-01 | 1 | 177 | isolated | - | 0.09 | touch_listener | 0.9838 | no |

### inline#003  (lineage 20, inline)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2017-05..2017-05 | 1 | 0 | isolated | - | 0.00 | mouse_listener |  |  |

### www.paypalobjects.com/eboxapps/js/12/{h}.js  (lineage 30, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2020-02..2020-02 | 1 | 120 | isolated | - | 0.09 | key_listener,mouse_listener,screen |  |  |

### www.paypalobjects.com/web/res/8a3/{h}/js/authchallenge.js  (lineage 41, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2021-12..2021-12 | 1 | 25 | bundle | 1107 | 0.01 | cpu,dpr,language,memory,platform,plugins,screen,webdriver |  |  |
| 2 | 2022-12..2022-12 | 1 | 26 | bundle | 1107 | 0.01 | cpu,dpr,language,memory,platform,plugins,screen,webdriver | 0.916 | no |

### www.paypalobjects.com/web/res/8a3/{h}/js/lib/require.js  (lineage 43, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2021-12..2021-12 | 1 | 15 | isolated | - | 0.09 | platform |  |  |

### www.paypalobjects.com/webcaptcha/ngrlCaptcha.min.js  (lineage 46, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2022-01..2022-01 | 1 | 21 | isolated | - | 0.05 | key_listener |  |  |
| 2 | 2023-12..2023-12 | 1 | 23 | isolated | - | 0.05 | key_listener | 0.9295 | no |
| 3 | 2024-01..2024-01 | 1 | 23 | isolated | - | 0.05 | key_listener | 0.9992 | no |
| 4 | 2024-10..2024-10 | 1 | 23 | isolated | - | 0.05 | key_listener | 0.9992 | no |

### www.paypalobjects.com/globalnav/js/main-{h}.js  (lineage 49, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2023-12..2023-12 | 1 | 66 | isolated | - | 0.07 | key_listener,timezone,touch_listener |  |  |
| 2 | 2024-01..2024-01 | 1 | 66 | isolated | - | 0.07 | key_listener,timezone,touch_listener | 0.9983 | no |
| 3 | 2024-10..2024-10 | 1 | 65 | isolated | - | 0.08 | key_listener,timezone,touch_listener | 0.6395 | no |

### www.paypalobjects.com/ppcmsnodeweb/index.{h}.js  (lineage 51, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2023-12..2023-12 | 1 | 1518 | cluster | 226981 | 0.07 | fonts,key_listener,mouse_listener,timezone,touch,touch_listener |  |  |
| 2 | 2024-01..2024-01 | 1 | 1599 | cluster | 227448 | 0.07 | fonts,key_listener,mouse_listener,timezone,touch,touch_listener | 0.9412 | no |

### inline#005  (lineage 57, inline)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2023-12..2023-12 | 1 | 15 | isolated | - | 0.05 | cookie_enabled |  |  |
| 2 | 2024-01..2024-01 | 1 | 15 | isolated | - | 0.05 | cookie_enabled | 0.9775 | no |

### www.paypalobjects.com/ppcmsnodeweb/core/core-{h}.js  (lineage 59, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2024-10..2024-10 | 1 | 1572 | cluster | 217490 | 0.08 | fonts,key_listener,mouse_listener,timezone,touch,touch_listener |  |  |

## Change events (version transitions)

Each event is bounded by the last snapshot of the old version and the first of the new one; `gap` counts snapshots between them and how many of those had the script listed but unfetched (so the true change date is uncertain).

| event | detail | from | to | gap | listed-unfetched | sim | cosmetic | lineage |
|---|---|---|---|---|---|---|---|---|
| lineage_first_seen_with_signals | cookie_enabled,mimetypes,plugins,screen,timezone |  | 2015-10 |  |  |  |  | www.paypalobjects.com/pa/js/pa.js |
| lineage_first_seen_with_signals | key_listener,mouse_listener,screen |  | 2015-10 |  |  |  |  | www.paypalobjects.com/eboxapps/js/c1/{h}.js |
| lineage_first_seen_with_signals | mouse_listener |  | 2015-10 |  |  |  |  | www.paypalobjects.com/eboxapps/js/bc/{h}.js |
| lineage_first_seen_with_signals | timezone |  | 2015-10 |  |  |  |  | www.paypalobjects.com/tagmgmt/bs.js |
| category_added | touch_listener | 2015-10 | 2016-12 | 0 | 0 | 0.8647 | False | www.paypalobjects.com/eboxapps/js/c1/{h}.js |
| lineage_first_seen_with_signals | cookie_enabled,mimetypes,plugins,screen,timezone |  | 2016-12 |  |  |  |  | www.paypalobjects.com/pa/js/min/pa.js |
| lineage_first_seen_with_signals | touch_listener |  | 2016-12 |  |  |  |  | www.paypalobjects.com/eboxapps/js/c8/{h}.js |
| lineage_first_seen_with_signals | mouse_listener |  | 2017-05 |  |  |  |  | inline#003 |
| category_added | connection | 2017-05 | 2019-10 | 0 | 0 | 0.3351 | False | www.paypalobjects.com/pa/js/min/pa.js |
| category_added | dpr | 2017-05 | 2019-10 | 0 | 0 | 0.3351 | False | www.paypalobjects.com/pa/js/min/pa.js |
| tier_changed | cluster->bundle | 2017-05 | 2019-10 | 0 | 0 | 0.3351 | False | www.paypalobjects.com/pa/js/min/pa.js |
| lineage_first_seen_with_signals | key_listener,mouse_listener,screen |  | 2020-02 |  |  |  |  | www.paypalobjects.com/eboxapps/js/12/{h}.js |
| category_added | language | 2019-10 | 2020-12 | 1 | 1 | 0.6187 | False | www.paypalobjects.com/pa/js/min/pa.js |
| category_added | connection | 2015-10 | 2021-12 | 8 | 0 | 0.1555 | False | www.paypalobjects.com/pa/js/pa.js |
| category_added | dpr | 2015-10 | 2021-12 | 8 | 0 | 0.1555 | False | www.paypalobjects.com/pa/js/pa.js |
| category_added | language | 2015-10 | 2021-12 | 8 | 0 | 0.1555 | False | www.paypalobjects.com/pa/js/pa.js |
| lineage_first_seen_with_signals | cpu,dpr,language,memory,platform,plugins,screen,webdriver |  | 2021-12 |  |  |  |  | www.paypalobjects.com/web/res/8a3/{h}/js/authchallenge.js |
| lineage_first_seen_with_signals | platform |  | 2021-12 |  |  |  |  | www.paypalobjects.com/web/res/8a3/{h}/js/lib/require.js |
| tier_changed | cluster->bundle | 2015-10 | 2021-12 | 8 | 0 | 0.1555 | False | www.paypalobjects.com/pa/js/pa.js |
| lineage_first_seen_with_signals | key_listener |  | 2022-01 |  |  |  |  | www.paypalobjects.com/webcaptcha/ngrlCaptcha.min.js |
| category_removed | mimetypes | 2021-12 | 2022-12 | 1 | 0 | 0.8801 | False | www.paypalobjects.com/pa/js/pa.js |
| category_removed | plugins | 2021-12 | 2022-12 | 1 | 0 | 0.8801 | False | www.paypalobjects.com/pa/js/pa.js |
| tier_changed | bundle->cluster | 2021-12 | 2022-12 | 1 | 0 | 0.8801 | False | www.paypalobjects.com/pa/js/pa.js |
| category_removed | mimetypes | 2022-01 | 2023-12 | 1 | 0 | 0.7222 | False | www.paypalobjects.com/pa/js/min/pa.js |
| category_removed | plugins | 2022-01 | 2023-12 | 1 | 0 | 0.7222 | False | www.paypalobjects.com/pa/js/min/pa.js |
| lineage_first_seen_with_signals | cookie_enabled |  | 2023-12 |  |  |  |  | inline#005 |
| lineage_first_seen_with_signals | fonts,key_listener,mouse_listener,timezone,touch,touch_listener |  | 2023-12 |  |  |  |  | www.paypalobjects.com/ppcmsnodeweb/index.{h}.js |
| lineage_first_seen_with_signals | key_listener,timezone,touch_listener |  | 2023-12 |  |  |  |  | www.paypalobjects.com/globalnav/js/main-{h}.js |
| tier_changed | bundle->cluster | 2022-01 | 2023-12 | 1 | 0 | 0.7222 | False | www.paypalobjects.com/pa/js/min/pa.js |
| lineage_first_seen_with_signals | fonts,key_listener,mouse_listener,timezone,touch,touch_listener |  | 2024-10 |  |  |  |  | www.paypalobjects.com/ppcmsnodeweb/core/core-{h}.js |
