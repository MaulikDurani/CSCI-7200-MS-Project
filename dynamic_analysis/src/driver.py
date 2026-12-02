#!/usr/bin/env python3
"""
driver.py -- replay captures in Chromium: a warm-up load and a measured load per snapshot, ONE event file.

Per capture, in a fresh browser context (no state shared between captures):
  * the saved HTML is served at the capture's original URL and each saved external script at its original URL; scripts
    (and inline scripts) are rewritten by runtime/instrument.js unless opts["plain"];
  * every other request is answered locally (it never reaches the network) and logged;
  * runtime/runtime.js is injected before any page script. It hooks the taxonomy's features and follows labelled values
    to the network, storage and navigation calls they reach;
  * TWO loads of the page, always, in the same context: a warm-up load whose events are discarded, then the measured load.
    The warm-up leaves cookies, localStorage and the HTTP cache behind, so the measured load is what a returning visitor's
    browser does (scripts that only send what they stored on the first visit, like a Radware cookie test, need this).
    opts["warm"] = False (fp.py --no-warm) skips the warm-up; it exists only to compare the two, not as a mode of the study.

Output: <out_dir>/<year>/<capture_id>/capture.jsonl   every event, one JSON per line, with a sequence number i and a wall time tw (ms):
          read   a script read a feature (value, reader script)          label  first time a script read a feature
          flow   labelled features reached a sink (url/body/headers)    dyn    code built at run time (not instrumented)
          req    every request and what was answered                     cdp    browser-level request with initiator script
          instr  how each script was rewritten                           init/sum  runtime start and end, hooked features
        <out_dir>/<year>/<capture_id>/meta.json       run facts and errors; written last, so it is also the "finished" marker
"""
import hashlib
import os
import json
import re
import time
from collections import Counter
from pathlib import Path
from urllib.parse import urlsplit

HERE = Path(__file__).resolve().parent
RUNTIME_JS = HERE / "runtime" / "runtime.js"
TAXONOMY = HERE / "taxonomy" / "taxonomy.json"

# 1x1 transparent GIF, so blocked images complete instead of erroring.
GIF = bytes.fromhex("47494638396101000100800000000000ffffff21f90401000000002c00000000010001000002024401003b")


def norm_url(u):
    """Scheme- and fragment-insensitive key for matching request URLs."""
    s = urlsplit(u)
    host = s.netloc.lower()
    if (s.scheme == "http" and host.endswith(":80")) or (s.scheme == "https" and host.endswith(":443")):
        host = host.rsplit(":", 1)[0]               # Chromium drops default ports, so the key must too
    return "//%s%s%s" % (host, s.path or "/", ("?" + s.query) if s.query else "")


_HASH = re.compile(r"(?<=[-._~])[0-9a-f]{8,}(?=[-._~]|$)|(?<=[-._~])[A-Za-z0-9_]{20,}(?=\.js|[-._~]|$)")
_ENC = re.compile(r"-(br|gzip|deflate)(?=\.js$|$)")


def family_key(u):
    s = urlsplit(str(u).strip().strip('"'))
    path = _ENC.sub("", _HASH.sub("", s.path))
    path = re.sub(r"[-._~]+(?=\.)", "", path)
    path = re.sub(r"/\d+(?:\.\d+){1,3}(?=/)", "/{v}", path)
    return s.netloc.lower().removeprefix("www.") + path


def load_fills(root, capture_id):
    """fills/fills.jsonl (written by fill_gaps.py) -> ({exact url key: file}, {family key: file}) for one capture, or None."""
    p = Path(root) / "fills" / "fills.jsonl"
    if not p.exists():
        return None
    exact, fam = {}, {}
    for line in p.read_text(encoding="utf-8").splitlines():
        if not line.strip():
            continue
        r = json.loads(line)
        if r["capture_id"] != capture_id:
            continue
        exact[norm_url(r["url"])] = r["file"]
        fam.setdefault(r["family"], r["file"])
    return (exact, fam) if exact else None


def runtime_script(implicit=False):
    """The init script: the configuration (taxonomy features) followed by runtime.js."""
    tax = json.loads(TAXONOMY.read_text(encoding="utf-8"))
    feats = []
    for f in tax["features"].values():
        d = {k: f[k] for k in ("id", "interface", "member", "tier", "value") if k in f}
        for k in ("result", "refine", "static"):
            if f.get(k):
                d[k] = f[k]
        feats.append(d)
    tables = {n: {str(int(k, 16)): v for k, v in t.items()} for n, t in tax["tables"].items()}      # pname (decimal) -> name
    cfg = {"implicit": bool(implicit), "features": feats, "tables": tables}
    return "window.__FP_CFG=" + json.dumps(cfg, separators=(",", ":")) + ";\n" + RUNTIME_JS.read_text(encoding="utf-8")


class CappedList(list):
    """A list that stops growing at `cap` items (a page that errors in a loop must not fill memory)."""
    cap = 500

    def append(self, x):
        if len(self) < self.cap:
            super().append(x)


MAX_REQUESTS = 5000                     # requests per page load; beyond this they are aborted unlogged (a normal page makes a few hundred to a few thousand)
MAX_LOG_BYTES = 400 * 1024 * 1024       # one capture.jsonl may not grow past this; a page in a request loop would otherwise fill the disk


class Log:
    """capture.jsonl for one capture."""

    def __init__(self, path, max_bytes=MAX_LOG_BYTES):
        path.parent.mkdir(parents=True, exist_ok=True)
        self.f = open(path, "w", encoding="utf-8")
        self.n = 0
        self.t0 = time.time()
        self.counts = Counter()
        self.errors = CappedList()
        self.init_top = None
        self.max_bytes, self.bytes, self.truncated, self.dropped = max_bytes, 0, False, 0

    def write(self, obj):
        obj = dict(obj)
        obj["i"] = self.n
        obj["tw"] = round((time.time() - self.t0) * 1000)
        self.n += 1
        self.counts[obj.get("k", "?")] += 1
        if obj.get("k") == "init" and obj.get("fr") == "top":
            self.init_top = obj
        if self.truncated:                                  # over the size cap: only count what is dropped
            self.dropped += 1
            return
        line = json.dumps(obj, ensure_ascii=False) + "\n"
        self.bytes += len(line)
        if self.bytes > self.max_bytes:
            self.truncated = True
            self.dropped += 1
            self.errors.append("capture.jsonl reached %d MB: later events are counted but not written" % (self.max_bytes // 2 ** 20))
            return
        self.f.write(line)

    def close(self):
        self.f.close()


def _decide(request, cap, scripts, listed, page_key, fills=None):
    """Return (decision, file) for one request. fills = (exact, family) maps of gap-filling files, or None."""
    url = request.url
    key = norm_url(url)
    is_main = (request.resource_type == "document" and request.frame.parent_frame is None)
    if is_main and key == page_key and cap["html"]:
        return "served_html", cap["html"]
    if key in scripts:
        return "served_script", scripts[key]
    if fills:
        if key in fills[0]:
            return "served_script", fills[0][key]
        fam = family_key(url)
        if fam in fills[1]:
            return "served_script", fills[1][fam]
    if key in listed:
        return "blocked_listed_missing", None
    return "blocked_unlisted", None


def _blocked_response(route, request, blocked_as):
    """Answer a request we will not serve. 'empty' avoids the ERR_BLOCKED_BY_CLIENT signature that ad-block detectors look for."""
    if blocked_as == "abort":
        return route.abort("blockedbyclient")
    cors = {"access-control-allow-origin": "*"}
    rt = request.resource_type
    if rt == "script":
        return route.fulfill(status=404, body="", headers=cors)
    if rt == "image":
        return route.fulfill(status=200, body=GIF, content_type="image/gif", headers=cors)
    if rt == "stylesheet":
        return route.fulfill(status=200, body="", content_type="text/css", headers=cors)
    if rt in ("document", "iframe"):
        return route.fulfill(status=200, body="<!doctype html><title></title>", content_type="text/html", headers=cors)
    return route.fulfill(status=204, body="", headers=cors)


def _abort(route):
    try:
        route.abort("blockedbyclient")
    except Exception:
        pass


def _dbg(cid, msg):
    """FP_DEBUG=1: timestamped step markers on stdout (they end up in the replay log), to see where a capture is stuck."""
    if os.environ.get("FP_DEBUG"):
        print("  [debug %s] %s %s" % (time.strftime("%H:%M:%S"), cid, msg), flush=True)


def run_capture(browser, cap, opts, out_dir, init_js, rewriter=None):
    """Replay one capture. Returns a summary dict (also written as meta.json)."""
    cid = cap["capture_id"]
    base = Path(out_dir) / str(cap["year"]) / cid
    base.mkdir(parents=True, exist_ok=True)
    summary = {"capture_id": cid, "timestamp": cap["timestamp"], "page_url": cap["page_url"]}
    if not cap["html"]:
        summary["error"] = "no html file for this capture"
        return summary

    root = Path(cap["site_dir"])                    # index paths are relative to this
    html_bytes = (root / cap["html"]).read_bytes()
    scripts = {norm_url(e["script_url"]): e["file"] for e in cap["external"] if e["served"]}
    listed = {norm_url(e["script_url"]) for e in cap["external"]}
    page_key = norm_url(cap["page_url"])
    fills = load_fills(root, cid) if opts.get("use_fills") else None
    rw = rewriter
    instr_seen = set()
    html_cache = {}
    instr_stat = Counter()

    ctx = browser.new_context(viewport={"width": 1280, "height": 900}, user_agent=opts["user_agent"],
                              service_workers="block", ignore_https_errors=True)
    state = {"log": None, "n": 0, "storm": False, "storm_any": False, "cdp": None, "page": None}
    max_requests = opts.get("max_requests") or MAX_REQUESTS
    log = None
    nav_error, consent, load_s, console_errors = None, None, 0, 0
    warm_info = {}

    def on_event(payload):                       # called from runtime.js
        log = state["log"]
        if log is None:
            return
        try:
            log.write(json.loads(payload))
        except Exception as e:                   # never let logging break the page
            log.errors.append("event-parse: %s" % e)

    def instr_row(log, **row):
        if log is not None:                         # the warm-up load is not measured: not written, not counted
            log.write(dict(k="instr", **row))
            instr_stat[row.get("status", "?")] += 1

    def handler(route, request):
        try:
            return handler0(route, request)
        except Exception as e:                           # whatever failed, the request must not stay unanswered: it would reach the real network when the routes are removed
            if state["log"] is not None:
                state["log"].errors.append("handler: %s" % str(e)[:200])
            _abort(route)

    def handler0(route, request):
        if state["storm"]:                               # this load was stopped: abort quickly (the page is closed, so this fails fast and nothing is sent)
            return _abort(route)
        state["n"] += 1
        if state["n"] > max_requests:                    # a page in a request loop: it would keep this process busy dispatching requests and the capture would never end
            state["storm"] = state["storm_any"] = True   # first, before any call that lets other handlers run: they then take the quick abort path
            _dbg(cid, "request budget (%d) exceeded: closing the page" % max_requests)
            _abort(route)
            try:                                         # close the page NOW so the browser stops sending requests; what the page did so far is in the log
                state["page"].close()
            except Exception:
                pass
            return
        log = state["log"]
        decision, f = _decide(request, cap, scripts, listed, page_key, fills)
        post = None
        try:
            post = request.post_data_buffer
        except Exception:
            pass
        if log is not None:
            hdr = request.headers
            log.write({
                "k": "req", "method": request.method, "url": request.url, "type": request.resource_type,
                "frame": request.frame.url if request.frame else None,
                "decision": decision, "file": f, "filled": bool(f and str(f).startswith("fills/")),
                "post_len": len(post) if post else 0,
                "post_preview": post[:20000].decode("utf-8", "replace") if post else None,
                "referer": hdr.get("referer"), "content_type": hdr.get("content-type"),
            })
        if decision == "served_html":
            body = html_bytes
            if rw is not None:
                if "html" not in html_cache:
                    new, rows = rw.html(html_bytes.decode("utf-8", "surrogateescape"))
                    html_cache["html"] = (new.encode("utf-8", "surrogateescape"), rows)
                body, rows = html_cache["html"]
                if "page" not in instr_seen:
                    instr_seen.add("page")
                    for r in rows:
                        instr_row(log, url=cap["page_url"] + "#inline%d" % r["inline_index"], inline=True,
                                  **{k: v for k, v in r.items() if k != "inline_index"})
            return route.fulfill(status=200, body=body, content_type="text/html")
        if decision == "served_script":
            data = (root / f).read_bytes()
            sha = hashlib.sha256(data).hexdigest()
            if rw is not None:
                data, status, info = rw.script_bytes(data)
                if request.url not in instr_seen:
                    instr_seen.add(request.url)
                    instr_row(log, url=request.url, inline=False, file=f, filled=bool(str(f).startswith("fills/")), status=status, sha256=sha,
                              bytes=len(data), **({"reason": info.get("reason")} if status in ("parse_error", "skipped") else {"stats": info}))
            return route.fulfill(status=200, body=data, content_type="application/javascript",
                                 headers={"access-control-allow-origin": "*"})
        return _blocked_response(route, request, opts["blocked_as"])

    loads = [False, True] if opts.get("warm", True) else [True]       # False = the discarded warm-up load
    try:                                                              # everything after new_context() is inside the try, so the context is always closed
        ctx.expose_function("__fp_emit", on_event)
        ctx.add_init_script(init_js)
        ctx.route("**/*", handler)
        try:
            for measured in loads:
                if measured and state["storm_any"]:
                    raise RuntimeError("request budget (%d) exceeded during the warm-up load" % max_requests)
                instr_seen.clear()
                state["n"], state["storm"] = 0, False
                if measured:
                    log = Log(base / "capture.jsonl")
                    state["log"] = log
                page = ctx.new_page()
                console = [0]                                                  # a counter, not a list: a page that logs errors in a loop must not fill memory
                page.on("pageerror", lambda e: (log.errors.append("pageerror: %s" % str(e)[:300]) if (log and state["log"]) else None))
                page.on("console", lambda m: console.__setitem__(0, console[0] + 1) if m.type == "error" else None)
                cdp = ctx.new_cdp_session(page)
                state["cdp"], state["page"] = cdp, page
                cdp.send("Network.enable")

                def on_cdp(ev):
                    lg = state["log"]
                    if lg is None or state["storm"]:
                        return
                    init = ev.get("initiator", {})
                    frames = (init.get("stack") or {}).get("callFrames", [])
                    req = ev.get("request", {})
                    lg.write({"k": "cdp", "url": req.get("url"), "method": req.get("method"), "type": ev.get("type"),
                              "has_post": req.get("hasPostData", False), "post": (req.get("postData") or "")[:20000] or None,
                              "initiator_type": init.get("type"), "initiator_url": init.get("url"),
                              "initiator_stack": [fr.get("url") for fr in frames if fr.get("url")][:5]})
                cdp.on("Network.requestWillBeSent", on_cdp)

                t_start = time.time()
                try:
                    page.goto(cap["page_url"], wait_until="load", timeout=opts["nav_timeout"] * 1000)
                except Exception as e:
                    nav_error = str(e)[:300]
                load_s = round(time.time() - t_start, 2)
                _dbg(cid, "load %s done (%.1fs, %d requests%s)" % ("measured" if measured else "warm-up", load_s, state["n"], ", STOPPED" if state["storm"] else ""))
                if not measured:
                    warm_info = {"load_s": load_s, "nav_error": nav_error}
                    nav_error = None                       # the measured load reports its own
                if opts.get("consent_text"):
                    try:
                        btn = page.get_by_role("button", name=re.compile(opts["consent_text"], re.I)).first
                        if btn.count():
                            btn.click(timeout=3000)
                            consent = "clicked"
                        else:
                            consent = "not_found"
                    except Exception as e:
                        consent = "error: %s" % str(e)[:120]
                if not state["storm"]:
                    try:
                        page.wait_for_timeout(opts["dwell"] * 1000)
                    except Exception:
                        if not state["storm"]:                          # only a page closed by the request budget is expected here
                            raise
                _dbg(cid, "dwell done")
                if measured:
                    cookies = [{"name": c["name"], "domain": c["domain"]} for c in ctx.cookies()]
                    state["log"] = None                    # nothing after this belongs to the measurement
                console_errors = console[0]
                try:
                    cdp.detach()
                except Exception:
                    pass
                try:
                    page.close()
                except Exception:
                    if not state["storm"]:
                        raise
                _dbg(cid, "page closed")
        except Exception as e:
            if not state["storm_any"]:
                raise
            if log is None:                                       # the warm-up load already went over the request budget: nothing measured to keep
                raise RuntimeError("request budget (%d) exceeded during the warm-up load" % max_requests)
            nav_error = nav_error or "request budget exceeded (%s)" % str(e)[:120]   # the measured load was stopped: keep what it logged
        try:                                  # nothing may reach the network when the routes are removed: go offline first
            ctx.set_offline(True)
        except Exception:
            pass
        try:                                  # let in-flight route handlers finish before closing
            ctx.unroute_all(behavior="wait")
        except Exception:
            pass
        _dbg(cid, "routes removed")
    finally:
        try:
            ctx.close()
        except Exception:                                             # e.g. the browser is already gone: still close the log file
            pass
        _dbg(cid, "context closed")
        if log is not None:
            log.close()

    init = log.init_top or {}
    meta = {
        "capture_id": cid, "page_url": cap["page_url"], "timestamp": cap["timestamp"], "year": cap["year"],
        "log_truncated": bool(log.truncated), "log_events_dropped": log.dropped, "request_budget_exceeded": bool(state["storm_any"]), "request_budget": max_requests,
        "dwell_s": opts["dwell"], "load_s": load_s, "nav_error": nav_error, "consent": consent, "blocked_as": opts["blocked_as"],
        "implicit": bool(opts.get("implicit")), "plain": rw is None, "warm": bool(opts.get("warm", True)),
        "warm_load_s": warm_info.get("load_s"), "warm_nav_error": warm_info.get("nav_error"),
        "counts": dict(log.counts), "errors": log.errors[:50], "console_errors": console_errors,
        "instrumentation": dict(instr_stat), "features_hooked": init.get("hooked"), "features_missing": init.get("missing"),
        "runtime_alive": init.get("k") == "init", "cookies_after": cookies,
        "index_summary": cap["summary"], "user_agent": opts["user_agent"], "chromium": browser.version,
    }
    (base / "meta.json").write_text(json.dumps(meta, indent=2), encoding="utf-8")
    summary.update(counts=meta["counts"], nav_error=nav_error, load_s=load_s, errors=len(log.errors))
    return summary


def run_year(index, opts, out_dir, only=None, on_result=None, force=False):
    """Replay every capture of an index list. Launches Chromium once. A capture with a meta.json is skipped unless force."""
    from playwright.sync_api import sync_playwright

    init_js = runtime_script(opts.get("implicit"))
    rewriter = None
    if not opts.get("plain"):
        from rewriter import Rewriter
        rewriter = Rewriter(opts.get("cache") or (Path(out_dir).parent / "_cache"), timeout=opts.get("rewrite_timeout") or 90)
    results = []
    try:
        with sync_playwright() as p:
            launch = {"headless": not opts.get("headed"), "args": ["--disable-blink-features=AutomationControlled"]}
            if opts.get("chromium_path"):
                launch["executable_path"] = opts["chromium_path"]
            browser = p.chromium.launch(**launch)
            try:
                if not opts.get("user_agent"):
                    # Headless Chromium announces itself as "HeadlessChrome"; use the browser's own UA with that word removed.
                    tmp = browser.new_context()
                    try:
                        ua = tmp.new_page().evaluate("navigator.userAgent")
                    finally:
                        tmp.close()
                    opts["user_agent"] = ua.replace("HeadlessChrome", "Chrome")
                _replay_all(browser, index, opts, out_dir, init_js, rewriter, only, on_result, force, results)
            finally:
                try:
                    browser.close()                       # also when a capture or the probe raised: never leave the browser to the driver's exit
                except Exception:
                    pass
    finally:
        if rewriter is not None:
            rewriter.close()
    return results


def _replay_all(browser, index, opts, out_dir, init_js, rewriter, only, on_result, force, results):
    for cap in index:
        if only and cap["capture_id"] not in only:
            continue
        done = Path(out_dir) / str(cap["year"]) / cap["capture_id"] / "meta.json"
        if done.exists() and not force:
            print("  skip %s (done)" % cap["capture_id"], flush=True)
            continue
        tj = Path(out_dir) / str(cap["year"]) / cap["capture_id"] / "timeout.json"
        if tj.exists():
            if force:
                tj.unlink()
            else:
                print("  skip %s (it was running when its job was killed; delete %s to try again)" % (cap["capture_id"], tj), flush=True)
                continue
        print("  replaying %s %s ..." % (cap["timestamp"], cap["capture_id"]), flush=True)
        try:
            res = run_capture(browser, cap, opts, out_dir, init_js, rewriter)
        except Exception as e:           # one broken capture must not stop the year
            res = {"capture_id": cap["capture_id"], "error": "failed: %s" % str(e)[:300]}
            if "request budget" in str(e):                   # deterministic: replaying it again would do the same, so mark it like a timed-out capture
                tj.parent.mkdir(parents=True, exist_ok=True)
                tj.write_text(json.dumps({"reason": str(e)[:300]}), encoding="utf-8")
        results.append(res)
        if on_result:
            on_result(results)
