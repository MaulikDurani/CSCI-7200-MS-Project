#!/usr/bin/env python3
"""
run_wayback_lookup.py -- run wayback_lookup.py on every domain folder inside a wayback output folder. Same on Windows, macOS and Linux.

Example run (from the project root):
    python completeness_test_BFAD/run_wayback_lookup.py wayback-output-data/wayback-top100 --workers 50 --worker-delay 5 --delay 1
    python completeness_test_BFAD/run_wayback_lookup.py wayback_output_3 --years 2016-2020 --out completeness_test_BFAD/output/wayback_3
    python completeness_test_BFAD/run_wayback_lookup.py wayback_output_3 --missing-dir completeness_test_BFAD/output/missing_scripts
    python completeness_test_BFAD/run_wayback_lookup.py wayback_output_3 -n                  # list the domains and commands, run nothing

Every folder one level below the input folder that holds a captures.jsonl is a domain; its name is the domain (cnn.com).
For each domain it looks up the scripts the snapshots' HTML listed but did not save, and writes the copies it finds to <domain>/fills/.
--missing-dir FOLDER also looks up, per domain, the scripts in FOLDER/<domain>.csv (what run_missing_scripts.py writes) that are still unfilled.
--out FOLDER sets where the results go: FOLDER/<domain>/ (and FOLDER/<domain>/missing/); default completeness_test_BFAD/output/wayback_lookup/.
Everything else (--workers, --delay, --worker-delay, --cooldown, --years, --window-days, ...) goes to wayback_lookup.py.
Domains run one after another: each run already has its own workers and rate limit, and running domains side by side would multiply the request rate.
A domain that fails is reported and the others still run; the exit code is 1 if any failed. It runs with the Python that runs this file.
"""
import subprocess
import sys
from pathlib import Path


def take(rest, flag, default):
    """Remove `flag VALUE` from rest and return VALUE (or default)."""
    if flag not in rest:
        return default
    i = rest.index(flag)
    v = rest[i + 1]
    del rest[i:i + 2]
    return v


def main():
    args = sys.argv[1:]
    if not args or not Path(args[0]).is_dir():
        print(__doc__.strip())
        return 1
    folder, rest = Path(args[0]), args[1:]
    dry = "-n" in rest
    rest = [x for x in rest if x != "-n"]
    out = Path(take(rest, "--out", Path(__file__).resolve().parent / "output" / "wayback_lookup"))
    missing_dir = take(rest, "--missing-dir", None)
    domains = sorted(d for d in folder.iterdir() if d.is_dir() and (d / "captures.jsonl").is_file())
    if not domains:
        print("no domain folders with captures.jsonl under %s" % folder)
        return 1
    print("%d domains in %s: %s" % (len(domains), folder, " ".join(d.name for d in domains)))
    script = str(Path(__file__).resolve().parent / "wayback_lookup.py")
    failed = []
    for n, d in enumerate(domains, 1):
        cmds = [[sys.executable, script, str(d)] + rest + ["--out", str(out / d.name)]]
        csv = Path(missing_dir) / (d.name + ".csv") if missing_dir else None
        if csv and csv.is_file():
            cmds.append([sys.executable, script, str(csv), "--to-fills", str(d)] + rest + ["--out", str(out / d.name / "missing")])
        elif csv:
            print("    %s not found, the missing-scripts lookup is skipped for %s" % (csv, d.name))
        print("\n[%d/%d] %s" % (n, len(domains), d.name))
        ok = True
        for cmd in cmds:
            print("+ " + " ".join(cmd))
            if not dry and ok:
                (out / d.name).mkdir(parents=True, exist_ok=True)
                ok = subprocess.call(cmd) == 0
        if not ok:
            failed.append(d.name)
    if failed:
        print("\nfailed: %s" % " ".join(failed))
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())