#!/usr/bin/env python3
"""
run_bfad_gaps.py -- run bfad_gaps.py gaps on every domain folder inside a wayback output folder. Same on Windows, macOS and Linux.

Example run (from the project root):
    python completeness_test_BFAD/run_bfad_gaps.py wayback-output-data/wayback-top100
    python completeness_test_BFAD/run_bfad_gaps.py wayback-output-data/wayback-top100 --fill
    python completeness_test_BFAD/run_bfad_gaps.py wayback_output_3 --fill --out completeness_test_BFAD/output/gaps_3
    python completeness_test_BFAD/run_bfad_gaps.py wayback_output_3 -n        # list the domains and the command, run nothing

Every folder one level below the input folder that holds a captures.jsonl is a domain; its name is the domain (cnn.com).
Everything after the folder goes to bfad_gaps.py gaps (--fill, --year, --out, --live-jsonl, ...); the year is 2021 unless you pass --year.
It runs with the Python that runs this file, so psycopg2 only has to be installed there.
Output: completeness_test_BFAD/output/gaps/ unless --out is given; with --fill, BFAD's code is also written to <domain>/fills/.
"""
import subprocess
import sys
from pathlib import Path


def main():
    args = sys.argv[1:]
    if not args or not Path(args[0]).is_dir():
        print(__doc__.strip())
        return 1
    folder, rest = Path(args[0]), args[1:]
    dry = "-n" in rest
    rest = [x for x in rest if x != "-n"]
    domains = sorted(d for d in folder.iterdir() if d.is_dir() and (d / "captures.jsonl").is_file())
    if not domains:
        print("no domain folders with captures.jsonl under %s" % folder)
        return 1
    print("%d domains in %s: %s" % (len(domains), folder, " ".join(d.name for d in domains)))
    cmd = [sys.executable, str(Path(__file__).resolve().parent / "bfad_gaps.py"), "gaps"]
    for d in domains:
        cmd += ["--site", str(d)]
    cmd += ["--year", "2021"] + rest
    print("+ " + " ".join(cmd))
    return 0 if dry else subprocess.call(cmd)


if __name__ == "__main__":
    sys.exit(main())