#!/usr/bin/env python3
"""
run_missing_scripts.py -- run missing_scripts.py on every domain folder inside a wayback output folder. Same on Windows, macOS and Linux.

Example run (from the project root):
    python completeness_test_BFAD/run_missing_scripts.py wayback-output-data/wayback-top100 --all-scripts --carry-forward
    python completeness_test_BFAD/run_missing_scripts.py wayback_output_3 --all-scripts --carry-forward --out completeness_test_BFAD/output/missing_3
    python completeness_test_BFAD/run_missing_scripts.py wayback_output_3 2021 2022 --all-scripts      # one year pair
    python completeness_test_BFAD/run_missing_scripts.py wayback_output_3 -n                          # list the domains and commands, run nothing

Every folder one level below the input folder that holds a captures.jsonl is a domain; its name is the domain (cnn.com).
Everything after the folder goes to missing_scripts.py (--all-scripts, --carry-forward, --saved, --min-hits, a year pair, ...), except --out FOLDER,
which sets where the per-domain CSVs go. A domain that fails is reported and the others still run; the exit code is 1 if any failed.
It runs with the Python that runs this file.
Output: <out>/<domain>.csv for each domain, in completeness_test_BFAD/output/missing_scripts/ unless --out is given;
with --carry-forward the carried copies are also written to <domain>/fills/.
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
    out = Path(__file__).resolve().parent / "output" / "missing_scripts"
    if "--out" in rest:
        i = rest.index("--out")
        out = Path(rest[i + 1])
        del rest[i:i + 2]
    domains = sorted(d for d in folder.iterdir() if d.is_dir() and (d / "captures.jsonl").is_file())
    if not domains:
        print("no domain folders with captures.jsonl under %s" % folder)
        return 1
    print("%d domains in %s: %s" % (len(domains), folder, " ".join(d.name for d in domains)))
    script = str(Path(__file__).resolve().parent / "missing_scripts.py")
    failed = []
    for n, d in enumerate(domains, 1):
        cmd = [sys.executable, script, str(d)] + rest + ["--out", str(out / (d.name + ".csv"))]
        print("\n[%d/%d] %s\n+ %s" % (n, len(domains), d.name, " ".join(cmd)))
        if dry:
            continue
        out.mkdir(parents=True, exist_ok=True)
        if subprocess.call(cmd) != 0:
            failed.append(d.name)
    if failed:
        print("\nfailed: %s" % " ".join(failed))
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())