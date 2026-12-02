#!/usr/bin/env python3
"""
replay_index.py -- stage 1 of snapreplay: decide, per capture, exactly what
can be served at replay time and what is missing.

Reads one domain directory laid out as:
    captures.jsonl  external_scripts.csv
    html/      <capture_id>.html
    inline/    <capture_id>_<NNN>_<hash>.js
    external/  <capture_id>_<sha256(script_url)[:20]>.js

Nothing here launches a browser. The result is a plain dict (and a JSON file)
so the driver stage never has to guess about paths.
"""
import csv
import hashlib
import json
from datetime import datetime
from pathlib import Path

TS_FMT = "%Y%m%d%H%M%S"


def url_hash(url):
    """Same naming rule the crawler used for external files."""
    return hashlib.sha256(url.encode()).hexdigest()[:20]


def _parse_ts(ts):
    try:
        return datetime.strptime(ts, TS_FMT)
    except (TypeError, ValueError):
        return None


def _skew_seconds(page_ts, script_ts):
    """Signed seconds: script capture time minus page capture time."""
    a, b = _parse_ts(page_ts), _parse_ts(script_ts)
    if a is None or b is None:
        return None
    return int((b - a).total_seconds())


def load_captures(site_dir):
    path = Path(site_dir) / "captures.jsonl"
    if not path.exists():
        raise SystemExit("missing %s" % path)
    rows = []
    with open(path, encoding="utf-8-sig") as f:
        for n, line in enumerate(f, 1):
            line = line.strip()
            if not line:
                continue
            try:
                rows.append(json.loads(line))
            except json.JSONDecodeError as e:
                raise SystemExit("%s line %d: bad JSON (%s)" % (path, n, e))
    return rows


def load_external_rows(site_dir):
    """external_scripts.csv rows grouped by page timestamp."""
    path = Path(site_dir) / "external_scripts.csv"
    by_ts = {}
    if not path.exists():
        return by_ts
    with open(path, encoding="utf-8-sig", newline="") as f:
        for r in csv.DictReader(f):
            by_ts.setdefault(r["timestamp"], []).append(r)
    return by_ts


def build_capture(site_dir, cap, ext_rows):
    """Resolve one capture record into served/missing resources."""
    site_dir = Path(site_dir)
    cid, ts = cap["capture_id"], cap["timestamp"]

    html = site_dir / "html" / ("%s.html" % cid)
    rel = lambda p: Path(p).relative_to(site_dir).as_posix()   # portable across machines

    # Inline paths in captures.jsonl carry the crawler's old prefix; only the
    # file name is trusted, and it is looked up in this domain's inline/.
    inline, inline_missing = [], []
    for p in cap.get("inline_files", []):
        f = site_dir / "inline" / Path(p.replace("\\", "/")).name
        (inline if f.exists() else inline_missing).append(rel(f))

    external, seen = [], set()
    for r in ext_rows:
        u = r["script_url"]
        if u in seen:
            continue
        seen.add(u)
        f = site_dir / "external" / ("%s_%s.js" % (cid, url_hash(u)))
        external.append({
            "script_url": u,
            "file": rel(f) if f.exists() else None,
            "served": f.exists(),
            "archived_flag": r.get("archived"),
            "script_timestamp": r.get("script_timestamp"),
            "skew_seconds": _skew_seconds(ts, r.get("script_timestamp")),
        })

    return {
        "capture_id": cid,
        "domain": cap.get("domain"),
        "timestamp": ts,
        "year": int(ts[:4]),
        "page_url": cap["url"],
        "site_dir": str(site_dir.resolve()),   # all "file"/"html"/"inline" paths are relative to this
        "html": rel(html) if html.exists() else None,
        "inline": inline,
        "inline_missing": inline_missing,
        "external": external,
        "summary": {
            "external_listed": len(external),
            "external_served": sum(e["served"] for e in external),
            "external_missing": sum(not e["served"] for e in external),
            "inline_served": len(inline),
            "inline_missing": len(inline_missing),
            "html_present": html.exists(),
        },
    }


def build_index(site_dir, year=None):
    """Index every capture in a domain directory, optionally one year only."""
    caps = load_captures(site_dir)
    ext = load_external_rows(site_dir)
    out = []
    for cap in sorted(caps, key=lambda c: c["timestamp"]):
        if year is not None and int(cap["timestamp"][:4]) != year:
            continue
        out.append(build_capture(site_dir, cap, ext.get(cap["timestamp"], [])))
    return out


# ---------------------------------------------------------------------------
# Cross-capture registry: every external script of the domain, any year.
# Used by the gap model to borrow a copy of the same (or a similar) script
# from another capture when this capture has no file for it.
# ---------------------------------------------------------------------------
import re as _re
from urllib.parse import urlsplit as _urlsplit

_UUID = _re.compile(r"[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}")


def exact_key(url):
    """host + path, no scheme, no query: the same script under changing cache-busters."""
    s = _urlsplit(url)
    return s.netloc.lower() + s.path


def family_key(url):
    """exact_key with ids, hashes and version numbers collapsed to '#'."""
    p = exact_key(url)
    p = _UUID.sub("#", p)
    # hex-looking tokens (4+ chars, at least one digit), then any remaining numbers
    p = _re.sub(r"(?<![a-z0-9])(?=[0-9a-f]*\d)[0-9a-f]{4,}(?![a-z0-9])", "#", p)
    return _re.sub(r"\d+", "#", p)


def build_registry(site_dir):
    """List of {url, exact, family, file (site-relative or None), cid, timestamp}."""
    site_dir = Path(site_dir)
    cap_ts = {c["timestamp"]: c["capture_id"] for c in load_captures(site_dir)}
    out = []
    for ts, rows in load_external_rows(site_dir).items():
        cid = cap_ts.get(ts)
        if not cid:
            continue
        for r in rows:
            u = r["script_url"]
            f = site_dir / "external" / ("%s_%s.js" % (cid, url_hash(u)))
            out.append({"url": u, "exact": exact_key(u), "family": family_key(u),
                        "file": f.relative_to(site_dir).as_posix() if f.exists() else None,
                        "cid": cid, "timestamp": ts})
    return out
