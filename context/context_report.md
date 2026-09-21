# Context for new-lineage spikes

Model: qwen2.5:14b (temperature 0, seed 42; Q1 repeats=1). Spike threshold: new-lineage fraction >= 0.50. Knowledge cutoff assumed: 2023-12.

**How to read this.** Deterministic evidence comes from your saved scripts. Q1 is the model interpreting that evidence only. Q2 and Q3 are the model's own recollection with no internet access; treat them as hypotheses to verify (see verification_worksheet.csv), not findings. Spikes marked `low` reliability were measured while the fetch cap was active.

## Spikes

| site | snapshot | previous | fraction | reliability | new scripts | gone | markers appeared | markers disappeared | Q1 classification |
|---|---|---|---|---|---|---|---|---|---|
| coinbase.com | 2018-12 | 2018-01 | 0.75 | normal | 3 | 1 | google tag manager, jquery | requirejs | vendor_service_added (high) |
| coinbase.com | 2019-12 | 2019-01 | 1.00 | normal | 5 | 4 | - | jquery | build_toolchain_change (high) |
| coinbase.com | 2022-12 | 2022-01 | 0.80 | low | 8 | 6 | - | google analytics / gtag, optimizely | vendor_service_removed (medium) |

## coinbase.com: 2018-12 (interval 2018-01 to 2018-12)

Reliability: **normal**. 

### Deterministic evidence

- new scripts: 3; scripts no longer present: 1
  - new: `www.googletagmanager.com/gtag/js` (89 KB) categories: language,timezone header: // Copyright 2012 Google Inc. All rights reserved.
  - new: `www.googleadservices.com/pagead/conversion.js` (24 KB) categories: mimetypes,screen,timezone
  - new: `www2.coinbase.com/static/js/bundle.{h}.js` (5 KB)
  - gone: `www.coinbase.com/assets/jquery-{h}.js` (98 KB)
- technology markers appeared: google tag manager, jquery; disappeared: requirejs
- change events at this boundary: lineage_first_seen_with_signals x2

### Q1: evidence-only interpretation (model: qwen2.5:14b)

**vendor_service_added**, confidence high (agreement 1.0 over 1 run(s))
- Supporting: new_lineage_fraction of 0.75 indicates a significant change in the scripts used
- Supporting: new_scripts includes Google Tag Manager and Google Ad Services which are third-party services
- Contradicting / missing: scripts_no_longer_present only shows one script being removed, which is not significant enough to contradict the addition of new services

### Q2: company developments the model recalls (UNVERIFIED)

Model's note on its knowledge: I do not have specific information about the exact technical changes or developments that occurred at Coinbase within the specified time window. However, I can provide general information about the period that might be relevant.
- [recalled_unsure] Coinbase likely made improvements to its user interface and user experience, possibly including the adoption of new JavaScript libraries and tools to enhance performance and functionality. (2018). Why related: The adoption of Google Tag Manager and jQuery, along with the removal of RequireJS, suggests a shift towards more modern web development practices and tools that could improve site performance and user experience.
- [recalled_unsure] Coinbase may have updated its compliance and security measures to adhere to new regulations or to enhance fraud prevention. (2018). Why related: Changes in technology and scripts could be part of a broader effort to improve security and compliance, which often involves updating backend and frontend technologies.

### Q3: non-company explanations the model recalls (UNVERIFIED)

Model's note on its knowledge: I do not have specific knowledge about the exact changes made to coinbase.com during the period from 2018-01 to 2018-12. However, I can provide general insights about browser, regulatory, and industry-wide developments that could have influenced website changes during this time.
- [recalled_confident] Google Chrome and other major browsers continued to phase out support for certain web technologies, such as the removal of support for NPAPI plugins (which was already in progress but had implications for web developers). (2018). Why related: The removal of support for NPAPI plugins and other deprecated technologies could have prompted websites to update their scripts and dependencies to ensure compatibility with modern browsers.
- [recalled_confident] The General Data Protection Regulation (GDPR) came into effect in May 2018, which had a significant impact on how websites handle user data and privacy. (2018-05). Why related: GDPR compliance might have led to the adoption of new technologies like Google Tag Manager for better data management and tracking, while older technologies like RequireJS might have been phased out due to concerns over data privacy and consent.
- [recalled_confident] There was a growing trend towards using front-end frameworks and libraries like jQuery for simplifying web development and improving user experience. (2018). Why related: The adoption of jQuery and other front-end tools could have been driven by the need for more efficient and user-friendly web development practices.
- To separate company-specific from industry-wide: To determine whether the changes observed on coinbase.com were company-specific or industry-wide, one could analyze similar changes across multiple unrelated websites during the same period.

### How to verify

- search: `"Coinbase" press release 2018`
- search: `"coinbase.com" new website OR redesign OR relaunch 2018`
- search: `"Coinbase" engineering blog platform migration 2018`
- search: `"Coinbase" launches OR announces new 2018`
- search: `"Coinbase" acquisition OR partnership 2018`
- primary sources: the company's newsroom and engineering blog, Wayback captures of those pages, app-store release notes, and (for public companies) filings.

## coinbase.com: 2019-12 (interval 2019-01 to 2019-12)

Reliability: **normal**. 

### Deterministic evidence

- new scripts: 5; scripts no longer present: 4
  - new: `assets.coinbase.com/assets/vendors~main-{h}.chunk.js` (682 KB) categories: audio,canvas,cpu,dnt,dpr,language,media_devices,memory,mimetypes,platform,plugins,screen,timezone,touch,webdriver,webgl header: /*! For license information please see vendors~main-5980ba757d1b646554fe.chunk.js.LICENSE */
  - new: `assets.coinbase.com/assets/main-{h}.chunk.js` (221 KB) categories: cpu,dpr,language,platform,plugins,screen,timezone
  - new: `assets.coinbase.com/assets/react-{h}.chunk.js` (145 KB) header: /*! For license information please see react-5e48b776c2301d59271a.chunk.js.LICENSE */
  - new: `assets.coinbase.com/assets/polyfill-{h}.chunk.js` (129 KB)
  - new: `assets.coinbase.com/assets/webpack-runtime-{h}.js` (20 KB)
  - gone: `www2.coinbase.com/static/js/bundle.{h}.js` (3148 KB)
  - gone: `www.googletagmanager.com/gtag/js` (94 KB)
  - gone: `www.googleadservices.com/pagead/conversion.js` (25 KB)
  - gone: `www.coinbase.com/assets/vendor/ada.{h}.js` (10 KB)
- technology markers appeared: none; disappeared: jquery
- vendor evidence changes: FingerprintJS None->sdk_code
- change events at this boundary: lineage_first_seen_with_signals x2

### Q1: evidence-only interpretation (model: qwen2.5:14b)

**build_toolchain_change**, confidence high (agreement 1.0 over 1 run(s))
- Supporting: new_lineage_fraction: 1.0, indicating all scripts in the new snapshot are new
- Supporting: new_scripts include webpack-runtime-{h}.js and several chunk files with signal categories
- Supporting: scripts_no_longer_present include bundle.js and other specific scripts
- Supporting: technology_markers show webpack runtime present in both snapshots but with different counts
- Contradicting / missing: no clear evidence of a front_end_replatform or library_upgrade
- Contradicting / missing: vendor_service_added or vendor_service_removed are not supported by the evidence

### Q2: company developments the model recalls (UNVERIFIED)

Model's note on its knowledge: I do not have specific information about the exact technical changes or developments that occurred at Coinbase within the specified time window. However, I can provide general information about significant events that might have occurred around that time.
- [recalled_unsure] Coinbase introduced new privacy features and updated its user interface to enhance user experience. (2019). Why related: The introduction of new privacy features and UI updates could explain the changes in vendor evidence and the disappearance of certain technologies.
- [guess] Coinbase possibly migrated to a new technology stack or updated its existing one, which could have led to the removal of jQuery and the introduction of new scripts. (2019). Why related: A technology stack update would explain the removal of jQuery and the introduction of new scripts and vendor evidence.

### Q3: non-company explanations the model recalls (UNVERIFIED)

Model's note on its knowledge: I do not have specific knowledge about the exact changes made to coinbase.com during the period from 2019-01 to 2019-12. However, I can provide general developments that could have influenced many websites during this time.
- [recalled_confident] Introduction of stricter privacy regulations such as the California Consumer Privacy Act (CCPA) and the General Data Protection Regulation (GDPR) enforcement in Europe. (2019). Why related: These regulations could have prompted websites to change their third-party scripts and technologies to comply with new privacy standards.
- [recalled_confident] Shift towards privacy-focused features in major browsers like Chrome and Firefox, including the deprecation of third-party cookies and the introduction of privacy APIs. (2019). Why related: Browsers' privacy features could have influenced websites to adopt new technologies and scripts that are more privacy-friendly.
- [recalled_confident] Changes in third-party vendor products and their distribution, such as updates to FingerprintJS to comply with privacy regulations. (2019). Why related: Third-party vendors often update their products to comply with new regulations and privacy standards, which can affect how websites integrate these tools.
- To separate company-specific from industry-wide: Checking if other websites in the same period also removed jQuery and changed their third-party scripts would indicate whether this is a company-specific change or an industry-wide trend.

### How to verify

- search: `"Coinbase" press release 2019`
- search: `"coinbase.com" new website OR redesign OR relaunch 2019`
- search: `"Coinbase" engineering blog platform migration 2019`
- search: `"Coinbase" launches OR announces new 2019`
- search: `"Coinbase" acquisition OR partnership 2019`
- primary sources: the company's newsroom and engineering blog, Wayback captures of those pages, app-store release notes, and (for public companies) filings.

## coinbase.com: 2022-12 (interval 2022-01 to 2022-12)

Reliability: **low**. The crawler fetched only the first ~10 scripts in page order at these snapshots. A reordered or grown page can make old scripts look new, so this fraction may reflect page order, not a real change.

### Deterministic evidence

- new scripts: 8; scripts no longer present: 6
  - new: `assets.coinbase.com/assets/cds-{h}.js` (674 KB) categories: key_listener,mouse_listener
  - new: `assets.coinbase.com/assets/vendorsdatalayer-{h}.js` (258 KB)
  - new: `assets.coinbase.com/assets/react-{h}.js` (142 KB) header: /*! For license information please see react-4af63da99d3f77f7fbd1.js.LICENSE.txt */
  - new: `assets.coinbase.com/assets/persistedqueries-{h}.js` (93 KB)
  - new: `assets.coinbase.com/assets/cbcomponents-{h}.js` (70 KB)
  - new: `assets.coinbase.com/assets/instantapihooks-{h}.js` (40 KB) categories: connection
  - new: `assets.coinbase.com/assets/cbcookiemanager-{h}.js` (32 KB)
  - new: `assets.coinbase.com/assets/vendorcontentful-{h}.js` (31 KB) categories: platform
  - gone: `assets.coinbase.com/assets/vendors~main-{h}.chunk.js` (388 KB)
  - gone: `assets.coinbase.com/assets/cds-{h}.chunk.js` (284 KB)
  - gone: `assets.coinbase.com/assets/vendorsdatalayer-{h}.chunk.js` (271 KB)
  - gone: `assets.coinbase.com/assets/vendorsreact-{h}.chunk.js` (154 KB)
  - gone: `assets.coinbase.com/assets/main-{h}.chunk.js` (107 KB)
- technology markers appeared: none; disappeared: google analytics / gtag, optimizely
- change events at this boundary: lineage_first_seen_with_signals x3

### Q1: evidence-only interpretation (model: qwen2.5:14b)

**vendor_service_removed**, confidence medium (agreement 1.0 over 1 run(s))
- Supporting: disappeared: google analytics / gtag
- Supporting: disappeared: optimizely
- Contradicting / missing: new_lineage_fraction: 0.8 suggests a significant change, but does not specify the nature of the change
- possible measurement artifact: The crawler fetched only the first ~10 scripts in page order, which may not reflect a real change.

### Q2: company developments the model recalls (UNVERIFIED)

Model's note on its knowledge: I do not have specific information about the exact technical changes or developments that occurred on Coinbase's website during the specified period. However, I can provide general information about significant events that might be relevant.
- [recalled_confident] Coinbase launched its NFT marketplace in August 2021, but it could have had implications for the website's technical stack in 2022. (2021-08). Why related: The launch of a new product might have necessitated changes to the website's infrastructure and analytics tools.
- [recalled_unsure] Coinbase introduced a new feature called 'Coinbase Pay' in 2022, which allows users to buy and sell cryptocurrencies directly from their bank accounts. (2022). Why related: The introduction of new features often requires updates to the website's technical stack, including analytics and tracking tools.
- [recalled_unsure] Coinbase made changes to its privacy policy and terms of service in 2022, which could have affected the use of certain analytics tools. (2022). Why related: Compliance changes might have led to the removal of certain analytics tools like Google Analytics and Optimizely.

### Q3: non-company explanations the model recalls (UNVERIFIED)

Model's note on its knowledge: I do not have specific knowledge about the exact changes made to Coinbase's website during the specified period. However, I can provide general developments that could have influenced many websites during this time.
- [recalled_confident] Increased focus on privacy and data protection regulations such as GDPR and CCPA. (2022). Why related: These regulations may have prompted websites to remove or modify third-party scripts like Google Analytics and Optimizely to comply with stricter privacy requirements.
- [recalled_confident] Shift towards privacy-focused features in major browsers. (2022). Why related: Browsers like Chrome and Firefox have been implementing privacy features that restrict third-party cookies and tracking, which could have led to the removal of scripts like Google Analytics.
- [recalled_unsure] Changes in third-party vendor products or their distribution. (2022). Why related: Third-party vendors might have updated their services or deprecated certain features, leading to the removal of scripts like Google Analytics and Optimizely.
- [recalled_unsure] Shift towards more modern front-end tooling and frameworks. (2022). Why related: The adoption of newer front-end technologies and frameworks might have led to the removal of older scripts and the addition of new ones.
- To separate company-specific from industry-wide: Checking if other websites in the same period have similar changes in third-party scripts would indicate if this is an industry-wide trend.

### How to verify

- search: `"Coinbase" press release 2022`
- search: `"coinbase.com" new website OR redesign OR relaunch 2022`
- search: `"Coinbase" engineering blog platform migration 2022`
- search: `"Coinbase" launches OR announces new 2022`
- search: `"Coinbase" acquisition OR partnership 2022`
- primary sources: the company's newsroom and engineering blog, Wayback captures of those pages, app-store release notes, and (for public companies) filings.
