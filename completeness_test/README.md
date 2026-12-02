# Completeness test (BFAD 2021 baseline)

How much of what pages loaded do the Wayback snapshots hold, and can the gaps be filled? Run from the project root with `pipeline.sh` (steps `bfad`, `missing`, `lookup`), or each script alone.

| Script | What it does | Needs |
|---|---|---|
| `bfad_gaps.py gaps` | BFAD's 2021 live scripts vs a domain's snapshots; `--fill` writes BFAD's code into `<domain>/fills/` | Postgres (`--live-jsonl` instead of the database) |
| `bfad_gaps.py hooks` | which APIs BFAD's scripts use that `hooks.js` cannot see; `--apply` adds them to `../dynamic_analysis/src/hooks.js` | Postgres, playwright |
| `bfad_coverage.py` | per snapshot of 2022-2025: coverage before and after filling from the 2021 baseline | a domain folder with fills |
| `year_gaps.py` | base year vs target year gap list, by confidence | a domain folder |
| `missing_scripts.py` | scripts that vanished from the next year's snapshot (Table 4 keywords); `--carry-forward` writes them as fills | a domain folder |
| `wayback_lookup.py` | fetch scripts from the Wayback Machine; a domain folder as input looks up every listed-but-unsaved script; found copies go to `<domain>/fills/` | internet |

All three fill sources (`bfad_gaps.py --fill`, `missing_scripts.py --carry-forward`, `wayback_lookup.py`) write to `<domain>/fills/fills.jsonl`, which `replay.py --fills` serves. Order: BFAD first (it rewrites the fills of the captures it fills), then carry-forward, then Wayback.
Each script is standalone: no imports between them. Postgres settings are the `DSN` line at the top of `bfad_gaps.py`.
