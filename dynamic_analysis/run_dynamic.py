#!/usr/bin/env python3
"""
run_dynamic.py (v2) -- the whole loop for every domain and year:

    replay  ->  analyze  ->  oracle  ->  analyze --with-oracle

Run from the folder that holds dynamic_analysis/ and your wayback data:

    python dynamic_analysis/run_dynamic.py -w wayback-output-data/wayback-top100 --dry-run
    python dynamic_analysis/run_dynamic.py -w wayback_output_3 -d ebay.com
    python dynamic_analysis/run_dynamic.py -w wayback_output_3 -d ebay.com -y 2022 --workers 4
    python dynamic_analysis/run_dynamic.py -w wayback_output_3 -- --fills --rewrite-timeout 300      (after "--": passed to `fp.py replay`)

What it does, per domain folder in the wayback output that holds captures.jsonl:
  1. replay      one `fp.py replay <site> --year Y --out runs` process per domain and year (each its own Chromium and log)
  2. analyze     once the last year of the domain has finished:   fp.py analyze runs/<domain>                        -> analysis/<domain>
  3. oracle                                                       fp.py oracle  runs/<domain> --analysis analysis/<domain>
  4. analyze     second pass                                      fp.py analyze runs/<domain> --with-oracle analysis/<domain>
                                                                                                                     -> analysis/<domain>_linked
Steps 2-4 run in the worker that finished the domain's last replay, so at most --workers things run at once (default 5, never more than 10;
each replay is a Chromium of about 1 GB and a core). Every snapshot is loaded twice (warm-up, then measured), so a capture costs about
2 x --dwell plus load time.

Resuming: a year with a .done marker is skipped (use --force to redo it). Inside a year, fp.py skips captures that already have a meta.json.
Steps 2-4 run when the domain had a replay this time, or when analysis/<domain>_linked is missing, or with --redo-analysis.
A failed year or step is logged and the run goes on; the exit code is 1 if anything failed. Logs: dynamic_analysis/logs/<domain>_<year>.log
and <domain>_<step>.log.
"""
import argparse
import json
import os
import re
import signal
import subprocess
import sys
import threading
import time
from concurrent.futures import ThreadPoolExecutor, wait
from datetime import datetime
from pathlib import Path

HERE = Path(__file__).resolve().parent
FP = HERE / "src" / "fp.py"
RUNS = HERE / "runs"
ANALYSIS = HERE / "analysis"
LOGS = HERE / "logs"
PY = sys.executable
MAX_WORKERS = 10


def parse_years(spec):
    years = []
    for part in spec.split(","):
        part = part.strip()
        m = re.fullmatch(r"(\d{4})-(\d{4})", part)
        if m:
            years += list(range(int(m.group(1)), int(m.group(2)) + 1))
        elif re.fullmatch(r"\d{4}", part):
            years.append(int(part))
        else:
            sys.exit("bad --years value: %r (use 2016-2025, 2019 or 2016,2018)" % part)
    return years


def years_with_captures(captures_jsonl):
    ys = set()
    with open(captures_jsonl, encoding="utf-8-sig") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            try:
                ys.add(int(json.loads(line)["timestamp"][:4]))
            except (ValueError, KeyError, TypeError):
                pass
    return ys


def tail(path, n):
    try:
        lines = Path(path).read_text(encoding="utf-8", errors="replace").splitlines()
    except OSError:
        return []
    return [l[:200] for l in lines[-n:]]


def last_line_with(path, needle):
    hits = [l for l in tail(path, 400) if needle in l]
    return hits[-1][:200] if hits else None


CHILDREN = {}                       # pid -> (proc, tag, log): everything we started that is still running
STOP = threading.Event()            # set on Ctrl-C: every waiting loop gives up and kills its child
STALL_S = 8 * 60                    # replay: no output for this long -> kill the job and skip the domain
ANALYSIS_STALL_S = 30 * 60          # analysis steps are quiet for longer legitimately
DOMAIN_SKIP = {}                    # domain -> reason; set when a replay of it was killed, every other job of that domain stops


JOB = None                          # Windows job object: when run_dynamic ends for ANY reason (crash, console closed, killed), Windows kills every process in it


def make_job():
    """Windows only: one job object with KILL_ON_JOB_CLOSE. Every replay process is assigned to it, so its Chromium and node processes die with run_dynamic
    even if run_dynamic itself is killed (taskkill, closed window, crash) and cannot clean up. Returns the handle, or None if it cannot be made."""
    if os.name != "nt":
        return None
    try:
        import ctypes
        from ctypes import wintypes

        class IO_COUNTERS(ctypes.Structure):
            _fields_ = [(n, ctypes.c_ulonglong) for n in ("ReadOperationCount", "WriteOperationCount", "OtherOperationCount",
                                                         "ReadTransferCount", "WriteTransferCount", "OtherTransferCount")]

        class BASIC(ctypes.Structure):
            _fields_ = [("PerProcessUserTimeLimit", ctypes.c_int64), ("PerJobUserTimeLimit", ctypes.c_int64), ("LimitFlags", wintypes.DWORD),
                        ("MinimumWorkingSetSize", ctypes.c_size_t), ("MaximumWorkingSetSize", ctypes.c_size_t), ("ActiveProcessLimit", wintypes.DWORD),
                        ("Affinity", ctypes.c_size_t), ("PriorityClass", wintypes.DWORD), ("SchedulingClass", wintypes.DWORD)]

        class EXTENDED(ctypes.Structure):
            _fields_ = [("BasicLimitInformation", BASIC), ("IoInfo", IO_COUNTERS), ("ProcessMemoryLimit", ctypes.c_size_t),
                        ("JobMemoryLimit", ctypes.c_size_t), ("PeakProcessMemoryUsed", ctypes.c_size_t), ("PeakJobMemoryUsed", ctypes.c_size_t)]

        k32 = ctypes.WinDLL("kernel32", use_last_error=True)
        k32.CreateJobObjectW.restype = wintypes.HANDLE
        k32.CreateJobObjectW.argtypes = [ctypes.c_void_p, wintypes.LPCWSTR]
        k32.SetInformationJobObject.argtypes = [wintypes.HANDLE, ctypes.c_int, ctypes.c_void_p, wintypes.DWORD]
        k32.AssignProcessToJobObject.argtypes = [wintypes.HANDLE, wintypes.HANDLE]
        job = k32.CreateJobObjectW(None, None)
        if not job:
            return None
        info = EXTENDED()
        info.BasicLimitInformation.LimitFlags = 0x2000          # JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE
        if not k32.SetInformationJobObject(job, 9, ctypes.byref(info), ctypes.sizeof(info)):   # 9 = JobObjectExtendedLimitInformation
            return None
        return (k32, job)
    except Exception:
        return None


def adopt(proc):
    """Put a started child into the job object (Windows). Failure is ignored: kill_tree and the Ctrl-C handler still work."""
    if JOB is None:
        return
    try:
        JOB[0].AssignProcessToJobObject(JOB[1], int(proc._handle))
    except Exception:
        pass


def kill_tree(proc):
    """Kill a child and everything it started (Chromium, node). A plain proc.kill() leaves those running, and then nothing ever ends."""
    try:
        if os.name == "nt":
            subprocess.run(["taskkill", "/F", "/T", "/PID", str(proc.pid)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=30)
        else:
            os.killpg(proc.pid, signal.SIGKILL)
    except Exception:
        try:
            proc.kill()
        except Exception:
            pass


def reap(proc):
    """Wait for a killed child; never forever."""
    try:
        proc.wait(timeout=30)
    except Exception:
        pass


KILLED = {}                          # tag -> capture id that was running when the capture cap killed the job
CAP_RE = re.compile(r"replaying \S+ (\S+) \.\.\.")


def current_capture(log):
    """The capture id on the last 'replaying <timestamp> <id> ...' line of a replay log (fp.py prints one when it starts a capture)."""
    try:
        with open(log, "rb") as f:
            f.seek(0, os.SEEK_END)
            f.seek(max(0, f.tell() - 16384))
            text = f.read().decode("utf-8", "replace")
    except OSError:
        return None
    hits = CAP_RE.findall(text)
    return hits[-1] if hits else None


def run_logged(cmd, log, tag="", capture_s=None, append=False, stall_s=None, dom=None):
    """Run cmd with all its output in the log file. Returns the exit code, or -9 if it was killed because the log stopped growing for STALL_S seconds
    (a hung page or browser), -3 if another job of the same domain was killed, -8 if one capture ran longer than capture_s seconds (the id is left in KILLED[tag]), or -2 if the whole run
    was interrupted. Never waits forever."""
    stall_s = stall_s or STALL_S
    env = dict(os.environ, PYTHONUNBUFFERED="1", PYTHONIOENCODING="utf-8")
    kw = {"creationflags": subprocess.CREATE_NEW_PROCESS_GROUP} if os.name == "nt" else {"start_new_session": True}
    with open(log, "a" if append else "w", encoding="utf-8") as f:
        f.write("$ " + " ".join(cmd) + "\n\n")
        f.flush()
        proc = subprocess.Popen(cmd, stdout=f, stderr=subprocess.STDOUT, env=env, **kw)
        adopt(proc)
        CHILDREN[proc.pid] = (proc, tag, log)
        cap_id, cap_since, cap_check = None, time.time(), 0.0
        try:
            while True:
                try:
                    return proc.wait(timeout=2)
                except subprocess.TimeoutExpired:
                    pass
                if STOP.is_set():
                    kill_tree(proc)
                    reap(proc)
                    return -2
                if dom is not None and dom in DOMAIN_SKIP:              # a sibling job of this domain was killed: the domain is skipped
                    f.write("\n[run_dynamic] stopped: domain skipped (%s)\n" % DOMAIN_SKIP[dom])
                    f.flush()
                    kill_tree(proc)
                    reap(proc)
                    return -3
                try:
                    idle = time.time() - os.path.getmtime(log)
                except OSError:
                    idle = 0
                if capture_s and time.time() - cap_check >= 15:      # one capture may not run longer than capture_s, whatever the log does
                    cap_check = time.time()
                    cid = current_capture(log)
                    if cid != cap_id:
                        cap_id, cap_since = cid, time.time()
                    elif cid and time.time() - cap_since > capture_s:
                        f.write("\n[run_dynamic] killed: capture %s has been running for more than %d minutes.\n" % (cid, capture_s // 60))
                        f.flush()
                        KILLED[tag] = cid
                        kill_tree(proc)
                        reap(proc)
                        return -8
                if idle > stall_s:
                    f.write("\n[run_dynamic] killed: no output for %d minutes (hung page or browser). Run again to resume; finished captures are kept.\n" % (stall_s // 60))
                    f.flush()
                    kill_tree(proc)
                    reap(proc)
                    return -9
        finally:
            CHILDREN.pop(proc.pid, None)


def main():
    argv = sys.argv[1:]
    extra = []
    if "--" in argv:
        i = argv.index("--")
        argv, extra = argv[:i], argv[i + 1:]

    ap = argparse.ArgumentParser(description="replay -> analyze -> oracle -> analyze (with oracle), for every domain and year, in parallel.",
                                 epilog='Everything after "--" is passed to `fp.py replay` (for example --fills, --rewrite-timeout 300, --consent-text "agree|accept").')
    ap.add_argument("-w", "--wayback", required=True, help="folder holding the domain folders, e.g. wayback-output-data/wayback-top100")
    ap.add_argument("-y", "--years", default="2016-2025", help="2016-2025 (default), 2019, or 2016,2018,2021")
    ap.add_argument("-d", "--domains", help="comma-separated domains to run (default: all)")
    ap.add_argument("--dwell", type=int, default=40, help="seconds on the page after load, per load (default 40; every snapshot is loaded twice)")
    ap.add_argument("--workers", type=int, default=5, help="things running at once (default 5, at most %d); each replay is one Chromium, about 1 GB" % MAX_WORKERS)
    ap.add_argument("--stall-minutes", type=int, default=8, help="kill a replay whose log has had no output for this long and SKIP THE DOMAIN (default 8); 0 = never")
    ap.add_argument("--analysis-stall-minutes", type=int, default=30, help="same for the analyze / oracle steps, which can be quiet for longer (default 30); 0 = never")
    ap.add_argument("--capture-minutes", type=int, default=25, help="kill a replay, and skip the domain, when one capture has run longer than this even though the log keeps growing (default 25); 0 = no cap")
    ap.add_argument("--heartbeat", type=int, default=120, help="print which jobs are running every this many seconds (default 120); 0 = off")
    ap.add_argument("--force", action="store_true", help="redo years that are already finished (and every capture in them)")
    ap.add_argument("--redo-analysis", action="store_true", help="run analyze / oracle / analyze again even if nothing was replayed")
    ap.add_argument("--replay-only", action="store_true", help="stop after the replays")
    ap.add_argument("--analysis-only", action="store_true", help="skip the replays; run the three analysis steps on existing runs")
    ap.add_argument("-n", "--dry-run", action="store_true", help="print what would run and stop")
    a = ap.parse_args(argv)

    # ---- checks ----
    if not FP.exists():
        sys.exit("missing %s" % FP)
    if a.workers > MAX_WORKERS:
        print("note: --workers %d is above the limit, using %d" % (a.workers, MAX_WORKERS))
    workers = max(1, min(a.workers, MAX_WORKERS))
    global STALL_S, ANALYSIS_STALL_S
    STALL_S = a.stall_minutes * 60 if a.stall_minutes > 0 else 10 ** 9
    ANALYSIS_STALL_S = a.analysis_stall_minutes * 60 if a.analysis_stall_minutes > 0 else 10 ** 9
    wayback = Path(a.wayback)
    if not wayback.is_dir():
        sys.exit("wayback output folder not found: %s" % wayback)
    do_replay, do_analysis = not a.analysis_only, not a.replay_only
    if do_replay and not a.dry_run:
        try:
            import playwright  # noqa: F401
        except ImportError:
            sys.exit("Playwright is not installed for %s\n  %s -m pip install playwright && %s -m playwright install chromium" % (PY, PY, PY))
        if not (HERE / "src" / "runtime" / "node_modules" / "@babel").is_dir():
            sys.exit("Babel is not installed: cd %s && npm install   (needs node 18+)" % (HERE / "src" / "runtime"))
    if do_analysis and not a.dry_run:
        try:
            import tldextract  # noqa: F401
        except ImportError:
            sys.exit("tldextract is not installed for %s\n  %s -m pip install tldextract" % (PY, PY))

    years = parse_years(a.years)
    if a.domains:
        domains = [d.strip() for d in a.domains.split(",") if d.strip()]
    else:
        domains = sorted(p.name for p in wayback.iterdir() if (p / "captures.jsonl").is_file())
    if not domains:
        sys.exit("no domain folders with captures.jsonl under %s" % wayback)

    LOGS.mkdir(parents=True, exist_ok=True)
    RUNS.mkdir(parents=True, exist_ok=True)
    global JOB
    JOB = make_job() if not a.dry_run else None
    start = time.time()
    lock = threading.Lock()
    done, skipped, nocap, failed, analysed, analysis_failed = [], [], [], [], [], []
    gave_up = []                                        # (domain, year, capture id) that was running when its job was killed; it is skipped on the next run
    skipped_domains = []                                # (domain, reason): skipped this run because a replay stalled

    def elapsed():
        s = int(time.time() - start)
        return "%dh%02dm%02ds" % (s // 3600, s % 3600 // 60, s % 60)

    def say(msg):
        with lock:
            print(msg, flush=True)

    def summary():
        print("\n================ summary (%s) ================" % elapsed())
        print("years replayed:          %d" % len(done))
        print("years already finished:  %d" % len(skipped))
        print("years with no captures:  %d" % len(nocap))
        print("years failed:            %d" % len(failed))
        for dom, y in failed:
            print("    FAILED  %s %d   (log: %s)" % (dom, y, LOGS / ("%s_%d.log" % (dom, y))))
        print("domains skipped (stalled): %d" % len(skipped_domains))
        for dom, reason in skipped_domains:
            print("    SKIPPED %s   %s" % (dom, reason))
        print("captures given up on:    %d" % len(gave_up))
        for dom, y, cid in gave_up:
            print("    SKIPPED %s %d %s   (delete runs/%s/%d/%s/timeout.json and rerun to try again)" % (dom, y, cid, dom, y, cid))
        print("domains analysed:        %d" % len(analysed))
        for dom in analysed:
            print("    %s   -> %s   and   %s" % (dom, ANALYSIS / dom, ANALYSIS / (dom + "_linked")))
        for dom, step in analysis_failed:
            print("    ANALYSIS FAILED  %s (%s)   log: %s" % (dom, step, LOGS / ("%s_%s.log" % (dom, step))))
        try:
            (LOGS / "run_summary.json").write_text(json.dumps({
                "finished": datetime.now().isoformat(), "elapsed": elapsed(), "years_replayed": done, "years_skipped": skipped, "years_without_captures": nocap,
                "years_failed": failed, "captures_given_up": gave_up, "domains_skipped": skipped_domains, "domains_analysed": analysed, "analysis_failed": analysis_failed}, indent=1), encoding="utf-8")
        except OSError:
            pass

    print("wayback:  %s" % wayback)
    print("python:   %s" % PY)
    print("domains:  %d   years: %s   dwell: %ds (x2 loads)   force: %s   workers: %d" % (len(domains), " ".join(map(str, years)), a.dwell, a.force, workers))
    if extra:
        print("extra replay args: %s" % " ".join(extra))
    if a.dry_run:
        print("(dry run)")

    todo = {}                                           # domain -> [years still to replay]
    jobs = []                                           # (tag, domain, year, command, log)
    for n, dom in enumerate(domains, 1):
        site = wayback / dom
        tag_n = "[%d/%d]" % (n, len(domains))
        if not (site / "captures.jsonl").is_file():
            print("%s %s: no captures.jsonl, skipped" % (tag_n, dom))
            continue
        todo[dom] = []
        if not do_replay:
            continue
        have = years_with_captures(site / "captures.jsonl")
        for y in years:
            tag = "%s %s %d" % (tag_n, dom, y)
            if y not in have:
                nocap.append((dom, y))
                print("%s: no captures" % tag)
                continue
            marker = RUNS / dom / str(y) / ".done"
            if marker.exists() and not a.force:
                skipped.append((dom, y))
                print("%s: already finished, skipped (use --force to redo)" % tag)
                continue
            cmd = [PY, str(FP), "replay", str(site), "--year", str(y), "--out", str(RUNS), "--dwell", str(a.dwell)] + (["--force"] if a.force else []) + extra
            jobs.append((tag, dom, y, cmd, LOGS / ("%s_%d.log" % (dom, y))))
            todo[dom].append(y)

    replayed = set()                                    # domains that had at least one replay job this run

    def analysis(dom):
        """analyze -> oracle -> analyze --with-oracle, for one domain. Stops at the first failing step."""
        if dom in DOMAIN_SKIP:
            return
        run_dir, a1, a2 = RUNS / dom, ANALYSIS / dom, ANALYSIS / (dom + "_linked")
        if not a.dry_run and not any(run_dir.glob("*/*/meta.json")):
            say("%s: no finished captures in %s, analysis skipped" % (dom, run_dir))
            return
        needed = a.redo_analysis or dom in replayed or not (a2 / "feature_destination.csv").exists()
        steps = [("analyze", [PY, str(FP), "analyze", str(run_dir), "--out", str(a1)]),
                 ("oracle", [PY, str(FP), "oracle", str(run_dir), "--analysis", str(a1)]),
                 ("analyze2", [PY, str(FP), "analyze", str(run_dir), "--with-oracle", str(a1), "--out", str(a2)])]
        if not needed:
            say("%s: analysis already there (%s), skipped (use --redo-analysis)" % (dom, a2))
            return
        for name, cmd in steps:
            if a.dry_run:
                say("%s: would run %s\n    %s" % (dom, name, " ".join(cmd)))
                continue
            log = LOGS / ("%s_%s.log" % (dom, name))
            if run_logged(cmd, log, "%s %s" % (dom, name), stall_s=ANALYSIS_STALL_S) != 0:
                with lock:
                    analysis_failed.append((dom, name))
                say("%s: %s FAILED, last lines of %s:\n      %s" % (dom, name, log, "\n      ".join(tail(log, 4))))
                return
            line = last_line_with(log, "->") or last_line_with(log, "recall") or ""
            say("%s: %s ok (%s elapsed)   %s" % (dom, name, elapsed(), line))
        if not a.dry_run:
            with lock:
                analysed.append(dom)

    def run_job(job):
        try:
            run_job0(job)
        except Exception as e:                              # whatever went wrong, this year is failed and the run goes on
            tag, dom, y = job[0], job[1], job[2]
            with lock:
                failed.append((dom, y))
                if y in todo.get(dom, []):
                    todo[dom].remove(y)
                last = not todo.get(dom)
            say("%s: CRASHED in run_dynamic: %r" % (tag, e))
            if last and do_analysis and not STOP.is_set():
                try:
                    analysis(dom)
                except Exception as e2:
                    say("%s: analysis CRASHED: %r" % (dom, e2))

    def run_job0(job):
        tag, dom, y, cmd, log = job
        if a.dry_run:
            say("%s: would replay\n    %s" % (tag, " ".join(cmd)))
        else:
            say("%s: replaying (%s elapsed)" % (tag, elapsed()))
            if dom in DOMAIN_SKIP:                              # an earlier year of this domain was killed
                say("%s: skipped (domain skipped: %s)" % (tag, DOMAIN_SKIP[dom]))
                with lock:
                    todo[dom].remove(y)
                return
            code = run_logged(cmd, log, tag, capture_s=a.capture_minutes * 60 or None, dom=dom)
            if code in (-8, -9):                                # stalled or over the capture cap: skip the whole domain, go on to the next
                cid = KILLED.pop(tag, None) or current_capture(log)
                reason = "%s: %s" % (tag, "no log output for %d minutes" % a.stall_minutes if code == -9 else "capture %s over %d minutes" % (cid, a.capture_minutes))
                if cid:                                         # so that a rerun of this domain gets past the capture that hung
                    d = RUNS / dom / str(y) / cid
                    d.mkdir(parents=True, exist_ok=True)
                    (d / "timeout.json").write_text(json.dumps({"given_up": datetime.now().isoformat(), "reason": reason}), encoding="utf-8")
                    with lock:
                        gave_up.append((dom, y, cid))
                with lock:
                    DOMAIN_SKIP.setdefault(dom, reason)
                    skipped_domains.append((dom, reason))
                say("%s: KILLED (%s). Skipping the rest of %s and moving on; finished captures are kept." % (tag, reason, dom))
            ok = code == 0
            if ok and not (RUNS / dom / str(y)).is_dir():
                ok = False                                  # fp.py names the folder after the domain in the captures; it must match the folder name
                say("%s: replay ended but %s was not created (does the folder name match the domain?)" % (tag, RUNS / dom / str(y)))
            if ok:
                (RUNS / dom / str(y) / ".done").write_text(datetime.now().isoformat(), encoding="utf-8")
                with lock:
                    done.append((dom, y))
                say("%s: done (%s elapsed)   %s" % (tag, elapsed(), last_line_with(log, "nav_error") or ""))
            else:
                with lock:
                    failed.append((dom, y))
                say("%s: FAILED%s, last lines of %s:\n      %s" % (tag, " (killed: no output for %d min)" % a.stall_minutes if code == -9 else "", log, "\n      ".join(tail(log, 4))))
        with lock:
            replayed.add(dom)
            todo[dom].remove(y)
            last = not todo[dom]
        if last and do_analysis and not STOP.is_set():     # the domain's last year just finished
            analysis(dom)

    idle = [d for d, ys in todo.items() if not ys]          # nothing to replay for these domains: analyse what exists (decided before any job can finish)
    ex = ThreadPoolExecutor(max_workers=workers)
    futs = [ex.submit(run_job, j) for j in jobs]
    if do_analysis:
        futs += [ex.submit(lambda d=d: analysis(d)) for d in idle]
    pending = set(futs)
    last_beat = time.time()
    try:
        while pending:
            _, pending = wait(pending, timeout=1)
            if a.heartbeat and time.time() - last_beat >= a.heartbeat:
                last_beat = time.time()
                with lock:
                    running = list(CHILDREN.values())
                lines = []
                for proc, tag, log in running:
                    lines.append("    %s   (log quiet for %ds)   %s" % (tag, time.time() - os.path.getmtime(log) if os.path.exists(log) else 0,
                                                                       (tail(log, 1) or [""])[0][:90]))
                say("--- %s elapsed: %d running, %d waiting ---\n%s" % (elapsed(), len(running), max(0, len(pending) - len(running)), "\n".join(lines)))
    except BaseException as e:                          # Ctrl-C, but also any crash of this loop: never leave the children running
        print("\n%s: stopping the running replays (finished captures are kept; run again to resume)" % ("interrupted" if isinstance(e, KeyboardInterrupt) else "run_dynamic crashed (%r)" % e), flush=True)
        STOP.set()
        for proc, _, _ in list(CHILDREN.values()):
            kill_tree(proc)
        ex.shutdown(wait=False, cancel_futures=True)
        summary()
        os._exit(130 if isinstance(e, KeyboardInterrupt) else 1)
    finally:
        ex.shutdown(wait=False)

    summary()
    sys.exit(1 if failed or analysis_failed else 0)


if __name__ == "__main__":
    main()
