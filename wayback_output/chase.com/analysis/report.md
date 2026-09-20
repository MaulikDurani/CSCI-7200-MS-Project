# chase.com: fingerprint-evidence report

326 files, 18 snapshots (2016-01 to 2025-12), 6 files with parse suspicion, 9s.

Structural evidence only (no data-flow analysis); tiers are heuristic and uncalibrated.

## Coverage

Estimated fetch cap: none detected

| snapshot | listed | fetched | inline | unfetched | due to cap | miss/error | vendor URLs unfetched | new-lineage frac |
|---|---|---|---|---|---|---|---|---|
| 2016-01 | 5 | 4 | 8 | 1 | 0 | 1 | 0 |  |
| 2016-12 | 5 | 5 | 9 | 0 | 0 | 0 | 0 | 0.2 |
| 2017-01 | 5 | 5 | 9 | 0 | 0 | 0 | 0 | 0.0 |
| 2017-12 | 4 | 4 | 12 | 0 | 0 | 0 | 0 | 0.0 |
| 2018-01 | 4 | 4 | 12 | 0 | 0 | 0 | 0 | 0.0 |
| 2018-12 | 4 | 4 | 14 | 0 | 0 | 0 | 0 | 0.0 |
| 2019-01 | 4 | 4 | 14 | 0 | 0 | 0 | 0 | 0.0 |
| 2019-12 | 4 | 4 | 13 | 0 | 0 | 0 | 0 | 0.25 |
| 2020-01 | 4 | 4 | 13 | 0 | 0 | 0 | 0 | 0.0 |
| 2020-12 | 4 | 4 | 12 | 0 | 0 | 0 | 0 | 0.25 |
| 2021-01 | 4 | 4 | 12 | 0 | 0 | 0 | 0 | 0.0 |
| 2021-12 | 5 | 5 | 12 | 0 | 0 | 0 | 0 | 0.2 |
| 2022-01 | 5 | 5 | 12 | 0 | 0 | 0 | 0 | 0.0 |
| 2022-12 | 4 | 4 | 13 | 0 | 0 | 0 | 0 | 0.0 |
| 2023-01 | 4 | 4 | 13 | 0 | 0 | 0 | 0 | 0.0 |
| 2023-12 | 5 | 5 | 14 | 0 | 0 | 0 | 0 | 0.2 |
| 2025-01 | 4 | 4 | 15 | 0 | 0 | 0 | 0 | 0.0 |
| 2025-12 | 12 | 10 | 19 | 2 | 0 | 2 | 0 | 1.0 |

new-lineage frac = share of this snapshot's external scripts with no earlier lineage; a spike suggests a site rebuild.

## Vendor evidence by snapshot

S=SDK code, C=code reference, L=loader reference, F=config/flag, N=network hint, T=text mention, x=noise only, U=vendor URL listed but unfetched

| vendor | 1601 | 1612 | 1701 | 1712 | 1801 | 1812 | 1901 | 1912 | 2001 | 2012 | 2101 | 2112 | 2201 | 2212 | 2301 | 2312 | 2501 | 2512 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Adobe Target | . | . | . | . | . | . | . | . | . | S | S | S | S | S | S | S | S | . |

### Example evidence per vendor (strongest type, first snapshot seen)

- **Adobe Target** best evidence `sdk_code` in 2020-12 (5e03a70cde68f10ff36e_9f18b64): `eptojs.com/license  */ window.adobe=window.adobe||{},window.adobe.target=function(){var t=window,n=document,e=` [omtrdc\.net,targetGlobalSettings,mboxCreate|mboxDefault]

## Script lineages with signal evidence

Versions are grouped by identical bytes. `sim` is rename-invariant similarity to the previous version; `cosmetic` means the token stream is unchanged.

### www.chase.com/c/{stamp}/etc/designs/chase-ux/clientlibs/require/js/require.min.js  (lineage 1, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2016-01..2025-01 | 17 | 15 | isolated | - | 0.10 | platform |  |  |

### www.chase.com/c/{stamp}/etc/designs/chase-ux/clientlibs/chase-ux/js/dist/chase-ux.min.js  (lineage 2, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2016-01..2016-01 | 1 | 194 | isolated | - | 0.04 | key_listener,mouse_listener,platform,touch_listener (+platform) |  |  |
| 2 | 2016-12..2017-01 | 2 | 380 | isolated | - | 0.04 | key_listener,mouse_listener,platform,touch_listener (+platform) | 0.5085 | no |
| 3 | 2017-12..2018-01 | 2 | 452 | isolated | - | 0.04 | key_listener,mouse_listener,platform,timezone,touch_listener (+platform) | 0.7842 | no |
| 4 | 2018-12..2019-01 | 2 | 551 | isolated | - | 0.03 | key_listener,mouse_listener,platform,timezone,touch_listener (+platform) | 0.7853 | no |

### www.chase.com/c/{stamp}/apps/chase/clientlibs/foundation/scripts/Reporting.js  (lineage 3, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2016-01..2016-01 | 1 | 35 | isolated | - | 0.09 | plugins,screen |  |  |
| 2 | 2016-12..2018-01 | 4 | 35 | isolated | - | 0.09 | plugins,screen | 0.9986 | no |
| 3 | 2018-12..2019-01 | 2 | 37 | isolated | - | 0.09 | plugins,screen | 0.9649 | no |
| 4 | 2019-12..2019-12 | 1 | 74 | isolated | - | 0.09 | plugins,screen,timezone | 0.3812 | no |
| 5 | 2020-01..2020-01 | 1 | 78 | isolated | - | 0.09 | plugins,screen,timezone | 0.9293 | no |
| 6 | 2020-12..2021-01 | 2 | 69 | isolated | - | 0.08 | plugins,screen,timezone | 0.6219 | no |
| 7 | 2021-12..2022-01 | 2 | 69 | isolated | - | 0.08 | plugins,screen,timezone | 0.9881 | no |
| 8 | 2022-12..2023-01 | 2 | 73 | isolated | - | 0.09 | plugins,screen,timezone | 0.9425 | no |
| 9 | 2023-12..2023-12 | 1 | 88 | isolated | - | 0.08 | plugins,screen,timezone | 0.8109 | no |
| 10 | 2025-01..2025-01 | 1 | 94 | isolated | - | 0.08 | screen,timezone | 0.8704 | no |

### www.chase.com/c/{stamp}/etc/designs/chase-ux/clientlibs/chase-ux/js/dist/home.min.js  (lineage 19, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2019-12..2020-01 | 2 | 240 | isolated | - | 0.05 | key_listener,mouse_listener,platform,touch_listener (+platform) |  |  |

### www.chase.com/c/{stamp}/etc/designs/chase-ux/clientlibs/chase-ux/js/dist/index.min.js  (lineage 21, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2020-12..2021-01 | 2 | 400 | cluster | 192886 | 0.07 | dpr,key_listener,mouse_listener,platform,screen,timezone,touch_listener,webgl (+platform,screen) |  |  |
| 2 | 2021-12..2022-01 | 2 | 436 | cluster | 197766 | 0.07 | dpr,key_listener,language,mouse_listener,platform,screen,timezone,touch_listener,webgl (+platform,screen) | 0.8414 | no |
| 3 | 2022-12..2023-01 | 2 | 343 | cluster | 160083 | 0.08 | dpr,key_listener,language,mouse_listener,platform,screen,timezone,touch_listener,webgl (+platform,screen) | 0.7394 | no |
| 4 | 2023-12..2023-12 | 1 | 416 | cluster | 188868 | 0.06 | client_hints,dpr,key_listener,language,mouse_listener,platform,screen,timezone,touch_listener,webgl (+platform,screen) | 0.8236 | no |
| 5 | 2025-01..2025-01 | 1 | 394 | cluster | 226071 | 0.07 | client_hints,dpr,key_listener,language,platform,screen,timezone,webgl (+platform,screen) | 0.9381 | no |

### www.chase.com/ruxitagentjs_ICA27SVfhqrux_{h}.js  (lineage 24, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2021-12..2022-01 | 2 | 144 | isolated | - | 0.09 | cookie_enabled,dnt,screen (+screen) |  |  |

### www.chase.com/ruxitagentjs_ICA27NQVfhqrux_{h}.js  (lineage 28, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2023-12..2023-12 | 1 | 318 | isolated | - | 0.07 | connection,cookie_enabled,dnt,screen (+connection,screen) |  |  |

### www.chase.com/hp/_next/static/chunks/663-{h}.js  (lineage 39, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2025-12..2025-12 | 1 | 732 | isolated | - | 0.13 | screen,timezone |  |  |

### www.chase.com/hp/_next/static/chunks/727-{h}.js  (lineage 40, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2025-12..2025-12 | 1 | 179 | isolated | - | 0.01 | key_listener,language |  |  |

## Change events (version transitions)

Each event is bounded by the last snapshot of the old version and the first of the new one; `gap` counts snapshots between them and how many of those had the script listed but unfetched (so the true change date is uncertain).

| event | detail | from | to | gap | listed-unfetched | sim | cosmetic | lineage |
|---|---|---|---|---|---|---|---|---|
| lineage_first_seen_with_signals | key_listener,mouse_listener,platform,touch_listener |  | 2016-01 |  |  |  |  | www.chase.com/c/{stamp}/etc/designs/chase-ux/clientlibs/chas |
| lineage_first_seen_with_signals | platform |  | 2016-01 |  |  |  |  | www.chase.com/c/{stamp}/etc/designs/chase-ux/clientlibs/requ |
| lineage_first_seen_with_signals | plugins,screen |  | 2016-01 |  |  |  |  | www.chase.com/c/{stamp}/apps/chase/clientlibs/foundation/scr |
| category_added | timezone | 2017-01 | 2017-12 | 0 | 0 | 0.7842 | False | www.chase.com/c/{stamp}/etc/designs/chase-ux/clientlibs/chas |
| category_added | timezone | 2019-01 | 2019-12 | 0 | 0 | 0.3812 | False | www.chase.com/c/{stamp}/apps/chase/clientlibs/foundation/scr |
| lineage_first_seen_with_signals | key_listener,mouse_listener,platform,touch_listener |  | 2019-12 |  |  |  |  | www.chase.com/c/{stamp}/etc/designs/chase-ux/clientlibs/chas |
| lineage_first_seen_with_signals | dpr,key_listener,mouse_listener,platform,screen,timezone,touch_listener,webgl |  | 2020-12 |  |  |  |  | www.chase.com/c/{stamp}/etc/designs/chase-ux/clientlibs/chas |
| category_added | language | 2021-01 | 2021-12 | 0 | 0 | 0.8414 | False | www.chase.com/c/{stamp}/etc/designs/chase-ux/clientlibs/chas |
| lineage_first_seen_with_signals | cookie_enabled,dnt,screen |  | 2021-12 |  |  |  |  | www.chase.com/ruxitagentjs_ICA27SVfhqrux_{h}.js |
| category_added | client_hints | 2023-01 | 2023-12 | 0 | 0 | 0.8236 | False | www.chase.com/c/{stamp}/etc/designs/chase-ux/clientlibs/chas |
| lineage_first_seen_with_signals | connection,cookie_enabled,dnt,screen |  | 2023-12 |  |  |  |  | www.chase.com/ruxitagentjs_ICA27NQVfhqrux_{h}.js |
| category_removed | plugins | 2023-12 | 2025-01 | 0 | 0 | 0.8704 | False | www.chase.com/c/{stamp}/apps/chase/clientlibs/foundation/scr |
| category_removed_uncertain | mouse_listener [API name still in source: may be hidden by obfuscation] | 2023-12 | 2025-01 | 0 | 0 | 0.9381 | False | www.chase.com/c/{stamp}/etc/designs/chase-ux/clientlibs/chas |
| category_removed_uncertain | touch_listener [API name still in source: may be hidden by obfuscation] | 2023-12 | 2025-01 | 0 | 0 | 0.9381 | False | www.chase.com/c/{stamp}/etc/designs/chase-ux/clientlibs/chas |
| lineage_first_seen_with_signals | key_listener,language |  | 2025-12 |  |  |  |  | www.chase.com/hp/_next/static/chunks/727-{h}.js |
| lineage_first_seen_with_signals | screen,timezone |  | 2025-12 |  |  |  |  | www.chase.com/hp/_next/static/chunks/663-{h}.js |
