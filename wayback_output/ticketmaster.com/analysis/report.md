# ticketmaster.com: fingerprint-evidence report

676 files, 18 snapshots (2016-01 to 2025-12), 1 files with parse suspicion, 44s.

Structural evidence only (no data-flow analysis); tiers are heuristic and uncalibrated.

## Coverage

Estimated fetch cap: 10

| snapshot | listed | fetched | inline | unfetched | due to cap | miss/error | vendor URLs unfetched | new-lineage frac |
|---|---|---|---|---|---|---|---|---|
| 2016-01 | 40 | 10 | 81 | 30 | 28 | 2 | 0 |  |
| 2016-12 | 41 | 10 | 81 | 31 | 31 | 0 | 0 | 0.3 |
| 2017-01 | 41 | 10 | 81 | 31 | 31 | 0 | 0 | 0.0 |
| 2017-12 | 41 | 10 | 80 | 31 | 31 | 0 | 0 | 0.0 |
| 2018-01 | 42 | 10 | 83 | 32 | 32 | 0 | 0 | 0.0 |
| 2018-12 | 7 | 7 | 9 | 0 | 0 | 0 | 0 | 1.0 |
| 2019-01 | 7 | 7 | 9 | 0 | 0 | 0 | 0 | 0.0 |
| 2019-12 | 9 | 9 | 9 | 0 | 0 | 0 | 0 | 0.67 |
| 2020-01 | 10 | 7 | 9 | 3 | 0 | 3 | 0 | 0.0 |
| 2021-01 | 8 | 5 | 8 | 3 | 0 | 3 | 0 | 0.4 |
| 2021-12 | 10 | 6 | 8 | 4 | 0 | 4 | 0 | 0.17 |
| 2022-01 | 10 | 5 | 8 | 5 | 0 | 5 | 0 | 0.0 |
| 2022-12 | 33 | 10 | 8 | 23 | 10 | 13 | 0 | 0.7 |
| 2023-01 | 33 | 10 | 8 | 23 | 21 | 2 | 0 | 0.3 |
| 2023-12 | 38 | 10 | 5 | 28 | 28 | 0 | 0 | 0.8 |
| 2024-12 | 36 | 10 | 5 | 26 | 24 | 2 | 0 | 0.6 |
| 2025-01 | 37 | 10 | 5 | 27 | 27 | 0 | 0 | 0.2 |
| 2025-12 | 39 | 10 | 5 | 29 | 27 | 2 | 0 | 0.7 |

new-lineage frac = share of this snapshot's external scripts with no earlier lineage; a spike suggests a site rebuild.

## Vendor evidence by snapshot

S=SDK code, C=code reference, L=loader reference, F=config/flag, N=network hint, T=text mention, x=noise only, U=vendor URL listed but unfetched

| vendor | 1601 | 1612 | 1701 | 1712 | 1801 | 1812 | 1901 | 1912 | 2001 | 2101 | 2112 | 2201 | 2212 | 2301 | 2312 | 2412 | 2501 | 2512 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Akamai Bot Manager | L | L | L | L | L | L | L | . | . | . | . | . | . | . | . | . | . | . |
| PerimeterX/HUMAN | . | . | . | . | . | F | F | . | . | . | . | . | . | . | . | . | . | . |

### Example evidence per vendor (strongest type, first snapshot seen)

- **Akamai Bot Manager** best evidence `loader_reference` in 2016-01 (fcd2ed10868e9ad63e7f_029_5d6): `                "https:":"http:")+"//ds-aksb-a.akamaihd.net/aksb.min.js");` [url_literal]
- **PerimeterX/HUMAN** best evidence `config_or_flag` in 2018-12 (3f49e07e23e612838906_24e32ed): `PL":true,"enableMonetate":true,"enableNudetect":true,"enablePerimeterx":true,"enableTimer":true,"hideVoice2FA"` [key="enablePerimeterx" value=true]

## Script lineages with signal evidence

Versions are grouped by identical bytes. `sim` is rename-invariant similarity to the previous version; `cosmetic` means the token stream is unchanged.

### inline#027  (lineage 37, inline)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2016-01..2018-01 | 5 | 0 | isolated | - | 0.06 | cookie_enabled (+cookie_enabled) |  |  |

### inline#071  (lineage 81, inline)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2016-01..2018-01 | 5 | 8 | isolated | - | 0.01 | key_listener |  |  |

### se.monetate.net/js/2/a-{h}/p/ticketmaster.com/entry.js  (lineage 91, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2016-12..2016-12 | 1 | 11 | isolated | - | 0.14 | dnt (+dnt) |  |  |
| 2 | 2017-01..2017-01 | 1 | 11 | isolated | - | 0.14 | dnt (+dnt) | 0.9765 | no |
| 3 | 2017-12..2017-12 | 1 | 14 | isolated | - | 0.14 | dnt (+dnt) | 0.6905 | no |
| 4 | 2018-01..2018-01 | 1 | 14 | isolated | - | 0.14 | dnt (+dnt) | 0.9723 | no |

### www.googletagmanager.com/gtm.js  (lineage 110, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2018-12..2018-12 | 1 | 119 | isolated | - | 0.15 | language,timezone |  |  |
| 2 | 2019-01..2019-01 | 1 | 120 | isolated | - | 0.15 | language,timezone | 0.9965 | no |
| 3 | 2019-12..2019-12 | 1 | 127 | isolated | - | 0.19 | language,timezone | 0.5894 | no |
| 4 | 2020-01..2020-01 | 1 | 126 | isolated | - | 0.19 | language,timezone | 0.9056 | no |
| 5 | 2021-01..2021-01 | 1 | 162 | isolated | - | 0.17 | language,timezone | 0.7831 | no |
| 6 | 2021-12..2021-12 | 1 | 204 | isolated | - | 0.17 | client_hints,language,timezone (+language) | 0.7623 | no |
| 7 | 2022-01..2022-01 | 1 | 209 | isolated | - | 0.16 | client_hints,language,timezone (+language) | 0.9173 | no |
| 8 | 2022-12..2022-12 | 1 | 263 | isolated | - | 0.17 | client_hints,language,screen,timezone (+language,screen) | 0.5922 | no |
| 9 | 2023-01..2023-01 | 1 | 263 | isolated | - | 0.17 | client_hints,language,screen,timezone (+language,screen) | 0.9175 | no |

### www.ticketmaster.com/_next/5c1ae56d-c86f-46a1-9bf2-2be3124e1dd7/page/home.js  (lineage 112, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2018-12..2018-12 | 1 | 942 | isolated | - | 0.04 | dpr,mouse_listener,touch_listener |  |  |
| 2 | 2019-01..2019-01 | 1 | 942 | isolated | - | 0.04 | dpr,mouse_listener,touch_listener | 0.9885 | no |

### se.monetate.net/js/2/a-{h}/p/ticketmaster.com/custom.js  (lineage 113, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2018-12..2018-12 | 1 | 134 | isolated | 117651 | 0.12 | dnt,language,mimetypes,plugins,screen,timezone (+dnt,language) |  |  |
| 2 | 2019-01..2019-01 | 1 | 133 | isolated | 117651 | 0.12 | dnt,language,mimetypes,plugins,screen,timezone (+dnt,language) | 0.9925 | no |
| 3 | 2019-12..2020-01 | 2 | 131 | isolated | 87719 | 0.13 | dnt,language,mimetypes,plugins,screen,timezone (+dnt,language) | 0.8974 | no |
| 4 | 2021-01..2021-01 | 1 | 138 | isolated | 95067 | 0.13 | dnt,language,mimetypes,plugins,screen,timezone (+dnt,language) | 0.8009 | no |
| 5 | 2021-12..2022-01 | 2 | 139 | isolated | 95067 | 0.13 | dnt,language,mimetypes,plugins,screen,timezone (+dnt,language) | 0.989 | no |
| 6 | 2022-12..2022-12 | 1 | 140 | isolated | 95067 | 0.13 | dnt,language,mimetypes,plugins,screen,timezone (+dnt,language) | 0.995 | no |
| 7 | 2023-12..2023-12 | 1 | 142 | isolated | 95067 | 0.13 | dnt,language,mimetypes,plugins,screen,timezone (+dnt,language) | 0.9973 | no |
| 8 | 2024-12..2024-12 | 1 | 143 | isolated | 95067 | 0.13 | dnt,language,mimetypes,plugins,screen,timezone (+dnt,language) | 0.9643 | no |
| 9 | 2025-01..2025-01 | 1 | 144 | isolated | 95067 | 0.13 | dnt,language,mimetypes,plugins,screen,timezone (+dnt,language) | 0.9928 | no |
| 10 | 2025-12..2025-12 | 1 | 136 | isolated | 95067 | 0.13 | dnt,language,mimetypes,plugins,screen,timezone (+dnt,language) | 0.9617 | no |

### www.ticketmaster.com/_next/5c1ae56d-c86f-46a1-9bf2-2be3124e1dd7/main.js  (lineage 115, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2018-12..2018-12 | 1 | 965 | isolated | 227356 | 0.06 | connection,dpr,key_listener,mouse_listener,timezone,touch_listener |  |  |
| 2 | 2019-01..2019-01 | 1 | 974 | isolated | 224996 | 0.06 | connection,dpr,key_listener,mouse_listener,timezone,touch_listener | 0.9703 | no |

### www.ticketmaster.com/_next/5c1ae56d-c86f-46a1-9bf2-2be3124e1dd7/page/_error.js  (lineage 116, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2018-12..2018-12 | 1 | 640 | isolated | - | 0.04 | mouse_listener,touch_listener |  |  |
| 2 | 2019-01..2019-01 | 1 | 640 | isolated | - | 0.04 | mouse_listener,touch_listener | 0.986 | no |

### www.ticketmaster.com/_next/static/jb2pPGkwh938pupNHEIFH/pages/home.js  (lineage 122, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2019-12..2019-12 | 1 | 557 | isolated | - | 0.03 | key_listener,timezone,touch_listener |  |  |

### www.ticketmaster.com/_next/static/jb2pPGkwh938pupNHEIFH/pages/_app.js  (lineage 123, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2019-12..2019-12 | 1 | 533 | isolated | - | 0.04 | key_listener,timezone,touch_listener |  |  |
| 2 | 2020-01..2020-01 | 1 | 535 | isolated | - | 0.04 | key_listener,timezone,touch_listener | 0.9844 | no |

### www.ticketmaster.com/_next/static/chunks/commons.{h}.js  (lineage 125, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2019-12..2019-12 | 1 | 1358 | cluster | 265590 | 0.05 | connection,dpr,key_listener,mouse_listener,timezone,touch_listener |  |  |
| 2 | 2020-01..2020-01 | 1 | 1303 | cluster | 248924 | 0.05 | connection,dpr,key_listener,mouse_listener,timezone,touch_listener | 0.9378 | no |
| 3 | 2022-01..2022-01 | 1 | 1342 | cluster | 240207 | 0.05 | connection,dpr,key_listener,mouse_listener,platform,timezone,touch_listener | 0.8375 | no |
| 4 | 2023-01..2023-01 | 1 | 524 | isolated | - | 0.07 | timezone | 0.3677 | no |

### identity.ticketmaster.com/tmauthadaptor.js  (lineage 126, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2019-12..2020-01 | 2 | 327 | isolated | - | 0.08 | screen |  |  |

### www.ticketmaster.com/_next/static/runtime/main-{h}.js  (lineage 127, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2019-12..2019-12 | 1 | 19 | isolated | - | 0.03 | connection |  |  |
| 2 | 2020-01..2020-01 | 1 | 20 | isolated | - | 0.03 | connection | 0.9603 | no |
| 3 | 2021-01..2022-01 | 3 | 20 | isolated | - | 0.03 | connection | 1.0 | no |

### www.ticketmaster.com/_next/static/HVFNkgJns2vHuybqg4W98/pages/_app.js  (lineage 131, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2021-01..2021-01 | 1 | 519 | isolated | - | 0.05 | key_listener,timezone,touch_listener |  |  |
| 2 | 2021-12..2021-12 | 1 | 525 | isolated | - | 0.05 | key_listener,timezone,touch_listener | 0.981 | no |

### www.ticketmaster.com/_next/static/HVFNkgJns2vHuybqg4W98/pages/home.js  (lineage 132, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2021-01..2021-01 | 1 | 633 | isolated | - | 0.03 | key_listener,mouse_listener,timezone,touch_listener |  |  |
| 2 | 2021-12..2021-12 | 1 | 640 | isolated | - | 0.03 | key_listener,mouse_listener,timezone,touch_listener | 0.96 | no |

### spon.ticketmaster.com/amex-smart-widget/amexSmartWidgetSDK.min.js  (lineage 134, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2021-12..2021-12 | 1 | 202 | isolated | - | 0.10 | screen |  |  |
| 2 | 2022-12..2023-01 | 2 | 202 | isolated | - | 0.10 | screen | 0.9996 | no |

### www.ticketmaster.com/_next/static/chunks/{h}.{h}.js  (lineage 135, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2022-12..2022-12 | 1 | 13 | none | - | 0.03 | - |  |  |
| 2 | 2023-01..2023-01 | 1 | 481 | cluster | - | 0.02 | connection,dpr,key_listener,mouse_listener,touch_listener | 0.0052 | no |

### www.ticketmaster.com/_next/static/chunks/pages/_app-{h}.js  (lineage 140, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2022-12..2022-12 | 1 | 346 | isolated | - | 0.05 | timezone,touch_listener |  |  |

### www.ticketmaster.com/_next/static/chunks/main-{h}.js  (lineage 142, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2023-01..2023-01 | 1 | 27 | isolated | - | 0.02 | connection |  |  |

### uk.tmconst.com/production-10-18-0-6776761/_next/static/chunks/main-{h}.js  (lineage 145, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2023-12..2023-12 | 1 | 144 | isolated | - | 0.06 | connection |  |  |

### www.googletagservices.com/tag/js/gpt.js  (lineage 146, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2023-12..2023-12 | 1 | 91 | isolated | - | 0.09 | client_hints |  |  |
| 2 | 2025-01..2025-01 | 1 | 108 | isolated | - | 0.09 | client_hints | 0.6965 | no |
| 3 | 2025-12..2025-12 | 1 | 104 | isolated | - | 0.09 | client_hints | 0.8202 | no |

### uk.tmconst.com/production-10-136-0-9750802/_next/static/chunks/main-{h}.js  (lineage 160, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2024-12..2025-01 | 2 | 155 | isolated | - | 0.06 | connection |  |  |

### uk.tmconst.com/rc-{h}/_next/static/chunks/main-{h}.js  (lineage 170, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2025-12..2025-12 | 1 | 132 | isolated | - | 0.06 | connection |  |  |

## Change events (version transitions)

Each event is bounded by the last snapshot of the old version and the first of the new one; `gap` counts snapshots between them and how many of those had the script listed but unfetched (so the true change date is uncertain).

| event | detail | from | to | gap | listed-unfetched | sim | cosmetic | lineage |
|---|---|---|---|---|---|---|---|---|
| lineage_first_seen_with_signals | cookie_enabled |  | 2016-01 |  |  |  |  | inline#027 |
| lineage_first_seen_with_signals | key_listener |  | 2016-01 |  |  |  |  | inline#071 |
| lineage_first_seen_with_signals | dnt |  | 2016-12 |  |  |  |  | se.monetate.net/js/2/a-{h}/p/ticketmaster.com/entry.js |
| lineage_first_seen_with_signals | connection,dpr,key_listener,mouse_listener,timezone,touch_listener |  | 2018-12 |  |  |  |  | www.ticketmaster.com/_next/5c1ae56d-c86f-46a1-9bf2-2be3124e1 |
| lineage_first_seen_with_signals | dnt,language,mimetypes,plugins,screen,timezone |  | 2018-12 |  |  |  |  | se.monetate.net/js/2/a-{h}/p/ticketmaster.com/custom.js |
| lineage_first_seen_with_signals | dpr,mouse_listener,touch_listener |  | 2018-12 |  |  |  |  | www.ticketmaster.com/_next/5c1ae56d-c86f-46a1-9bf2-2be3124e1 |
| lineage_first_seen_with_signals | language,timezone |  | 2018-12 |  |  |  |  | www.googletagmanager.com/gtm.js |
| lineage_first_seen_with_signals | mouse_listener,touch_listener |  | 2018-12 |  |  |  |  | www.ticketmaster.com/_next/5c1ae56d-c86f-46a1-9bf2-2be3124e1 |
| lineage_first_seen_with_signals | connection |  | 2019-12 |  |  |  |  | www.ticketmaster.com/_next/static/runtime/main-{h}.js |
| lineage_first_seen_with_signals | connection,dpr,key_listener,mouse_listener,timezone,touch_listener |  | 2019-12 |  |  |  |  | www.ticketmaster.com/_next/static/chunks/commons.{h}.js |
| lineage_first_seen_with_signals | key_listener,timezone,touch_listener |  | 2019-12 |  |  |  |  | www.ticketmaster.com/_next/static/jb2pPGkwh938pupNHEIFH/page |
| lineage_first_seen_with_signals | key_listener,timezone,touch_listener |  | 2019-12 |  |  |  |  | www.ticketmaster.com/_next/static/jb2pPGkwh938pupNHEIFH/page |
| lineage_first_seen_with_signals | screen |  | 2019-12 |  |  |  |  | identity.ticketmaster.com/tmauthadaptor.js |
| lineage_first_seen_with_signals | key_listener,mouse_listener,timezone,touch_listener |  | 2021-01 |  |  |  |  | www.ticketmaster.com/_next/static/HVFNkgJns2vHuybqg4W98/page |
| lineage_first_seen_with_signals | key_listener,timezone,touch_listener |  | 2021-01 |  |  |  |  | www.ticketmaster.com/_next/static/HVFNkgJns2vHuybqg4W98/page |
| category_added | client_hints | 2021-01 | 2021-12 | 0 | 0 | 0.7623 | False | www.googletagmanager.com/gtm.js |
| lineage_first_seen_with_signals | screen |  | 2021-12 |  |  |  |  | spon.ticketmaster.com/amex-smart-widget/amexSmartWidgetSDK.m |
| category_added | platform | 2020-01 | 2022-01 | 2 | 0 | 0.8375 | False | www.ticketmaster.com/_next/static/chunks/commons.{h}.js |
| category_added | screen | 2022-01 | 2022-12 | 0 | 0 | 0.5922 | False | www.googletagmanager.com/gtm.js |
| lineage_first_seen_with_signals | timezone,touch_listener |  | 2022-12 |  |  |  |  | www.ticketmaster.com/_next/static/chunks/pages/_app-{h}.js |
| category_added | connection | 2022-12 | 2023-01 | 0 | 0 | 0.0052 | False | www.ticketmaster.com/_next/static/chunks/{h}.{h}.js |
| category_added | dpr | 2022-12 | 2023-01 | 0 | 0 | 0.0052 | False | www.ticketmaster.com/_next/static/chunks/{h}.{h}.js |
| category_added | key_listener | 2022-12 | 2023-01 | 0 | 0 | 0.0052 | False | www.ticketmaster.com/_next/static/chunks/{h}.{h}.js |
| category_added | mouse_listener | 2022-12 | 2023-01 | 0 | 0 | 0.0052 | False | www.ticketmaster.com/_next/static/chunks/{h}.{h}.js |
| category_added | touch_listener | 2022-12 | 2023-01 | 0 | 0 | 0.0052 | False | www.ticketmaster.com/_next/static/chunks/{h}.{h}.js |
| category_removed | connection | 2022-01 | 2023-01 | 1 | 1 | 0.3677 | False | www.ticketmaster.com/_next/static/chunks/commons.{h}.js |
| category_removed | dpr | 2022-01 | 2023-01 | 1 | 1 | 0.3677 | False | www.ticketmaster.com/_next/static/chunks/commons.{h}.js |
| category_removed | key_listener | 2022-01 | 2023-01 | 1 | 1 | 0.3677 | False | www.ticketmaster.com/_next/static/chunks/commons.{h}.js |
| category_removed | mouse_listener | 2022-01 | 2023-01 | 1 | 1 | 0.3677 | False | www.ticketmaster.com/_next/static/chunks/commons.{h}.js |
| category_removed | touch_listener | 2022-01 | 2023-01 | 1 | 1 | 0.3677 | False | www.ticketmaster.com/_next/static/chunks/commons.{h}.js |
| category_removed_uncertain | platform [API name still in source: may be hidden by obfuscation] | 2022-01 | 2023-01 | 1 | 1 | 0.3677 | False | www.ticketmaster.com/_next/static/chunks/commons.{h}.js |
| lineage_first_seen_with_signals | connection |  | 2023-01 |  |  |  |  | www.ticketmaster.com/_next/static/chunks/main-{h}.js |
| tier_changed | cluster->isolated | 2022-01 | 2023-01 | 1 | 1 | 0.3677 | False | www.ticketmaster.com/_next/static/chunks/commons.{h}.js |
| tier_changed | none->cluster | 2022-12 | 2023-01 | 0 | 0 | 0.0052 | False | www.ticketmaster.com/_next/static/chunks/{h}.{h}.js |
| lineage_first_seen_with_signals | client_hints |  | 2023-12 |  |  |  |  | www.googletagservices.com/tag/js/gpt.js |
| lineage_first_seen_with_signals | connection |  | 2023-12 |  |  |  |  | uk.tmconst.com/production-10-18-0-6776761/_next/static/chunk |
| lineage_first_seen_with_signals | connection |  | 2024-12 |  |  |  |  | uk.tmconst.com/production-10-136-0-9750802/_next/static/chun |
| lineage_first_seen_with_signals | connection |  | 2025-12 |  |  |  |  | uk.tmconst.com/rc-{h}/_next/static/chunks/main-{h}.js |
