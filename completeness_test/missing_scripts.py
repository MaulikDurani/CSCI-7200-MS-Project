#!/usr/bin/env python3
"""
missing_scripts.py - fingerprinting scripts that a snapshot had and the same-numbered snapshot of the next year lacks.

Example run:
  python missing_scripts.py wayback-output/cnn.com 2021 2022      # snapshot 1 of 2021 vs snapshot 1 of 2022, 2 vs 2, ...
  python missing_scripts.py wayback-output/cnn.com                # every consecutive pair of years
  python missing_scripts.py wayback-output/cnn.com 2021 2022 --runs runs/cnn.com --hooks hooks.js
  python missing_scripts.py wayback-output/cnn.com 2021 2022 --saved --min-hits 2 --all-scripts
  python missing_scripts.py wayback-output/cnn.com --all-scripts --carry-forward      # also write fills for the replay

Output: missing_scripts.csv (base_year, target_year, snapshot_no, base_snapshot, target_snapshot, script, saved_in_base, evidence,
runtime_keywords, text_keywords, ran_in_base).
Snapshots of a year are numbered by date, and snapshot n of one year is compared with snapshot n of the next. If the years have different
numbers of snapshots, only the first min(n) pairs are compared (the terminal says so). A script is missing if the base snapshot lists it and
the target snapshot does not (with --saved: if the base snapshot saved its file and the target did not).
A script is a fingerprinting script if it uses at least --min-hits (default 1) of the 50 keywords in Table 4 of the FP-Radar paper (Navigator,
Battery, Network Information, Geolocation, WebGL, Performance, Page Visibility, Web Worker, GamePad, Mouse, Touch, Sensor, Clipboard).
Two kinds of evidence: text = the base snapshot's saved copy mentions the keyword; runtime (--runs runs/<domain>) = the replay of that snapshot saw the
script call that API (hooks.jsonl), which obfuscation cannot hide. evidence = runtime, text or both. --hooks hooks.js prints which keywords the hooks
can see at all; a keyword they cannot see is never reported at runtime, so "no runtime hit" is weak. A script with no saved copy and no replay is
unchecked: counted, left out of the CSV. Everyday words in Table 4 (now, copy, paste, force, focused, viewport, mapping, prerender, paint) are
skipped unless --all-keywords. Names are matched without hashes, version folders and www.
fills/ (from bfad_gaps.py --fill) holds BFAD's 2021 code, so it is used for 2021 snapshots only (--fills-year); --no-fills turns it off.
fills with reason wayback or carried_forward are never read as BFAD code.
--carry-forward: each missing script whose copy the base snapshot saved (or BFAD supplied) is written to fills/ for the target snapshot, so the replay can serve
it if that page asks for it. One hop only (year Y into year Y+1). The older copy may differ from what the later page would have loaded.
"""
import argparse, csv, hashlib, json, re, sys
from collections import defaultdict
from pathlib import Path
from urllib.parse import urlsplit

HASH = re.compile(r"(?<=[-._~])[0-9a-f]{8,}(?=[-._~]|$)|(?<=[-._~])[A-Za-z0-9_]{20,}(?=\.js|[-._~]|$)")
KEYWORDS = """chargingTime chargingchange dischargingTime deviceMemory hardwareConcurrency oscpu plugins vendorSub webdriver downlink downlinkMax rtt
altitudeAccuracy geolocation longitude watchPosition bufferData viewport webgl WEBGL_debug_renderer_info WEBGL_depth_texture WebGL2RenderingContext
domainLookupEnd domainLookupStart now paint visibilityState focused prerender applicationCache Worklet Gamepad getGamepads mapping movementX
onmousemove force ontouchstart rotationAngle touchenter AbsoluteOrientationSensor AmbientLightSensor acceleration DeviceMotionEvent illuminance
Magnetometer rotationRate copy clipboardData paste""".split()
EVERYDAY = {"now", "copy", "paste", "force", "focused", "viewport", "mapping", "prerender", "paint"}
FIELDS = ["base_year", "target_year", "snapshot_no", "base_snapshot", "target_snapshot", "script", "saved_in_base", "evidence", "runtime_keywords",
          "text_keywords", "ran_in_base"]


def norm(u):
    s = urlsplit(u.strip().strip('"'))
    p = re.sub(r"[-._~]+(?=\.)", "", re.sub(r"-(br|gzip|deflate)(?=\.js$|$)", "", HASH.sub("", s.path)))
    return s.netloc.lower().removeprefix("www.") + re.sub(r"/\d+(?:\.\d+){1,3}(?=/)", "/{v}", p)


def keyword_regex(words):
    props = "|".join(sorted((w for w in words if w[0].islower()), key=len, reverse=True))
    names = "|".join(sorted((w for w in words if w[0].isupper()), key=len, reverse=True))
    return re.compile(r"(?:(?<=[.\"'])(?:%s)|(?<![\w$])(?:%s))(?![\w$])" % (props, names))


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("site")
    ap.add_argument("base", nargs="?", type=int)
    ap.add_argument("target", nargs="?", type=int)
    ap.add_argument("--saved", action="store_true", help="present only if the script file was saved")
    ap.add_argument("--runs", help="runs/<domain> folder of the replay (year/capture/ledger.json, pass2/hooks.jsonl)")
    ap.add_argument("--pass", dest="pnum", type=int, default=2)
    ap.add_argument("--hooks", help="hooks.js, to print which keywords the hooks can see")
    ap.add_argument("--fills", help="fills folder [<site>/fills]")
    ap.add_argument("--fills-year", type=int, default=2021, help="the only year the fills apply to (BFAD's crawl year)")
    ap.add_argument("--no-fills", action="store_true")
    ap.add_argument("--min-hits", type=int, default=1, help="Table 4 keywords a script must use")
    ap.add_argument("--all-keywords", action="store_true", help="also count now, copy, paste, force, ...")
    ap.add_argument("--all-scripts", action="store_true", help="write every missing script, not only fingerprinting ones")
    ap.add_argument("--carry-forward", action="store_true", help="for every missing script whose base copy was saved, write that copy as a fill for the target snapshot (fills/, reason carried_forward)")
    ap.add_argument("--out", default="missing_scripts.csv")
    a = ap.parse_args()
    site = Path(a.site)
    words = {w for w in KEYWORDS if a.all_keywords or w not in EVERYDAY}
    rx = keyword_regex(sorted(words))
    cache, rt_cache = {}, {}

    def api_words(api):
        p = api.split(".")
        if len(p) > 1 and p[-1] in ("get", "set"):
            p = p[:-1]
        return ({p[-1]} if p[-1] in words else set()) | ({p[0]} if p[0] in words and p[0][0].isupper() else set())

    def hits(path):
        if path not in cache:
            cache[path] = set(rx.findall(path.read_text(encoding="utf-8", errors="ignore")))
        return cache[path]

    def runtime(ts):
        """(keys that ran, {key: keywords the hooks saw}) in the replay of one snapshot"""
        if ts not in rt_cache:
            ran, kw = set(), defaultdict(set)
            cd = Path(a.runs) / ts[:4] / cid[ts] if a.runs else None
            if cd and (cd / "ledger.json").exists():
                for r in json.loads((cd / "ledger.json").read_text(encoding="utf-8"))["scripts"]:
                    if r["status"] == "ran" and r["script_url"].startswith("http"):
                        ran.add(norm(r["script_url"]))
            hp = cd / ("pass%d" % a.pnum) / "hooks.jsonl" if cd else None
            krx = re.compile("|".join(re.escape(w) for w in words))
            for l in (open(hp, encoding="utf-8") if hp and hp.exists() else []):
                if krx.search(l):
                    h = json.loads(l)
                    if str(h.get("src") or "").startswith("http"):
                        kw[norm(h["src"])] |= api_words(h.get("api", ""))
            rt_cache[ts] = (ran, kw)
        return rt_cache[ts]

    if a.hooks:
        txt = Path(a.hooks).read_text(encoding="utf-8")
        apis = [x for c in ("BFAD_IDL", "BFAD_EXTRA") for m in [re.search(r"const %s = (\[.*?\]);" % c, txt, re.S)] if m for x in json.loads(m.group(1))]
        seen = {w for x in apis for w in api_words(x)}
        print("hooks.js can see %d of %d keywords; cannot see: %s" % (len(seen), len(words), " ".join(sorted(words - seen))))

    cid = {}                                            # snapshot timestamp -> capture id
    for l in open(site / "captures.jsonl", encoding="utf-8-sig"):
        if l.strip():
            c = json.loads(l)
            cid[c["timestamp"]] = c["capture_id"]
    snap = {ts: {} for ts in cid}                       # snapshot -> script key -> (url, saved file or None)
    for r in csv.DictReader(open(site / "external_scripts.csv", encoding="utf-8-sig", newline="")):
        ts, u = r["timestamp"], r["script_url"]
        if ts in snap:
            p = site / "external" / ("%s_%s.js" % (cid[ts], hashlib.sha256(u.encode()).hexdigest()[:20]))
            snap[ts].setdefault(norm(u), (u, p if p.exists() else None))

    fd = Path(a.fills) if a.fills else site / "fills"
    if not a.no_fills and (fd / "fills.jsonl").exists():
        ts_of = {v: k for k, v in cid.items()}
        new = upgraded = 0
        for l in open(fd / "fills.jsonl", encoding="utf-8"):
            r = json.loads(l) if l.strip() else None
            ts = r and ts_of.get(r["capture_id"])
            if not ts or int(ts[:4]) != a.fills_year or r.get("reason") in ("wayback", "carried_forward"):   # only BFAD's code counts here
                continue
            f = fd / Path(r["file"]).relative_to("fills")
            if not f.exists():
                continue
            cur = snap[ts].get(r["family"])
            if cur is None:
                snap[ts][r["family"]] = (r.get("live_url") or r["url"], f)
                new += 1
            elif cur[1] is None:
                snap[ts][r["family"]] = (cur[0], f)
                upgraded += 1
        print("fills: %d: %d script/snapshot entries added, %d unsaved ones now have BFAD's code" % (a.fills_year, new, upgraded))

    by_year = defaultdict(list)
    for ts in sorted(snap):
        by_year[int(ts[:4])].append(ts)
    for y in sorted(by_year):
        print("%d: %d snapshots, %d scripts listed in total, %d with a saved file" % (
            y, len(by_year[y]), sum(len(snap[t]) for t in by_year[y]), sum(p is not None for t in by_year[y] for _, p in snap[t].values())))
    ys = sorted(by_year)
    pairs = [(a.base, a.target)] if a.base and a.target else list(zip(ys, ys[1:]))
    rows, carried = [], []
    for b, t in pairs:
        if b not in by_year or t not in by_year:
            sys.exit("no snapshots in %s" % (b if b not in by_year else t))
        if len(by_year[b]) != len(by_year[t]):
            print("note: %d snapshots in %d, %d in %d; comparing the first %d" % (len(by_year[b]), b, len(by_year[t]), t, min(len(by_year[b]), len(by_year[t]))))
        present = lambda ts, k: k in snap[ts] and (snap[ts][k][1] is not None or not a.saved)
        for i, (x, y) in enumerate(zip(by_year[b], by_year[t]), 1):
            ran, rkw = runtime(x)
            n = {"both": 0, "runtime": 0, "text": 0, "no_hits": 0, "unchecked": 0}
            for k, (u, p) in sorted(snap[x].items()):
                if not present(x, k) or present(y, k):
                    continue
                if a.carry_forward and p:
                    carried.append((cid[y], k, u, p))                 # target capture, family, url, base copy
                tk = sorted(hits(p)) if p else []
                rk = sorted(rkw.get(k, ()))
                by_text, by_run = len(tk) >= a.min_hits, len(rk) >= a.min_hits
                ev = "both" if by_text and by_run else "runtime" if by_run else "text" if by_text else ""
                n[ev or ("no_hits" if p or k in ran else "unchecked")] += 1
                if a.all_scripts or ev:
                    rows.append({"base_year": b, "target_year": t, "snapshot_no": i, "base_snapshot": x, "target_snapshot": y, "script": u,
                                 "saved_in_base": p is not None, "evidence": ev, "runtime_keywords": ";".join(rk), "text_keywords": ";".join(tk), "ran_in_base": k in ran})
            print("#%d %s -> %s: %d missing: %d fingerprinting (%d both, %d runtime only, %d text only), %d no keywords, %d unchecked" %
                  (i, x[:8], y[:8], sum(n.values()), n["both"] + n["runtime"] + n["text"], n["both"], n["runtime"], n["text"], n["no_hits"], n["unchecked"]))
    if a.carry_forward:
        (fd / "files").mkdir(parents=True, exist_ok=True)
        old = [json.loads(l) for l in open(fd / "fills.jsonl", encoding="utf-8") if l.strip()] if (fd / "fills.jsonl").exists() else []
        have = {(r["capture_id"], r["family"]) for r in old}
        new = 0
        for c, k, u, p in carried:
            if (c, k) in have:                                        # BFAD, Wayback or an earlier carry already fills it
                continue
            fn = "%s_%s.js" % (c, hashlib.sha256(u.encode()).hexdigest()[:20])
            (fd / "files" / fn).write_bytes(Path(p).read_bytes())
            old.append({"capture_id": c, "url": u, "family": k, "file": "fills/files/" + fn, "reason": "carried_forward", "live_url": ""})
            have.add((c, k))
            new += 1
        with open(fd / "fills.jsonl", "w", encoding="utf-8") as f:
            f.writelines(json.dumps(r) + "\n" for r in old)
        print("carry-forward: %d fills written to %s (%d candidates already filled)" % (new, fd, len(carried) - new))
    with open(a.out, "w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=FIELDS)
        w.writeheader()
        w.writerows(rows)
    print("wrote %s (%d rows)" % (a.out, len(rows)))


if __name__ == "__main__":
    main()
