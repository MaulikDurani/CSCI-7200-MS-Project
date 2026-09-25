"""
pywb_replay.py -- builds (once, cached) and serves a pywb collection for a
site_dir, replacing replay_server.py's hand-rolled per-job HTTP server.

One collection per site, one long-lived pywb server per crawl run (not one
per job, unlike the old per-job server) -- pywb resolves every archived
resource by its real URL automatically, so there's no more per-job
"which vendor scripts does this one need" question to answer.

framed_replay: false is written into the collection's config.yaml so
content is served directly at the plain replay URL
(http://host:port/<coll>/<timestamp>/<url>) with no iframe and no
top-frame-redirect script -- both wrong for automated single-frame
browser control.
"""
import json
import re
import socket
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

from build_pywb_collection import build_warc

# Invoked as `python -m <module>` rather than the bare `wb-manager`/`wayback`
# commands: those are just wrapper scripts pip installs into a Scripts/
# directory that may not be on PATH (the same issue Windows users can hit
# with playwright.exe) -- calling the underlying module directly via
# sys.executable sidesteps PATH entirely and works identically.
_WB_MANAGER = [sys.executable, "-m", "pywb.manager.manager"]
_WAYBACK = [sys.executable, "-m", "pywb.apps.cli"]

# pywb's own rule (pywb.manager.manager.CollectionsManager.COLL_RX):
# letters/digits/underscore/hyphen only, must start with a word character.
# A site_dir named after a domain ("chase.com") fails this as-is.
_VALID_COLLECTION_RX = re.compile(r"^[\w][-\w]*$")


def sanitize_collection_name(name: str) -> str:
    out = re.sub(r"[^\w-]", "_", name)
    if not re.match(r"^\w", out):
        out = "site_" + out
    return out


def _run_wb_manager(args, cwd, tolerate_already_exists=False):
    r = subprocess.run(_WB_MANAGER + args, cwd=str(cwd), capture_output=True, text=True)
    if r.returncode != 0:
        if tolerate_already_exists and "File exists" in (r.stdout + r.stderr):
            return r  # re-running ensure_collection on an already-initialized collection -- fine
        raise RuntimeError(
            "wb-manager %s failed (exit %d):\nstdout: %s\nstderr: %s"
            % (" ".join(args), r.returncode, r.stdout.strip(), r.stderr.strip())
        )
    return r


def _free_port() -> int:
    s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    s.bind(("127.0.0.1", 0))
    port = s.getsockname()[1]
    s.close()
    return port


def ensure_collection(site_dir, pywb_root, collection: str = "site", rebuild: bool = False):
    """Builds the WARC + pywb collection if not already built (cached via a
    manifest file), or reuses it. Returns (entry_url_by_cid, page_url_by_cid)
    -- see build_pywb_collection.build_warc."""
    if not _VALID_COLLECTION_RX.match(collection):
        raise ValueError(
            "Invalid pywb collection name %r (must match ^[\\w][-\\w]*$, no dots) -- "
            "try %r instead" % (collection, sanitize_collection_name(collection)))

    pywb_root = Path(pywb_root).resolve()  # absolute: avoids re-resolving a
                                            # relative path against the
                                            # subprocess's own cwd below
    pywb_root.mkdir(parents=True, exist_ok=True)
    warc_path = pywb_root / ("%s.warc.gz" % collection)
    manifest_path = pywb_root / ("%s_manifest.json" % collection)
    coll_dir = pywb_root / "collections" / collection

    indexes_dir = coll_dir / "indexes"
    has_index = indexes_dir.is_dir() and any(indexes_dir.iterdir())
    if coll_dir.exists() and manifest_path.exists() and has_index and not rebuild:
        m = json.loads(manifest_path.read_text())
        return m["entry_url_by_cid"], m["page_url_by_cid"]

    n, entry_url_by_cid, page_url_by_cid = build_warc(site_dir, warc_path)

    (pywb_root / "config.yaml").write_text("framed_replay: false\n")
    _run_wb_manager(["init", collection], cwd=pywb_root, tolerate_already_exists=True)
    _run_wb_manager(["add", collection, str(warc_path)], cwd=pywb_root)

    # Written only after indexing genuinely succeeds -- writing this earlier
    # (before the wb-manager calls) meant a run where "init" succeeded but
    # "add" failed or was interrupted left behind a manifest that made every
    # future call treat the collection as already-built (coll_dir and
    # manifest_path both exist) and skip re-indexing forever, silently
    # leaving no CDX index at all.
    manifest_path.write_text(json.dumps(
        {"entry_url_by_cid": entry_url_by_cid, "page_url_by_cid": page_url_by_cid}))
    return entry_url_by_cid, page_url_by_cid


def start_server(pywb_root, port: int = None, timeout: float = 20.0):
    """Starts `wayback` as a subprocess, waits until it actually answers
    requests, returns (process, base_url). Caller must call stop_server()
    when done."""
    pywb_root = Path(pywb_root).resolve()
    port = port or _free_port()
    proc = subprocess.Popen(_WAYBACK + ["-p", str(port)], cwd=str(pywb_root),
                             stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    base_url = "http://localhost:%d" % port
    deadline = time.time() + timeout
    while time.time() < deadline:
        try:
            urllib.request.urlopen(base_url, timeout=1)
            return proc, base_url
        except urllib.error.HTTPError:
            return proc, base_url  # server responded (even a 404 means it's up)
        except Exception:
            time.sleep(0.3)
    proc.terminate()
    raise RuntimeError("pywb server did not start within %ss" % timeout)


def stop_server(proc):
    proc.terminate()
    try:
        proc.wait(timeout=5)
    except subprocess.TimeoutExpired:
        proc.kill()


def replay_url(job: dict, base_url: str, collection: str, entry_url_by_cid: dict, page_url_by_cid: dict):
    """The URL to navigate the browser to for this job: the real captured
    page if we have one, else the synthetic entry page. None if this
    job's capture has neither (shouldn't happen for a job that reached
    the scheduler, but checked rather than assumed)."""
    cid = job["capture_id"]
    target = page_url_by_cid.get(cid) or entry_url_by_cid.get(cid)
    if target is None:
        return None
    return "%s/%s/%s/%s" % (base_url, collection, job["snapshot_ts"], target)