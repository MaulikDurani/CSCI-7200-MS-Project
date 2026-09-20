# coinbase.com: fingerprint-evidence report

206 files, 20 snapshots (2016-01 to 2025-12), 1 files with parse suspicion, 34s.

Structural evidence only (no data-flow analysis); tiers are heuristic and uncalibrated.

## Coverage

Estimated fetch cap: 10

| snapshot | listed | fetched | inline | unfetched | due to cap | miss/error | vendor URLs unfetched | new-lineage frac |
|---|---|---|---|---|---|---|---|---|
| 2016-01 | 0 | 0 | 8 | 0 | 0 | 0 | 0 |  |
| 2016-12 | 0 | 0 | 9 | 0 | 0 | 0 | 0 |  |
| 2017-01 | 0 | 0 | 7 | 0 | 0 | 0 | 0 |  |
| 2017-12 | 2 | 2 | 8 | 0 | 0 | 0 | 0 |  |
| 2018-01 | 2 | 2 | 8 | 0 | 0 | 0 | 0 | 0.0 |
| 2018-12 | 4 | 4 | 6 | 0 | 0 | 0 | 0 | 0.75 |
| 2019-01 | 4 | 4 | 6 | 0 | 0 | 0 | 0 | 0.0 |
| 2019-12 | 5 | 5 | 1 | 0 | 0 | 0 | 0 | 1.0 |
| 2020-01 | 5 | 5 | 1 | 0 | 0 | 0 | 0 | 0.0 |
| 2020-12 | 6 | 6 | 3 | 0 | 0 | 0 | 0 | 0.17 |
| 2021-01 | 6 | 6 | 3 | 0 | 0 | 0 | 0 | 0.0 |
| 2021-12 | 8 | 8 | 3 | 0 | 0 | 0 | 0 | 0.38 |
| 2022-01 | 8 | 8 | 3 | 0 | 0 | 0 | 0 | 0.0 |
| 2022-12 | 12 | 10 | 4 | 2 | 2 | 0 | 0 | 0.8 |
| 2023-01 | 12 | 10 | 4 | 2 | 2 | 0 | 0 | 0.0 |
| 2023-12 | 11 | 10 | 4 | 1 | 1 | 0 | 0 | 0.3 |
| 2024-01 | 11 | 10 | 4 | 1 | 1 | 0 | 0 | 0.0 |
| 2024-12 | 1 | 1 | 4 | 0 | 0 | 0 | 0 | 1.0 |
| 2025-01 | 1 | 1 | 4 | 0 | 0 | 0 | 0 | 0.0 |
| 2025-12 | 1 | 1 | 3 | 0 | 0 | 0 | 0 | 1.0 |

new-lineage frac = share of this snapshot's external scripts with no earlier lineage; a spike suggests a site rebuild.

## Vendor evidence by snapshot

S=SDK code, C=code reference, L=loader reference, F=config/flag, N=network hint, T=text mention, x=noise only, U=vendor URL listed but unfetched

| vendor | 1601 | 1612 | 1701 | 1712 | 1801 | 1812 | 1901 | 1912 | 2001 | 2012 | 2101 | 2112 | 2201 | 2212 | 2301 | 2312 | 2401 | 2412 | 2501 | 2512 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| FingerprintJS | . | . | . | . | . | . | . | S | S | . | . | . | . | . | . | . | . | . | . | . |
| Sardine | . | . | . | . | . | . | . | . | . | . | . | . | . | . | . | F | F | F | F | F |
| ThreatMetrix | . | . | . | . | . | . | . | . | . | . | . | . | . | . | . | F | F | . | . | . |

### Example evidence per vendor (strongest type, first snapshot seen)

- **FingerprintJS** best evidence `sdk_code` in 2019-12 (040879fc6a5560ff45ad_bed658b): `xports=o):e.exports?e.exports=s():a.exports?a.exports=s():a.Fingerprint2=s()}(0,this,(function(){"use strict";` [Fingerprint2,x64hash128,getV18,fingerprintjs]
- **Sardine** best evidence `config_or_flag` in 2023-12 (af8ada63b08f3cc40852_001_898): `se,"kill_single_cash_balance_web":false,"kill_payments_risk_sardine_sdk_integration_web":false,"kill_adv_portf` [key="kill_payments_risk_sardine_sdk_integration_web" value=false]
- **ThreatMetrix** best evidence `config_or_flag` in 2023-12 (af8ada63b08f3cc40852_001_898): `gnup_oidc_web":false,"kill_signup_oidc_fca_web":false,"kill_threatmetrix_profiling_web":false,"kill_earnings_r` [key="kill_threatmetrix_profiling_web" value=false]

## Script lineages with signal evidence

Versions are grouped by identical bytes. `sim` is rename-invariant similarity to the previous version; `cosmetic` means the token stream is unchanged.

### www.googleadservices.com/pagead/conversion.js  (lineage 16, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2018-12..2018-12 | 1 | 24 | isolated | - | 0.11 | mimetypes,screen,timezone (+screen) |  |  |
| 2 | 2019-01..2019-01 | 1 | 24 | isolated | - | 0.11 | mimetypes,screen,timezone (+screen) | 0.9548 | no |

### www2.coinbase.com/static/js/bundle.{h}.js  (lineage 17, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2018-12..2018-12 | 1 | 5 | none | - | 0.00 | - |  |  |
| 2 | 2019-01..2019-01 | 1 | 3148 | isolated | 789180 | 0.10 | dpr,fonts,key_listener,language,mimetypes,mouse_listener,plugins,screen,timezone,touch_listener (+plugins) | 0.0002 | no |

### www.googletagmanager.com/gtag/js  (lineage 18, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2018-12..2018-12 | 1 | 89 | isolated | - | 0.15 | language,timezone |  |  |
| 2 | 2019-01..2019-01 | 1 | 93 | isolated | - | 0.15 | language,timezone | 0.7689 | no |

### assets.coinbase.com/assets/main-{h}.chunk.js  (lineage 26, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2019-12..2019-12 | 1 | 220 | bundle | 1205 | 0.02 | cpu,dpr,language,platform,plugins,screen,timezone |  |  |
| 2 | 2020-01..2020-01 | 1 | 188 | bundle | 1186 | 0.03 | cpu,dpr,language,platform,plugins,screen,timezone | 0.8098 | no |
| 3 | 2020-12..2020-12 | 1 | 73 | isolated | - | 0.02 | language | 0.2409 | no |
| 4 | 2021-01..2021-01 | 1 | 78 | isolated | - | 0.02 | language | 0.9177 | no |
| 5 | 2021-12..2021-12 | 1 | 108 | isolated | - | 0.02 | language | 0.5728 | no |
| 6 | 2022-01..2022-01 | 1 | 107 | isolated | - | 0.02 | language | 0.9806 | no |

### assets.coinbase.com/assets/vendors~main-{h}.chunk.js  (lineage 27, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2019-12..2019-12 | 1 | 681 | identifier_forming | 597 | 0.10 | audio,canvas,cpu,dnt,dpr,language,media_devices,memory,mimetypes,platform,plugins,screen,timezone,touch,webdriver,webgl |  |  |
| 2 | 2020-01..2020-01 | 1 | 595 | identifier_forming | 597 | 0.10 | audio,canvas,cpu,dnt,dpr,language,media_devices,memory,mimetypes,platform,plugins,screen,timezone,touch,webdriver,webgl | 0.8488 | no |
| 3 | 2020-12..2020-12 | 1 | 261 | isolated | 154432 | 0.08 | connection,cpu,language,memory,mimetypes,timezone (+connection,language) | 0.2652 | no |
| 4 | 2021-01..2021-01 | 1 | 260 | isolated | 155406 | 0.08 | connection,cpu,language,memory,mimetypes,timezone (+connection,language) | 0.9792 | no |
| 5 | 2021-12..2021-12 | 1 | 384 | cluster | 146015 | 0.11 | connection,cpu,key_listener,language,memory,mimetypes,mouse_listener,timezone,touch_listener (+connection,language) | 0.5816 | no |
| 6 | 2022-01..2022-01 | 1 | 388 | cluster | 144828 | 0.11 | connection,cpu,key_listener,language,memory,mimetypes,mouse_listener,timezone,touch_listener (+connection,language) | 0.9834 | no |

### assets.coinbase.com/assets/cds-{h}.chunk.js  (lineage 36, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2021-12..2021-12 | 1 | 269 | isolated | - | 0.15 | key_listener |  |  |
| 2 | 2022-01..2022-01 | 1 | 284 | isolated | - | 0.15 | key_listener | 0.9458 | no |

### assets.coinbase.com/assets/cbcomponents-{h}.js  (lineage 39, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2022-12..2022-12 | 1 | 69 | none | - | 0.05 | - |  |  |
| 2 | 2023-01..2023-01 | 1 | 69 | none | - | 0.05 | - | 0.9961 | no |
| 3 | 2023-12..2023-12 | 1 | 106 | none | - | 0.03 | - | 0.5876 | no |
| 4 | 2024-01..2024-01 | 1 | 106 | isolated | - | 0.04 | language | 0.9661 | no |

### assets.coinbase.com/assets/cds-{h}.js  (lineage 43, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2022-12..2022-12 | 1 | 674 | isolated | - | 0.08 | key_listener,mouse_listener |  |  |
| 2 | 2023-01..2023-01 | 1 | 683 | isolated | - | 0.08 | key_listener,mouse_listener | 0.9293 | no |
| 3 | 2023-12..2023-12 | 1 | 647 | isolated | - | 0.08 | key_listener,mouse_listener | 0.8256 | no |
| 4 | 2024-01..2024-01 | 1 | 647 | isolated | - | 0.08 | key_listener,mouse_listener | 0.9743 | no |

### assets.coinbase.com/assets/vendorcontentful-{h}.js  (lineage 45, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2022-12..2022-12 | 1 | 30 | isolated | - | 0.07 | platform |  |  |
| 2 | 2023-01..2023-01 | 1 | 30 | isolated | - | 0.07 | platform | 0.9672 | no |
| 3 | 2023-12..2023-12 | 1 | 30 | isolated | - | 0.07 | platform | 0.9585 | no |
| 4 | 2024-01..2024-01 | 1 | 30 | isolated | - | 0.07 | platform | 0.9641 | no |

### assets.coinbase.com/assets/instantapihooks-{h}.js  (lineage 46, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2022-12..2022-12 | 1 | 39 | isolated | - | 0.02 | connection (+connection) |  |  |
| 2 | 2023-01..2023-01 | 1 | 39 | isolated | - | 0.02 | connection (+connection) | 0.9385 | no |

### assets.coinbase.com/assets/vendors~main-{h}.js  (lineage 52, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2023-12..2023-12 | 1 | 721 | cluster | 36290 | 0.11 | client_hints,connection,cpu,dpr,key_listener,language,memory,mimetypes,mouse_listener,platform,timezone,touch,touch_listener |  |  |
| 2 | 2024-01..2024-01 | 1 | 784 | cluster | 37267 | 0.11 | client_hints,connection,cpu,dpr,key_listener,language,memory,mimetypes,mouse_listener,platform,timezone,touch,touch_listener | 0.9223 | no |

### www.coinbase.com/assets/sw-cache/e_BgKb2vM3.js  (lineage 54, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2024-12..2024-12 | 1 | 2159 | cluster | 41221 | 0.09 | client_hints,connection,cpu,dpr,key_listener,language,memory,mimetypes,mouse_listener,platform,timezone,touch,touch_listener |  |  |
| 2 | 2025-01..2025-01 | 1 | 2221 | cluster | 41321 | 0.09 | client_hints,connection,cpu,dpr,key_listener,language,memory,mimetypes,mouse_listener,platform,timezone,touch,touch_listener | 0.9378 | no |

### www.coinbase.com/assets/sw-cache/e_cDisMaPQ.js  (lineage 56, external)

| ver | span | snaps | KB | tier | k6 span B | opacity | categories (scoped; +alias-only) | sim | cosmetic |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2025-12..2025-12 | 1 | 2398 | cluster | 28060 | 0.09 | client_hints,connection,cpu,key_listener,language,memory,mouse_listener,platform,timezone,touch,touch_listener |  |  |

## Change events (version transitions)

Each event is bounded by the last snapshot of the old version and the first of the new one; `gap` counts snapshots between them and how many of those had the script listed but unfetched (so the true change date is uncertain).

| event | detail | from | to | gap | listed-unfetched | sim | cosmetic | lineage |
|---|---|---|---|---|---|---|---|---|
| lineage_first_seen_with_signals | language,timezone |  | 2018-12 |  |  |  |  | www.googletagmanager.com/gtag/js |
| lineage_first_seen_with_signals | mimetypes,screen,timezone |  | 2018-12 |  |  |  |  | www.googleadservices.com/pagead/conversion.js |
| category_added | dpr | 2018-12 | 2019-01 | 0 | 0 | 0.0002 | False | www2.coinbase.com/static/js/bundle.{h}.js |
| category_added | fonts | 2018-12 | 2019-01 | 0 | 0 | 0.0002 | False | www2.coinbase.com/static/js/bundle.{h}.js |
| category_added | key_listener | 2018-12 | 2019-01 | 0 | 0 | 0.0002 | False | www2.coinbase.com/static/js/bundle.{h}.js |
| category_added | language | 2018-12 | 2019-01 | 0 | 0 | 0.0002 | False | www2.coinbase.com/static/js/bundle.{h}.js |
| category_added | mimetypes | 2018-12 | 2019-01 | 0 | 0 | 0.0002 | False | www2.coinbase.com/static/js/bundle.{h}.js |
| category_added | mouse_listener | 2018-12 | 2019-01 | 0 | 0 | 0.0002 | False | www2.coinbase.com/static/js/bundle.{h}.js |
| category_added | plugins | 2018-12 | 2019-01 | 0 | 0 | 0.0002 | False | www2.coinbase.com/static/js/bundle.{h}.js |
| category_added | screen | 2018-12 | 2019-01 | 0 | 0 | 0.0002 | False | www2.coinbase.com/static/js/bundle.{h}.js |
| category_added | timezone | 2018-12 | 2019-01 | 0 | 0 | 0.0002 | False | www2.coinbase.com/static/js/bundle.{h}.js |
| category_added | touch_listener | 2018-12 | 2019-01 | 0 | 0 | 0.0002 | False | www2.coinbase.com/static/js/bundle.{h}.js |
| tier_changed | none->isolated | 2018-12 | 2019-01 | 0 | 0 | 0.0002 | False | www2.coinbase.com/static/js/bundle.{h}.js |
| lineage_first_seen_with_signals | audio,canvas,cpu,dnt,dpr,language,media_devices,memory,mimetypes,platform,plugins,screen,timezone,touch,webdriver,webgl |  | 2019-12 |  |  |  |  | assets.coinbase.com/assets/vendors~main-{h}.chunk.js |
| lineage_first_seen_with_signals | cpu,dpr,language,platform,plugins,screen,timezone |  | 2019-12 |  |  |  |  | assets.coinbase.com/assets/main-{h}.chunk.js |
| category_added | connection | 2020-01 | 2020-12 | 0 | 0 | 0.2652 | False | assets.coinbase.com/assets/vendors~main-{h}.chunk.js |
| category_removed | audio | 2020-01 | 2020-12 | 0 | 0 | 0.2652 | False | assets.coinbase.com/assets/vendors~main-{h}.chunk.js |
| category_removed | canvas | 2020-01 | 2020-12 | 0 | 0 | 0.2652 | False | assets.coinbase.com/assets/vendors~main-{h}.chunk.js |
| category_removed | cpu | 2020-01 | 2020-12 | 0 | 0 | 0.2409 | False | assets.coinbase.com/assets/main-{h}.chunk.js |
| category_removed | dnt | 2020-01 | 2020-12 | 0 | 0 | 0.2652 | False | assets.coinbase.com/assets/vendors~main-{h}.chunk.js |
| category_removed | dpr | 2020-01 | 2020-12 | 0 | 0 | 0.2409 | False | assets.coinbase.com/assets/main-{h}.chunk.js |
| category_removed | dpr | 2020-01 | 2020-12 | 0 | 0 | 0.2652 | False | assets.coinbase.com/assets/vendors~main-{h}.chunk.js |
| category_removed | media_devices | 2020-01 | 2020-12 | 0 | 0 | 0.2652 | False | assets.coinbase.com/assets/vendors~main-{h}.chunk.js |
| category_removed | plugins | 2020-01 | 2020-12 | 0 | 0 | 0.2409 | False | assets.coinbase.com/assets/main-{h}.chunk.js |
| category_removed | screen | 2020-01 | 2020-12 | 0 | 0 | 0.2409 | False | assets.coinbase.com/assets/main-{h}.chunk.js |
| category_removed | screen | 2020-01 | 2020-12 | 0 | 0 | 0.2652 | False | assets.coinbase.com/assets/vendors~main-{h}.chunk.js |
| category_removed | timezone | 2020-01 | 2020-12 | 0 | 0 | 0.2409 | False | assets.coinbase.com/assets/main-{h}.chunk.js |
| category_removed | touch | 2020-01 | 2020-12 | 0 | 0 | 0.2652 | False | assets.coinbase.com/assets/vendors~main-{h}.chunk.js |
| category_removed | webdriver | 2020-01 | 2020-12 | 0 | 0 | 0.2652 | False | assets.coinbase.com/assets/vendors~main-{h}.chunk.js |
| category_removed | webgl | 2020-01 | 2020-12 | 0 | 0 | 0.2652 | False | assets.coinbase.com/assets/vendors~main-{h}.chunk.js |
| category_removed_uncertain | platform [API name still in source: may be hidden by obfuscation] | 2020-01 | 2020-12 | 0 | 0 | 0.2409 | False | assets.coinbase.com/assets/main-{h}.chunk.js |
| category_removed_uncertain | platform [API name still in source: may be hidden by obfuscation] | 2020-01 | 2020-12 | 0 | 0 | 0.2652 | False | assets.coinbase.com/assets/vendors~main-{h}.chunk.js |
| category_removed_uncertain | plugins [API name still in source: may be hidden by obfuscation] | 2020-01 | 2020-12 | 0 | 0 | 0.2652 | False | assets.coinbase.com/assets/vendors~main-{h}.chunk.js |
| tier_changed | bundle->isolated | 2020-01 | 2020-12 | 0 | 0 | 0.2409 | False | assets.coinbase.com/assets/main-{h}.chunk.js |
| tier_changed | identifier_forming->isolated | 2020-01 | 2020-12 | 0 | 0 | 0.2652 | False | assets.coinbase.com/assets/vendors~main-{h}.chunk.js |
| vendor_evidence_changed | FingerprintJS: sdk_code->None | 2020-01 | 2020-12 | 0 | 0 | 0.2652 | False | assets.coinbase.com/assets/vendors~main-{h}.chunk.js |
| category_added | key_listener | 2021-01 | 2021-12 | 0 | 0 | 0.5816 | False | assets.coinbase.com/assets/vendors~main-{h}.chunk.js |
| category_added | mouse_listener | 2021-01 | 2021-12 | 0 | 0 | 0.5816 | False | assets.coinbase.com/assets/vendors~main-{h}.chunk.js |
| category_added | touch_listener | 2021-01 | 2021-12 | 0 | 0 | 0.5816 | False | assets.coinbase.com/assets/vendors~main-{h}.chunk.js |
| lineage_first_seen_with_signals | key_listener |  | 2021-12 |  |  |  |  | assets.coinbase.com/assets/cds-{h}.chunk.js |
| tier_changed | isolated->cluster | 2021-01 | 2021-12 | 0 | 0 | 0.5816 | False | assets.coinbase.com/assets/vendors~main-{h}.chunk.js |
| lineage_first_seen_with_signals | connection |  | 2022-12 |  |  |  |  | assets.coinbase.com/assets/instantapihooks-{h}.js |
| lineage_first_seen_with_signals | key_listener,mouse_listener |  | 2022-12 |  |  |  |  | assets.coinbase.com/assets/cds-{h}.js |
| lineage_first_seen_with_signals | platform |  | 2022-12 |  |  |  |  | assets.coinbase.com/assets/vendorcontentful-{h}.js |
| lineage_first_seen_with_signals | client_hints,connection,cpu,dpr,key_listener,language,memory,mimetypes,mouse_listener,platform,timezone,touch,touch_listener |  | 2023-12 |  |  |  |  | assets.coinbase.com/assets/vendors~main-{h}.js |
| vendor_evidence_changed | Sardine: None->config_or_flag | 2022-12 | 2023-12 | 1 | 0 | 0.7219 | False | inline#001 |
| vendor_evidence_changed | Sardine: None->text_mention | 2023-01 | 2023-12 | 0 | 0 | 0.0098 | False | assets.coinbase.com/assets/persistedqueries-{h}.js |
| vendor_evidence_changed | ThreatMetrix: None->config_or_flag | 2022-12 | 2023-12 | 1 | 0 | 0.7219 | False | inline#001 |
| category_added | language | 2023-12 | 2024-01 | 0 | 0 | 0.9661 | False | assets.coinbase.com/assets/cbcomponents-{h}.js |
| tier_changed | none->isolated | 2023-12 | 2024-01 | 0 | 0 | 0.9661 | False | assets.coinbase.com/assets/cbcomponents-{h}.js |
| lineage_first_seen_with_signals | client_hints,connection,cpu,dpr,key_listener,language,memory,mimetypes,mouse_listener,platform,timezone,touch,touch_listener |  | 2024-12 |  |  |  |  | www.coinbase.com/assets/sw-cache/e_BgKb2vM3.js |
| vendor_evidence_changed | ThreatMetrix: config_or_flag->None | 2024-01 | 2024-12 | 0 | 0 | 0.6424 | False | inline#001 |
| lineage_first_seen_with_signals | client_hints,connection,cpu,key_listener,language,memory,mouse_listener,platform,timezone,touch,touch_listener |  | 2025-12 |  |  |  |  | www.coinbase.com/assets/sw-cache/e_cDisMaPQ.js |
