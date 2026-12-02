#!/usr/bin/env python3
"""
year_gaps.py - which scripts the previous year had (archived or filled from BFAD) that a later year's snapshots lack.
Self-contained: Python 3 only.

Example run:
  python year_gaps.py --site wayback\\cnn.com --base 2021 --target 2022 --out year_gaps_out
  python year_gaps.py --site wayback\\cnn.com --base 2021 --target 2022 --ledger runs_2022\\2022\\ledger_cnn.com.csv

Output (year_gaps_out/):
  missing_2022.csv           one row per 2022 snapshot and missing script, with the 2021 copy to serve (file, source, bytes, sha256)
  missing_2022_summary.csv   one row per 2022 snapshot: baseline size, present, missing, by confidence
Baseline = every script with bytes in the base year: files saved from the archive plus <site>/fills (from bfad_gaps.py --fill).
Scripts are matched by family (host + path with hashes and release folders removed), so a rebuilt file counts as present.
confidence: high = the target year itself shows it is expected (HTML lists it but it is unsaved, another snapshot of that year
saved it, or the ledger shows the page requested it); medium = base year only, in at least half of its snapshots or in BFAD's
live crawl; low = base year only, in fewer. Rows with source_2021 = none are listed in the target HTML but have no base copy.
"""
import argparse
import csv
import hashlib
import json
import re
import sys
from datetime import datetime
from pathlib import Path
from urllib.parse import urlsplit

HASH = re.compile(r"(?<=[-._~])[0-9a-f]{8,}(?=[-._~]|$)|(?<=[-._~])[A-Za-z0-9_]{20,}(?=\.js|[-._~]|$)")
ENC = re.compile(r"-(br|gzip|deflate)(?=\.js$|$)")


def norm(u):
    s = urlsplit(str(u or "").strip().strip('"'))
    path = ENC.sub("", HASH.sub("", s.path))
    path = re.sub(r"[-._~]+(?=\.)", "", path)
    path = re.sub(r"/\d+(?:\.\d+){1,3}(?=/)", "/{v}", path)
    return s.netloc.lower().removeprefix("www.") + path


def day(ts):
    return datetime.strptime(ts[:8], "%Y%m%d")


def captures(site):
    ext = {}
    if (site / "external_scripts.csv").exists():
        for r in csv.DictReader(open(site / "external_scripts.csv", encoding="utf-8-sig", newline="")):
            ext.setdefault(r["timestamp"], []).append(r["script_url"])
    out = []
    for l in open(site / "captures.jsonl", encoding="utf-8-sig"):
        if not l.strip():
            continue
        c = json.loads(l)
        items = []
        for u in dict.fromkeys(ext.get(c["timestamp"], [])):
            rel = "external/%s_%s.js" % (c["capture_id"], hashlib.sha256(u.encode()).hexdigest()[:20])
            items.append((u, rel if (site / rel).exists() else None))
        out.append({"id": c["capture_id"], "ts": c["timestamp"], "items": items, "domain": c.get("domain", "")})
    return sorted(out, key=lambda c: c["ts"])


def digest(path):
    b = path.read_bytes()
    return len(b), hashlib.sha256(b).hexdigest()[:12]


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("--site", required=True)
    ap.add_argument("--base", type=int, default=2021)
    ap.add_argument("--target", type=int, default=2022)
    ap.add_argument("--fills", help="fills folder [<site>/fills]")
    ap.add_argument("--bfad-date", default="20211015", help="YYYYMMDD of BFAD's crawl, the date given to fill copies")
    ap.add_argument("--ledger", action="append", default=[], help="ledger CSV of a replay of the target year (repeatable)")
    ap.add_argument("--out", default="year_gaps_out")
    a = ap.parse_args()

    site = Path(a.site)
    fills_dir = Path(a.fills) if a.fills else site / "fills"
    allc = captures(site)
    base = [c for c in allc if int(c["ts"][:4]) == a.base]
    tgt = [c for c in allc if int(c["ts"][:4]) == a.target]
    if not base or not tgt:
        sys.exit("need captures in both years: %d in %s, %d in %s" % (len(base), a.base, len(tgt), a.target))
    dom = (allc[0]["domain"] or site.name).removeprefix("www.")

    cand, saved_in = {}, {}
    for c in base:
        for u, rel in c["items"]:
            if rel:
                f = norm(u)
                cand.setdefault(f, []).append({"source": "wayback", "url": u, "file": rel, "date": day(c["ts"])})
                saved_in.setdefault(f, set()).add(c["id"])
    ids = {c["id"] for c in base}
    if (fills_dir / "fills.jsonl").exists():
        seen = set()
        for l in open(fills_dir / "fills.jsonl", encoding="utf-8"):
            r = json.loads(l) if l.strip() else None
            if r and r.get("reason") not in ("wayback", "carried_forward") and r["capture_id"] in ids and (r["family"], r["live_url"]) not in seen:
                seen.add((r["family"], r["live_url"]))
                p = fills_dir / Path(r["file"]).relative_to("fills")
                cand.setdefault(r["family"], []).append({"source": "bfad", "url": r["live_url"], "file": str(p.relative_to(site)) if p.is_relative_to(site) else str(p),
                                                         "date": day(a.bfad_date)})
    if not (fills_dir / "fills.jsonl").exists():
        print("note: no fills.jsonl in %s; baseline is archive-saved scripts only" % fills_dir)

    demanded = {}
    for lp in a.ledger:
        for r in csv.DictReader(open(lp, encoding="utf-8-sig", newline="")):
            if r["status"].startswith("not_served") and r["script_url"].startswith("http"):
                demanded[(r["capture_id"], norm(r["script_url"]))] = r["script_url"]

    sibling = {}
    for c in tgt:
        for u, rel in c["items"]:
            if rel:
                sibling.setdefault(norm(u), []).append((c["id"], c["ts"], rel))

    rows, summary = [], []
    n_base = len(base)
    for c in tgt:
        have = {norm(u) for u, rel in c["items"] if rel}
        listed = {norm(u): u for u, rel in c["items"] if not rel}
        found = {}
        for f in cand:
            if f not in have:
                found[f] = listed.get(f) or demanded.get((c["id"], f), "")
        for f, u in listed.items():
            if f not in have and f not in cand:
                found[f] = u
        for (cid, f), u in demanded.items():
            if cid == c["id"] and f not in have and f not in cand:
                found.setdefault(f, u)
        cnt = {"high": 0, "medium": 0, "low": 0}
        for f, url22 in sorted(found.items()):
            ev = []
            if f in listed:
                ev.append("listed_unsaved")
            if (c["id"], f) in demanded:
                ev.append("ledger_demanded")
            sib = [s for s in sibling.get(f, []) if s[0] != c["id"]]
            if sib:
                ev.append("sibling_saved")
            nsaved = len(saved_in.get(f, ()))
            in_bfad = any(x["source"] == "bfad" for x in cand.get(f, []))
            if ev:
                conf = "high"
            else:
                ev.append("base_only")
                conf = "medium" if (nsaved * 2 >= n_base or in_bfad) else "low"
            best = min(cand.get(f, []), key=lambda x: (abs((x["date"] - day(c["ts"])).days), x["source"] != "wayback"), default=None)
            size, sha = digest(site / best["file"]) if best and (site / best["file"]).exists() else ("", "")
            near = min(sib, key=lambda s: abs((day(s[1]) - day(c["ts"])).days)) if sib else None
            rows.append({"domain": dom, "capture_id": c["id"], "timestamp": c["ts"], "family": f, "evidence": ";".join(ev), "confidence": conf,
                         "url_target_year": url22, "source_base": best["source"] if best else "none", "url_base": best["url"] if best else "",
                         "date_base": best["date"].strftime("%Y%m%d") if best else "",
                         "days_apart": abs((best["date"] - day(c["ts"])).days) if best else "",
                         "file_base": best["file"] if best else "", "bytes_base": size, "sha256_base": sha,
                         "base_snapshots_saved": "%d/%d" % (nsaved, n_base), "in_bfad_live": in_bfad,
                         "sibling_target_file": near[2] if near else "",
                         "sibling_days_apart": abs((day(near[1]) - day(c["ts"])).days) if near else ""})
            cnt[conf] += 1
        summary.append({"domain": dom, "capture_id": c["id"], "timestamp": c["ts"], "baseline_scripts": len(cand),
                        "present_in_snapshot": len(have & set(cand)), "missing": len(found), **cnt,
                        "missing_without_base_copy": sum(1 for f in found if f not in cand)})

    out = Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    for name, data in ((("missing_%d.csv" % a.target), rows), (("missing_%d_summary.csv" % a.target), summary)):
        if data:
            with open(out / name, "w", encoding="utf-8", newline="") as f:
                w = csv.DictWriter(f, fieldnames=list(data[0]))
                w.writeheader()
                w.writerows(data)
    print("%s: baseline %d scripts from %d snapshots of %d (%d from BFAD fills)" % (dom, len(cand), n_base, a.base,
          sum(1 for v in cand.values() if any(x["source"] == "bfad" for x in v) and not any(x["source"] == "wayback" for x in v))))
    print("%-15s %9s %8s %8s | %5s %7s %4s | %s" % ("%d snapshot" % a.target, "baseline", "present", "missing", "high", "medium", "low", "no base copy"))
    for s in summary:
        print("%-15s %9d %8d %8d | %5d %7d %4d | %d" % (s["timestamp"], s["baseline_scripts"], s["present_in_snapshot"], s["missing"], s["high"],
              s["medium"], s["low"], s["missing_without_base_copy"]))
    print("%d distinct scripts missing in at least one %d snapshot; wrote %s" % (len({r["family"] for r in rows}), a.target, out))


if __name__ == "__main__":
    main()
