# Entity data

- `domain_entity.json` -- registered domain -> owning organisation (displayName), flattened from DuckDuckGo Tracker Radar
  `build-data/generated/entity_map.json` (https://github.com/duckduckgo/tracker-radar), CC BY-NC-SA 4.0.
- `fp_vendors.json` -- fingerprinting / anti-fraud vendor domains, copied from v1 (Disconnect lists and Tracker Radar, both CC BY-NC-SA 4.0;
  see `sources` inside the file).
- `owners_extra.json` -- our own same-owner additions.

Non-commercial research use with attribution; the derived CSVs inherit the share-alike condition.
A domain missing from every file is treated as its own organisation (org = the registered domain), so it is third party to the site.
