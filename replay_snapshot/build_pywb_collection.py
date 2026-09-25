#!/usr/bin/env python3
"""
build_pywb_collection.py -- converts a fp_flow_analyzer-style site_dir
(external/, inline/, html/, captures.jsonl, external_scripts.csv) into a
WARC file with a response record for every archived resource under its
REAL original URL and timestamp.

This replaces the old replay_server.py's "guess what's missing and inject
it" approach (dependency_paths, --vendor-script) with the general
mechanism pywb was built for: replay a page, and when that page's own
code requests ANY other URL, pywb resolves it against the archive
automatically. If a resource genuinely isn't in this site_dir, pywb
serves nothing for it and replay stays isolated -- this script never
reaches out to the network itself.

External-script-only jobs (no captured html/ page for that snapshot) get
a synthetic minimal entry page written into the same WARC, at a private
local URL, ordered by the scripts' real page position -- so pywb's normal
rewriting still applies (a raw HTML file served outside pywb would not
get rewritten), and any OTHER archived script from that same capture
still loads alongside the target automatically, same as dependency_paths
used to inject by hand.

Usage:
    python build_pywb_collection.py <site_dir> --out site.warc.gz
"""
import argparse
import io
from collections import defaultdict
from datetime import datetime
from pathlib import Path

from warcio.warcwriter import WARCWriter
from warcio.statusandheaders import StatusAndHeaders

import fp_flow_analyzer as fpa

ENTRY_HOST = "http://replay-entry.invalid"  # private, never resolves anywhere real


def _warc_date(ts14: str) -> str:
    return datetime.strptime(ts14, "%Y%m%d%H%M%S").strftime("%Y-%m-%dT%H:%M:%SZ")


def _write_record(writer, url, ts14, content_type, payload: bytes):
    headers = StatusAndHeaders("200 OK", [("Content-Type", content_type)], protocol="HTTP/1.1")
    record = writer.create_warc_record(
        url, "response", payload=io.BytesIO(payload), http_headers=headers,
        warc_headers_dict={"WARC-Date": _warc_date(ts14)},
    )
    writer.write_record(record)


def entry_url_for(cid: str) -> str:
    return f"{ENTRY_HOST}/entry/{cid}"


def build_warc(site_dir, out_warc_path):
    """Returns (n_records_written, entry_url_by_cid, page_url_by_cid) --
    the latter two let a caller know, per capture, what URL to point the
    browser at for replay (a real captured page if we have one, else the
    synthetic entry page)."""
    site, caps, ts_by_cid, cid_by_ts, rows = fpa.load_site(site_dir)
    inst, rows_by_snap = fpa.collect_instances(site, caps, ts_by_cid, cid_by_ts, rows)

    page_url_by_ts = {}
    for ts, rs in rows_by_snap.items():
        if rs and rs[0].get("page_url"):
            page_url_by_ts[ts] = rs[0]["page_url"]

    # externals grouped by capture, in real page order (pos), for the
    # synthetic entry page -- same ordering fp_flow_analyzer's dependency
    # detection already uses.
    by_cid_external = defaultdict(list)
    for it in inst:
        if it["kind"] == "external" and it["url"]:
            pos = it.get("pos") if it.get("pos") is not None else float("inf")
            by_cid_external[it["cid"]].append((pos, it["url"]))

    n_written = 0
    entry_url_by_cid, page_url_by_cid = {}, {}
    with open(out_warc_path, "wb") as fh:
        writer = WARCWriter(fh, gzip=True)

        for it in inst:
            data = Path(it["path"]).read_bytes()
            ts = it["ts"]
            if it["kind"] == "external" and it["url"]:
                _write_record(writer, it["url"], ts, "application/javascript", data)
                n_written += 1
            elif it["kind"] == "html":
                page_url = page_url_by_ts.get(ts)
                if page_url:
                    _write_record(writer, page_url, ts, "text/html; charset=utf-8", data)
                    page_url_by_cid[it["cid"]] = page_url
                    n_written += 1
            # inline scripts aren't independently fetchable -- they only
            # matter embedded in an html page's own bytes (handled above,
            # since the html/ file already contains them verbatim).

        for cid, pos_urls in by_cid_external.items():
            ts = ts_by_cid[cid]
            urls = [u for _pos, u in sorted(pos_urls)]
            tags = "".join('<script src="%s"></script>' % u for u in urls)
            html = ("<!doctype html><html><head>%s</head><body></body></html>" % tags).encode()
            entry_url = entry_url_for(cid)
            _write_record(writer, entry_url, ts, "text/html; charset=utf-8", html)
            entry_url_by_cid[cid] = entry_url
            n_written += 1

    return n_written, entry_url_by_cid, page_url_by_cid


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("site_dir")
    ap.add_argument("--out", default="site.warc.gz")
    a = ap.parse_args()
    n, entries, pages = build_warc(a.site_dir, a.out)
    print("wrote %d WARC records to %s (%d synthetic entry pages, %d real captured pages)"
          % (n, a.out, len(entries), len(pages)))


if __name__ == "__main__":
    main()
