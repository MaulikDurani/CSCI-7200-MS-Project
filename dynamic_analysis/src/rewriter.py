#!/usr/bin/env python3
"""
rewriter.py -- run runtime/instrument.js (Node + Babel) on the scripts of a replay.

One persistent Node process per Rewriter (so Babel loads once), a disk cache keyed by the sha256 of the source, so a script
that is the same in many snapshots (one lineage version) is instrumented once.

    rw = Rewriter(cache_dir)
    code, status, info = rw.script(source_text, kind="script")      # status: ok | cached | parse_error | skipped
    html, rows = rw.html(html_text)                                 # inline <script> bodies rewritten in place
"""
import hashlib
import json
import os
import queue
import re
import subprocess
import threading
from pathlib import Path

HERE = Path(__file__).resolve().parent / "runtime"
INSTR = HERE / "instrument.js"
TIMEOUT_S = 90
MAX_BYTES = 6_000_000            # larger scripts are served untouched (rewrite time grows with size)

_SCRIPT_START = re.compile(r"(<script\b)([^>]*)(>)", re.I)
_SCRIPT_END = re.compile(r"</script\s*>", re.I)


def _sub_scripts(html, fn):
    """Replace every <script ...>body</script> with fn(g1, attrs, g3, body, g5). Linear: a <script> with no closing tag ends the scan
    (the old single regex rescanned to the end of the page for every such tag, which on a large truncated page ran for hours)."""
    out, pos = [], 0
    while True:
        m1 = _SCRIPT_START.search(html, pos)
        if not m1:
            break
        m2 = _SCRIPT_END.search(html, m1.end())
        if not m2:
            break
        out.append(html[pos:m1.start()])
        out.append(fn(m1.group(1), m1.group(2), m1.group(3), html[m1.end():m2.start()], m2.group(0)))
        pos = m2.end()
    out.append(html[pos:])
    return "".join(out)
_TYPE_RE = re.compile(r"""\btype\s*=\s*["']?([^"'\s>]+)""", re.I)
_JS_TYPES = {"", "text/javascript", "application/javascript", "text/ecmascript", "application/ecmascript",
             "application/x-javascript", "text/jscript", "text/livescript", "module"}


class Rewriter:
    def __init__(self, cache_dir, node="node", timeout=TIMEOUT_S):
        self.timeout = timeout
        if not (HERE / "node_modules" / "@babel").exists():
            raise SystemExit("src/runtime/node_modules is missing: run `npm install` in %s (needs node 18+)" % HERE)
        self.cache = Path(cache_dir)
        self.cache.mkdir(parents=True, exist_ok=True)
        self.node = node
        self.version = hashlib.sha256(INSTR.read_bytes()).hexdigest()[:10]
        self.proc = None
        self.lock = threading.Lock()
        self.q = queue.Queue()
        self.n = 0

    # -- node process -------------------------------------------------------------------------------------------
    def _start(self):
        self.proc = subprocess.Popen([self.node, str(INSTR), "--serve"], cwd=str(HERE), stdin=subprocess.PIPE,
                                     stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True, encoding="utf-8",
                                     bufsize=1)
        self.q = queue.Queue()

        def pump(proc, q):
            for line in proc.stdout:
                q.put(line)
            q.put(None)
        threading.Thread(target=pump, args=(self.proc, self.q), daemon=True).start()

    def _drop(self):
        """Kill the node process (if still running), wait for it and close its pipes, so no process or handle is left behind."""
        proc, self.proc = self.proc, None
        if proc is None:
            return
        try:
            if proc.poll() is None:
                proc.kill()
            proc.wait(timeout=10)
        except Exception:
            pass
        for pipe in (proc.stdin, proc.stdout):
            try:
                pipe.close()
            except Exception:
                pass

    def _ask(self, code, kind):
        for attempt in (1, 2):
            if self.proc is None or self.proc.poll() is not None:
                self._drop()
                self._start()
            self.n += 1
            rid = self.n
            try:
                self.proc.stdin.write(json.dumps({"id": rid, "code": code, "kind": kind}) + "\n")
                self.proc.stdin.flush()
                break
            except (OSError, ValueError):               # node died between the check and the write: start a new one once
                self._drop()
                if attempt == 2:
                    return {"error": "node not reachable"}
        while True:
            try:
                line = self.q.get(timeout=self.timeout)
            except queue.Empty:
                self._drop()
                return {"error": "timeout after %ds" % self.timeout}
            if line is None:
                self._drop()
                return {"error": "node exited"}
            try:
                r = json.loads(line)
            except ValueError:
                continue
            if r.get("id") == rid:
                return r

    def close(self):
        proc = self.proc
        if proc is not None and proc.poll() is None:
            try:
                proc.stdin.close()                      # node leaves its read loop when stdin ends
                proc.wait(timeout=5)
            except Exception:
                pass
        self._drop()                                    # kills it if it is still there, reaps it, closes the pipes

    # -- scripts ------------------------------------------------------------------------------------------------
    def script(self, text, kind="script"):
        """-> (code or None, status, info). None means: serve the original."""
        raw = text.encode("utf-8", "surrogateescape")
        if len(raw) > MAX_BYTES:
            return None, "skipped", {"reason": "larger than %d bytes" % MAX_BYTES}
        key = hashlib.sha256(raw + kind.encode() + self.version.encode()).hexdigest()
        f, bad, slow = self.cache / (key + ".js"), self.cache / (key + ".fail"), self.cache / (key + ".slow")
        if f.exists():
            return f.read_text(encoding="utf-8", errors="surrogateescape"), "cached", {}
        if bad.exists():
            reason = bad.read_text(encoding="utf-8")
            m = re.match(r"timeout after (\d+)s", reason)
            if m and int(m.group(1)) < self.timeout:    # written by an older version, which cached timeouts as failures: a higher limit retries
                pass
            elif reason in ("node exited", "node not reachable"):
                pass                                    # the worker had died: not a verdict on the script
            else:
                return None, "parse_error", {"reason": reason}
        if slow.exists():                               # it timed out before: skip it only if the limit is not higher now (a larger --rewrite-timeout gets another try)
            try:
                tried = int(slow.read_text(encoding="utf-8").strip())
            except ValueError:
                tried = 0
            if tried >= self.timeout:
                return None, "parse_error", {"reason": "timeout after %ds" % tried}
        with self.lock:
            r = self._ask(text, kind)
        # several replay processes share this cache (one per year of a domain): write to a private name, then rename,
        # so a reader never sees a half-written file
        tmp = self.cache / ("%s.%d.tmp" % (key, os.getpid()))
        if "error" in r:
            err = r["error"]
            if err.startswith("timeout after"):         # not a verdict on the script: remember how long we waited, so a higher limit retries
                tmp.write_text(str(self.timeout), encoding="utf-8")
                os.replace(tmp, slow)
            elif err in ("node exited", "node not reachable"):   # the worker died: say nothing about the script, do not cache
                pass
            else:                                       # a real parse / generate error: the same every time
                tmp.write_text(err, encoding="utf-8")
                os.replace(tmp, bad)
            return None, "parse_error", {"reason": err}
        tmp.write_text(r["code"], encoding="utf-8", errors="surrogateescape")
        os.replace(tmp, f)
        return r["code"], "ok", r.get("stats", {})

    def script_bytes(self, data, kind="script"):
        text = data.decode("utf-8", "replace")
        code, status, info = self.script(text, kind)
        return (code.encode("utf-8", "replace") if code is not None else data), status, info

    # -- html ---------------------------------------------------------------------------------------------------
    def html(self, html):
        """Rewrite the bodies of inline <script> elements. Returns (html, [row per inline script])."""
        rows = []
        count = [0]

        def sub(g1, attrs, g3, body, g5):
            whole = g1 + attrs + g3 + body + g5
            if re.search(r"\bsrc\s*=", attrs, re.I) or not body.strip():
                return whole
            tm = _TYPE_RE.search(attrs)
            typ = (tm.group(1).lower() if tm else "")
            if typ not in _JS_TYPES:
                return whole
            count[0] += 1
            code, status, info = self.script(body, "module" if typ == "module" else "inline")
            rows.append({"inline_index": count[0], "status": status, "bytes": len(body), **({"reason": info.get("reason")} if status == "parse_error" else {})})
            if code is None:
                return whole
            return g1 + attrs + g3 + "\n" + code + "\n" + g5
        return _sub_scripts(html, sub), rows
