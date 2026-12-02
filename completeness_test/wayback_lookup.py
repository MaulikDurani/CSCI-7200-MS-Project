#!/usr/bin/env python3
"""
wayback_lookup.py - look up scripts in the Wayback Machine and download the copy closest to a snapshot's date. Python 3 only.

Example run:
  python completeness_test_BFAD/wayback_lookup.py completeness_test_BFAD/output/bfad_coverage/unfilled.csv
  python completeness_test_BFAD/wayback_lookup.py completeness_test_BFAD/output/missing_scripts.csv --workers 4 --window-days 180
  python completeness_test_BFAD/wayback_lookup.py wayback-output-data/wayback-top100/cnn.com --years 2016-2020      # a site folder: every script a snapshot's HTML listed but did not save

Input: a site folder (wayback-output/<domain>), or a CSV with a `script` column (URL) and a date column: `snapshot` (unfilled.csv) or `target_snapshot` (missing_scripts.csv), YYYYMMDDhhmmss.
With a site folder the input is built from external_scripts.csv: one row (year, snapshot, page_url, script) for each listed script whose file is not in external/.
Output (completeness_test_BFAD/output/wayback_found/): wayback_found.csv = the input rows plus status, matched_url, capture, days_from_snapshot, archive_url, file, bytes, sha256, error;
files/<snapshot>_<sha256(url)[:20]>.js. status: found (a capture within --window-days of the snapshot), found_far (only a capture further away),
not_found (the Wayback Machine has no 200 capture of that exact URL, or its search answers 404 for it: the error column says which), not_js (the capture is an HTML page, not a script), fetch_failed (see the error column: the URL that gave a 404, or the exception).
If a capture cannot be downloaded (404, 403, 410) or is an HTML page, the next-nearest one is tried (--captures, 3), then the same URL without its query string.
The CDX API matches the exact URL, ignoring scheme and www.; if the URL has a query string and nothing is found, it is tried without it.
Scripts that moved or were renamed are not searched for: they come out as not_found.
--to-fills SITE (automatic with a site folder): rows whose snapshot already has a fill for that script are skipped, and each `found` copy is written to SITE/fills/
with reason wayback (found_far copies are not), where replay.py --fills serves it. Safe to rerun: existing fills are never overwritten.
Runs up to 50 lookups at once (--workers, default 8). Three limits work together:
  --delay         minimum gap between ANY two requests across all workers: the real cap on the request rate (1 / delay per second);
  --worker-delay  how long each worker rests after a lookup (a lookup is 2 requests or more);
  --cooldown      after one 429 every worker pauses this long.
Throughput is whichever limit is lowest: with --delay 5 the whole run makes one request per 5 s, however many workers there are; more workers only
help when --delay is small enough to let them overlap their waiting. Server errors are retried with a growing pause. If you see many retries, 429s
or fetch_failed, lower --workers or raise --delay.
"""
import argparse, csv, hashlib, json, re, shutil, sys, threading, time, urllib.error, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timedelta
from pathlib import Path

OUTPUT = Path(__file__).resolve().parent / "output"           # default place for results

HASH = re.compile(r"(?<=[-._~])[0-9a-f]{8,}(?=[-._~]|$)|(?<=[-._~])[A-Za-z0-9_]{20,}(?=\.js|[-._~]|$)")
WEB = "https://web.archive.org"
MAX_WORKERS = 50


class Throttle:
    def __init__(self, gap, cooldown=60.0):
        self.gap, self.cooldown, self.next, self.lock = gap, cooldown, 0.0, threading.Lock()

    def pause(self):
        """The server said 429: hold every worker for the cool-down, not just the one that saw it."""
        with self.lock:
            until = time.monotonic() + self.cooldown
            if until > self.next:
                print("    HTTP 429: all workers pause %ds" % self.cooldown, flush=True)
            self.next = max(self.next, until)

    def wait(self):
        with self.lock:
            now = time.monotonic()
            start = max(now, self.next)
            self.next = start + self.gap
        time.sleep(max(0.0, start - now))


def get(url, throttle, tries=5):
    for i in range(tries):
        throttle.wait()
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "wayback_lookup/1.0 (research script)"})
            with urllib.request.urlopen(req, timeout=90) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code == 429:
                throttle.pause()
            if e.code in (429, 500, 502, 503, 504) and i < tries - 1:
                if e.code != 429:
                    time.sleep(3 * 2 ** i)
                continue
            raise
        except (urllib.error.URLError, ConnectionError, TimeoutError):
            if i == tries - 1:
                raise
            time.sleep(3 * 2 ** i)


def cdx(base, throttle, url, lo=None, hi=None, collapse=False):
    p = [("url", url), ("output", "json"), ("fl", "timestamp,original,statuscode,digest"), ("filter", "statuscode:200"), ("limit", 2000)]
    if lo:
        p += [("from", lo), ("to", hi)]
    if collapse:
        p.append(("collapse", "digest"))
    body = get(base + "/cdx/search/cdx?" + urllib.parse.urlencode(p), throttle).decode("utf-8", "replace").strip()
    rows = json.loads(body) if body else []
    return [dict(zip(rows[0], r)) for r in rows[1:]]


def day(ts):
    return datetime.strptime(ts[:8], "%Y%m%d")


def norm(u):
    """Same family key as the other scripts: host without www., path without hashes, encodings and version folders."""
    s = urllib.parse.urlsplit(u.strip().strip('"'))
    p = re.sub(r"[-._~]+(?=\.)", "", re.sub(r"-(br|gzip|deflate)(?=\.js$|$)", "", HASH.sub("", s.path)))
    return s.netloc.lower().removeprefix("www.") + re.sub(r"/\d+(?:\.\d+){1,3}(?=/)", "/{v}", p)


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("input")
    ap.add_argument("--workers", type=int, default=MAX_WORKERS, help="parallel lookups, at most %d" % MAX_WORKERS)
    ap.add_argument("--window-days", type=int, default=365)
    ap.add_argument("--delay", type=float, default=0.25, help="minimum seconds between any two requests, across all workers")
    ap.add_argument("--captures", type=int, default=3, help="captures to try per URL, nearest first, when one cannot be downloaded [3]")
    ap.add_argument("--worker-delay", type=float, default=0.0, help="seconds each worker rests after finishing a lookup [0]")
    ap.add_argument("--cooldown", type=float, default=60.0, help="seconds every worker pauses after a 429 [60]")
    ap.add_argument("--to-fills", metavar="SITE", help="site folder [the input, when it is a folder]: skip scripts its fills/ already covers, and write found copies "
                    "there (reason wayback) so the replay can serve them")
    ap.add_argument("--years", default="2016-2025", help="with a site folder: years to cover, 2016-2020 or 2016,2018 [2016-2025]")
    ap.add_argument("--date", help="YYYYMMDD to use when the input has no date column")
    ap.add_argument("--out", default=str(OUTPUT / "wayback_found"))
    ap.add_argument("--cdx-base", default=WEB)
    ap.add_argument("--web-base", default=WEB)
    a = ap.parse_args()

    if Path(a.input).is_dir():
        site = Path(a.input)
        a.to_fills = a.to_fills or a.input
        yrs = {y for p in a.years.split(",") for y in range(int(p.split("-")[0]), int(p.split("-")[-1]) + 1)}
        cid = {}
        for l in open(site / "captures.jsonl", encoding="utf-8-sig"):
            if l.strip():
                c = json.loads(l)
                cid[c["timestamp"]] = c
        rows, seen = [], set()
        for r in csv.DictReader(open(site / "external_scripts.csv", encoding="utf-8-sig", newline="")):
            c = cid.get(r["timestamp"])
            if not c or int(r["timestamp"][:4]) not in yrs or (r["timestamp"], r["script_url"]) in seen:
                continue
            seen.add((r["timestamp"], r["script_url"]))
            if not (site / "external" / ("%s_%s.js" % (c["capture_id"], hashlib.sha256(r["script_url"].encode()).hexdigest()[:20]))).exists():
                rows.append({"year": r["timestamp"][:4], "snapshot": r["timestamp"], "page_url": c["url"], "script": r["script_url"]})
        print("%d listed scripts without a saved file in %d snapshots" % (len(rows), len({r["snapshot"] for r in rows})))
    else:
        rows = list(csv.DictReader(open(a.input, encoding="utf-8-sig", newline="")))
    col = next((c for c in ("snapshot", "target_snapshot") if rows and c in rows[0]), None)
    if rows and ("script" not in rows[0] or not (col or a.date)):
        sys.exit("need a CSV with a script column and a snapshot/target_snapshot column (or pass --date)")
    fs, cid = (Path(a.to_fills), {}) if a.to_fills else (None, {})
    if fs:
        if rows and not col:
            sys.exit("--to-fills needs the snapshot or target_snapshot column")
        for l in open(fs / "captures.jsonl", encoding="utf-8-sig"):
            if l.strip():
                c = json.loads(l)
                cid[c["timestamp"]] = c["capture_id"]
        have = set()
        if (fs / "fills" / "fills.jsonl").exists():
            have = {(r["capture_id"], r["family"]) for r in (json.loads(l) for l in open(fs / "fills" / "fills.jsonl", encoding="utf-8") if l.strip())}
        n0 = len(rows)
        rows = [r for r in rows if (cid.get(r[col]), norm(r["script"])) not in have]
        print("%d of %d rows already have a fill and are skipped" % (n0 - len(rows), n0))
    if not rows:
        print("nothing to look up")
        return
    out = Path(a.out)
    (out / "files").mkdir(parents=True, exist_ok=True)
    throttle, memo = Throttle(a.delay, a.cooldown), {}

    def lookup(url, snap):
        target = snap[:8]
        t0, w = day(target), timedelta(days=a.window_days)
        new = {"status": "not_found", "matched_url": "", "capture": "", "days_from_snapshot": "", "archive_url": "", "file": "", "bytes": "", "sha256": "", "error": ""}
        refused = False
        try:
            for u in [url] + ([url.split("?")[0]] if "?" in url else []):   # the exact URL, then without its query string (?ver=...)
                if (u, target) not in memo:
                    try:
                        near = cdx(a.cdx_base, throttle, u, (t0 - w).strftime("%Y%m%d"), (t0 + w).strftime("%Y%m%d"))
                        memo[(u, target)] = (near, "found") if near else (cdx(a.cdx_base, throttle, u, collapse=True), "found_far")
                    except urllib.error.HTTPError as e:
                        if e.code != 404:
                            raise
                        memo[(u, target)] = ([], "")                    # the search itself answers 404: the archive refuses queries for this URL
                        refused = True
                caps, status = memo[(u, target)]
                for c in sorted(caps, key=lambda x: (abs((day(x["timestamp"]) - t0).days), x["timestamp"]))[:a.captures]:   # nearest first
                    arch = "%s/web/%sid_/%s" % (a.web_base, c["timestamp"], c["original"])
                    try:
                        body = get(arch, throttle)
                    except urllib.error.HTTPError as e:
                        if e.code in (403, 404, 410):                  # listed but not downloadable: try the next capture
                            new["error"] = "HTTP %d for %s" % (e.code, arch)
                            continue
                        raise
                    info = dict(matched_url=u, capture=c["timestamp"], days_from_snapshot=abs((day(c["timestamp"]) - t0).days), archive_url=arch)
                    if not body.strip() or (body.lstrip()[:1] == b"<" and b"<html" in body[:2000].lower()):
                        new.update(status="not_js", **info)             # an HTML page, not a script: try the next capture
                        continue
                    f = out / "files" / ("%s_%s.js" % (snap[:14], hashlib.sha256(url.encode()).hexdigest()[:20]))
                    f.write_bytes(body)
                    new.update(status=status, error="", file=str(f), bytes=len(body), sha256=hashlib.sha256(body).hexdigest()[:12], **info)
                    return done_lookup(new)
            if new["status"] == "not_found" and new["error"]:          # captures were listed but none could be downloaded
                new["status"] = "fetch_failed"
            elif new["status"] == "not_found" and refused:
                new["error"] = "CDX search answered 404: the archive refuses queries for this URL or host"
        except Exception as e:                                       # noqa: BLE001
            new["status"] = "fetch_failed"
            new["error"] = "%s: %s%s" % (type(e).__name__, e, (" for " + e.url) if getattr(e, "url", None) else "")   # which request failed
        return done_lookup(new)

    def done_lookup(new):
        time.sleep(a.worker_delay)                                    # this worker rests before it takes the next lookup
        return new

    keys = list(dict.fromkeys((r["script"], (r[col] if col else a.date)) for r in rows))    # each script/snapshot is looked up once
    done, n = {}, 0
    with ThreadPoolExecutor(max_workers=max(1, min(a.workers, MAX_WORKERS))) as ex:
        futs = {ex.submit(lookup, u, s): (u, s) for u, s in keys}
        for fu in as_completed(futs):
            k = futs[fu]
            done[k] = fu.result()
            n += 1
            d = done[k]
            print("[%d/%d] %-11s %s%s" % (n, len(keys), d["status"], k[0], ("  (capture %s, %s days)" % (d["capture"], d["days_from_snapshot"])) if d["capture"] else
                                          ("  " + d["error"]) if d["status"] == "fetch_failed" else ""))
    res = [{**r, **done[(r["script"], r[col] if col else a.date)]} for r in rows]
    if fs:
        (fs / "fills" / "files").mkdir(parents=True, exist_ok=True)
        old = [json.loads(l) for l in open(fs / "fills" / "fills.jsonl", encoding="utf-8") if l.strip()] if (fs / "fills" / "fills.jsonl").exists() else []
        have, new = {(r["capture_id"], r["family"]) for r in old}, 0
        for r in res:
            c, k = cid.get(r[col]), norm(r["script"])
            if r["status"] != "found" or not c or (c, k) in have:      # found_far copies are not used as fills
                continue
            fn = "%s_%s.js" % (c, hashlib.sha256(r["script"].encode()).hexdigest()[:20])
            shutil.copyfile(r["file"], fs / "fills" / "files" / fn)
            old.append({"capture_id": c, "url": r["script"], "family": k, "file": "fills/files/" + fn, "reason": "wayback", "live_url": r["matched_url"]})
            have.add((c, k))
            new += 1
        with open(fs / "fills" / "fills.jsonl", "w", encoding="utf-8") as f:
            f.writelines(json.dumps(r) + "\n" for r in old)
        print("%d fills written to %s" % (new, fs / "fills"))
    with open(out / "wayback_found.csv", "w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(res[0]))
        w.writeheader()
        w.writerows(res)
    c = {}
    for r in res:
        c[r["status"]] = c.get(r["status"], 0) + 1
    print("%d rows (%d distinct lookups): %s; wrote %s" % (len(res), len(keys), ", ".join("%d %s" % (v, k) for k, v in sorted(c.items())), out / "wayback_found.csv"))


if __name__ == "__main__":
    main()