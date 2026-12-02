#!/usr/bin/env python3
"""
selftest.py -- does the runtime find the flows it should, with the right feature (API member), and ONLY those?

A synthetic capture whose script holds flows with known answers: string concatenation, JSON, a hash written in JS, SHA-256
through crypto.subtle, XHR header and body, localStorage round trip, await on a native promise, canvas toBlob callback, audio
render, WebGL parameter, Intl key; the known implicit patterns (font probing by width, filter(), feature-test bit string); and
negatives: a constant request, a branch on the user agent, a feature that was requested but not sent. It is replayed twice:

  default    explicit flows only: every probe flow must be ABSENT (implicit labels are opt-in)
  --implicit the probe patterns must appear, as implicit labels
Both runs use the normal two loads (warm-up, then measured). A third run with --no-warm proves the warm-up is what carries a
cookie from the first load to the second (t17) and that nothing from the warm-up load is in the event file.

    python selftest.py            (needs: npm install in ../runtime; playwright + chromium)    prints PASS or FAIL
"""
import json
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
SRC = HERE.parent
sys.path.insert(0, str(SRC))

PAGE = "https://test.example/index.html"
HTML = """<!doctype html><html><head><meta charset="utf-8"><title>t</title></head><body>
<script src="https://test.example/fp.js"></script>
<script>
  // an inline script: the same kind of flow, so inline rewriting is covered too
  fetch('https://inl.vendor.test/i?p=' + encodeURIComponent(navigator.platform));
</script></body></html>"""

JS = r"""
const ua = navigator.userAgent;
const w = screen.width + 'x' + screen.height;
// t1 string concat + encodeURIComponent -> image beacon
new Image().src = 'https://t1.vendor.test/p?ua=' + encodeURIComponent(ua) + '&s=' + w;
// t2 JSON body
fetch('https://t2.vendor.test/c', {method: 'POST', body: JSON.stringify({tz: new Date().getTimezoneOffset(), lang: navigator.language})});
// t3 canvas -> hash written in JS -> sendBeacon
const c = document.createElement('canvas'); c.width = 220; c.height = 40;
const x = c.getContext('2d'); x.font = '14px Arial'; x.fillText('Cwm fjordbank glyphs vext quiz', 2, 15);
const d = c.toDataURL();
function h(s) { let a = 0; for (let i = 0; i < s.length; i++) { a = ((a << 5) - a + s.charCodeAt(i)) | 0; } return a; }
navigator.sendBeacon('https://t3.vendor.test/b', 'cv=' + h(d));
// t4 canvas -> SHA-256 (native, async) -> hex -> fetch
crypto.subtle.digest('SHA-256', new TextEncoder().encode(d)).then(function (buf) {
  const hex = Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
  fetch('https://t4.vendor.test/h?c=' + hex);
});
// t5 XHR: a header and a body
const xhr = new XMLHttpRequest(); xhr.open('POST', 'https://t5.vendor.test/x');
xhr.setRequestHeader('X-W', String(window.innerWidth)); xhr.send(JSON.stringify({p: navigator.platform}));
// t6 negative: constant request
fetch('https://t6.clean.test/ping?v=1');
// t7 localStorage round trip
localStorage.setItem('fp', ua);
setTimeout(function () { fetch('https://t7.vendor.test/?id=' + localStorage.getItem('fp')); }, 50);
// t8 await on a native promise with an object result: ask for two hints, send ONE
(async function () {
  const hv = await navigator.userAgentData.getHighEntropyValues(['platformVersion', 'architecture']);
  fetch('https://t8.vendor.test/?pv=' + hv.platformVersion);
})();
// t9 font probing: width comparison inside if, then push of a constant name
const fonts = ['Arial', 'Verdana', 'Courier New', 'Zzzz Not Installed'];
const span = document.createElement('span'); span.textContent = 'mmmmmmmmmmlli'; span.style.fontSize = '72px'; span.style.position = 'absolute';
document.body.appendChild(span);
span.style.fontFamily = 'monospace'; const base = span.offsetWidth;
const found = [];
for (const f of fonts) { span.style.fontFamily = "'" + f + "',monospace"; if (span.offsetWidth !== base) { found.push(f); } }
fetch('https://t9.vendor.test/f?l=' + found.join(','));
// t10 the same through filter()
const found2 = fonts.filter(function (f) { span.style.fontFamily = "'" + f + "',monospace"; return span.offsetWidth !== base; });
fetch('https://t10.vendor.test/f?l=' + found2.join('|'));
// t11 feature tests as a bit string
let bits = '';
bits += CSS.supports('display', 'grid') ? '1' : '0';
bits += ('share' in navigator) ? '1' : '0';
bits += (typeof navigator.bluetooth !== 'undefined') ? '1' : '0';
fetch('https://t11.vendor.test/b?b=' + bits);
// t12 NEGATIVE: a branch on the user agent must not leak implicitly (only font/feature probes do)
let kind = 'd'; if (navigator.userAgent.indexOf('Mobile') >= 0) { kind = 'm'; }
fetch('https://t12.clean.test/k?' + kind);
// t13 WebGL: the renderer string only (not the vendor, not the version)
try {
  const gl = document.createElement('canvas').getContext('webgl');
  const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  fetch('https://t13.vendor.test/g?r=' + encodeURIComponent(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)));
  gl.getParameter(gl.VERSION);
} catch (e) {}
// t14 Intl: the time zone only (not the locale, which the same call returns)
fetch('https://t14.vendor.test/z?tz=' + Intl.DateTimeFormat().resolvedOptions().timeZone);
// t15 canvas toBlob: the value arrives in a callback
c.toBlob(function (b) { fetch('https://t15.vendor.test/b', {method: 'POST', body: b}); });
// t17 a cookie set on the first load is sent on the second (only a warm-up makes the measured load a "second" load)
(function () {
  const ck = document.cookie;
  if (ck.indexOf('vid=') >= 0) { fetch('https://t17.vendor.test/c?c=' + encodeURIComponent(ck)); }
  else { document.cookie = 'vid=abc123; path=/'; }
})();
// t16 audio: render, read the samples, send their sum
(function () {
  const oac = new OfflineAudioContext(1, 4410, 44100), osc = oac.createOscillator();
  osc.type = 'triangle'; osc.frequency.value = 10000;
  const comp = oac.createDynamicsCompressor(); osc.connect(comp); comp.connect(oac.destination); osc.start(0);
  oac.startRendering().then(function (buf) {
    const ch = buf.getChannelData(0); let s = 0;
    for (let i = 0; i < ch.length; i++) s += Math.abs(ch[i]);
    fetch('https://t16.vendor.test/a?s=' + s);
  });
})();
"""

# destination host -> features that MUST be on the flow (subset check); NOT: features that must not be
EXPLICIT = {
    "t1.vendor.test": {"Navigator.userAgent", "Screen.width", "Screen.height"},
    "t2.vendor.test": {"Date.getTimezoneOffset", "Navigator.language"},
    "t3.vendor.test": {"HTMLCanvasElement.toDataURL"},
    "t4.vendor.test": {"HTMLCanvasElement.toDataURL"},
    "t5.vendor.test": {"Window.innerWidth", "Navigator.platform"},
    "t7.vendor.test": {"Navigator.userAgent", "Storage.getItem"},
    "t8.vendor.test": {"NavigatorUAData.getHighEntropyValues#platformVersion"},
    "inl.vendor.test": {"Navigator.platform"},
    "t13.vendor.test": {"WebGLRenderingContext.getParameter#UNMASKED_RENDERER_WEBGL"},
    "t14.vendor.test": {"Intl.DateTimeFormat.resolvedOptions#timeZone"},
    "t15.vendor.test": {"HTMLCanvasElement.toBlob"},
    "t16.vendor.test": {"OfflineAudioContext.startRendering", "AudioBuffer.getChannelData"},
    "t17.vendor.test": {"Document.cookie"},
}
NOT = {
    "t8.vendor.test": {"NavigatorUAData.getHighEntropyValues#architecture"},
    "t13.vendor.test": {"WebGLRenderingContext.getParameter#UNMASKED_VENDOR_WEBGL", "WebGLRenderingContext.getParameter#VERSION"},
    "t14.vendor.test": {"Intl.DateTimeFormat.resolvedOptions#locale"},
}
CLEAN = {"t6.clean.test", "t12.clean.test"}                       # no labels, in either mode
PROBES = {"t9.vendor.test": {"HTMLElement.offsetWidth"}, "t10.vendor.test": {"HTMLElement.offsetWidth"},
          "t11.vendor.test": {"CSS.supports", "in:Navigator.share", "typeof:Navigator.bluetooth"}}


def run(tmp, implicit, taxonomy, warm=True):
    from playwright.sync_api import sync_playwright
    from driver import run_capture, runtime_script
    from rewriter import Rewriter

    site = tmp / "site"
    (site / "html").mkdir(parents=True, exist_ok=True)
    (site / "external").mkdir(exist_ok=True)
    (site / "html" / "page.html").write_text(HTML, encoding="utf-8")
    (site / "external" / "fp.js").write_text(JS, encoding="utf-8")
    cap = {"capture_id": "selftest", "timestamp": "20200101000000", "year": 2020, "domain": "test.example", "page_url": PAGE,
           "site_dir": str(site), "html": "html/page.html",
           "external": [{"script_url": "https://test.example/fp.js", "file": "external/fp.js", "served": True}], "summary": {}}
    opts = {"dwell": 4, "headed": False, "blocked_as": "empty", "consent_text": None, "nav_timeout": 30, "chromium_path": None,
            "user_agent": None, "use_fills": False, "implicit": implicit, "warm": warm}
    out = tmp / ("runs_implicit" if implicit else ("runs_default" if warm else "runs_nowarm"))
    rw = Rewriter(tmp / "cache")
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        t = browser.new_context()
        opts["user_agent"] = t.new_page().evaluate("navigator.userAgent").replace("HeadlessChrome", "Chrome")
        t.close()
        res = run_capture(browser, cap, opts, out, runtime_script(implicit), rw)
        browser.close()
    rw.close()
    d = out / "2020" / "selftest"
    ev = [json.loads(x) for x in (d / "capture.jsonl").read_text(encoding="utf-8").splitlines() if x.strip()]
    meta = json.loads((d / "meta.json").read_text(encoding="utf-8"))
    return ev, meta


def flows_by_host(ev):
    flows = {}
    for r in ev:
        if r.get("k") != "flow":
            continue
        u = r.get("url") or ""
        host = u.split("/")[2] if "://" in u else (u or None)
        feats, imp, det = flows.setdefault(host, (set(), set(), set()))
        for part in r["parts"].values():
            for l in part:
                feats.add(l["f"])
                if l["imp"]:
                    imp.add(l["f"])
                if l.get("d"):
                    det.add((l["f"], l["d"]))
    return flows


def check(name, ok, detail=""):
    print("%-5s %s%s" % ("ok" if ok else "FAIL", name, ("   " + str(detail)) if detail and not ok else ""))
    return 0 if ok else 1


def main():
    tax = json.loads((SRC / "taxonomy" / "taxonomy.json").read_text(encoding="utf-8"))
    tmp = Path(tempfile.mkdtemp(prefix="fp_selftest_"))
    bad = 0
    for implicit in (False, True):
        mode = "implicit" if implicit else "default"
        print("\n=== %s mode ===" % mode)
        ev, meta = run(tmp, implicit, tax)
        flows = flows_by_host(ev)
        print("events:", meta["counts"])
        print("instrumentation:", meta["instrumentation"], " hooked:", meta["features_hooked"], " missing:", meta["features_missing"])
        for h, (f, i, d) in sorted(flows.items(), key=lambda kv: str(kv[0])):
            print("  %-18s %s%s" % (h, sorted(f), ("  implicit: %s" % sorted(i)) if i else ""))
        print()

        bad += check("[%s] the runtime ran and hooked the features" % mode, meta["runtime_alive"] and (meta["features_hooked"] or 0) > 100,
                     meta["features_hooked"])
        bad += check("[%s] two loads: warm-up recorded, and only the measured load is in the event file (one init of the page itself; Playwright's initial about:blank also reports one)" % mode,
                     meta["warm"] and meta["warm_load_s"] is not None and sum(1 for e in ev if e.get("k") == "init" and e.get("fr") == "top" and e.get("url", "").startswith("https://test.example")) == 1,
                     (meta["warm"], meta["warm_load_s"]))
        gated = {i for i, f in tax["features"].items() if f.get("desktop") is False}
        want_missing = gated if implicit else {i for i in gated if tax["features"][i]["tier"] != "probe"}
        bad += check("[%s] every feature is hookable in this Chromium except the desktop:false ones" % mode,
                     set(meta["features_missing"] or []) == want_missing, sorted(set(meta["features_missing"] or []) ^ want_missing))
        bad += check("[%s] no script failed to parse; no page errors" % mode,
                     not any(k for k in meta["instrumentation"] if k not in ("ok", "cached")) and not [e for e in meta["errors"] if e.startswith("pageerror")],
                     (meta["instrumentation"], meta["errors"][:3]))
        for host, want in EXPLICIT.items():
            got = flows.get(host, (set(), set(), set()))[0]
            bad += check("[%s] %-16s carries %s" % (mode, host, sorted(want)), want <= got, "got %s" % sorted(got))
        for host, no in NOT.items():
            got = flows.get(host, (set(), set(), set()))[0]
            bad += check("[%s] %-16s does NOT carry %s" % (mode, host, sorted(no)), not (no & got), "got %s" % sorted(got))
        bad += check("[%s] t7: the localStorage key is recorded as the detail" % mode,
                     ("Storage.getItem", "local:fp") in flows.get("t7.vendor.test", (0, 0, set()))[2], flows.get("t7.vendor.test"))
        for host in sorted(CLEAN):
            bad += check("[%s] %-16s carries no labels" % (mode, host), host not in flows, flows.get(host))
        for host, want in PROBES.items():
            got = flows.get(host, (set(), set(), set()))
            if implicit:
                bad += check("[implicit] %-16s carries %s as IMPLICIT labels" % (host, sorted(want)), want <= got[1], "got %s" % sorted(got[1]))
            else:
                bad += check("[default] %-16s carries no labels (probes are opt-in)" % host, host not in flows, flows.get(host))
        reads = {(r["f"], r["s"].rsplit("/", 1)[-1]): r for r in ev if r.get("k") == "read" and r.get("s")}
        sw = reads.get(("Screen.width", "fp.js"))
        bad += check("[%s] the read event carries the value (Screen.width = 1280)" % mode, bool(sw) and sw.get("v") == 1280, sw)
        bad += check("[%s] a label event exists for the reader script" % mode,
                     any(r.get("k") == "label" and r["f"] == "Navigator.userAgent" and r["r"].endswith("fp.js") for r in ev))
    print("\n=== no-warm run (comparison mode) ===")
    ev, meta = run(tmp, False, tax, warm=False)
    flows = flows_by_host(ev)
    bad += check("[no-warm] meta says warm=False", meta["warm"] is False)
    bad += check("[no-warm] t17 (cookie from a first load) is NOT sent: there was no first load", "t17.vendor.test" not in flows, flows.get("t17.vendor.test"))
    bad += check("[no-warm] the other flows are unchanged (t1 still carries its features)", EXPLICIT["t1.vendor.test"] <= flows.get("t1.vendor.test", (set(),))[0])
    print("\n%s: %d problem(s)" % ("PASS" if not bad else "FAIL", bad))
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
