"""
chrome_instrument.py -- builds the JS instrumentation shim injected into
every page via Playwright's `page.add_init_script()`, running before any
site script. This is the Chrome/CDP equivalent of js_instrument_settings.py.

OpenWPM's js_instrument is a Firefox WebExtension that does this wrapping
for you; Chromium has no equivalent shipped instrumentation, so this file
writes the wrapper itself. To keep the two pipelines directly comparable,
the property/method list instrumented here is pulled from the exact same
fp_flow_analyzer.py tables js_instrument_settings.py uses -- if you extend
one tool's signal tables, both dynamic pipelines pick it up automatically.

Every wrapped read/call is pushed to `window.__fp_calls` as
{symbol, kind, value, args, stack}, which chrome_crawl.py pulls out via
page.evaluate() after each visit and writes to a sidecar file -- playing
the same role as OpenWPM's `javascript` SQLite table, just self-contained
instead of going through a framework's storage plumbing.
"""
import json

import fp_flow_analyzer as fpa

# navigator.* accessor properties to instrument (getter wrap)
NAVIGATOR_PROPS = sorted(set(fpa.NAV_ONLY) | {
    "hardwareConcurrency", "deviceMemory", "maxTouchPoints",
})
# screen.* accessor properties
SCREEN_PROPS = sorted(fpa.SCREEN_PROPS)
# plain methods to wrap (object path, method name)
METHOD_TARGETS = [
    ("navigator", "getBattery"),
    ("navigator.mediaDevices", "enumerateDevices"),
    ("navigator.userAgentData", "getHighEntropyValues"),
    ("Intl.DateTimeFormat.prototype", "resolvedOptions"),
    ("Date.prototype", "getTimezoneOffset"),
    ("CanvasRenderingContext2D.prototype", "toDataURL"),
    ("HTMLCanvasElement.prototype", "toDataURL"),
    ("CanvasRenderingContext2D.prototype", "getImageData"),
    ("CanvasRenderingContext2D.prototype", "measureText"),
    ("OfflineAudioContext.prototype", "createOscillator"),
    ("BaseAudioContext.prototype", "createOscillator"),
    ("BaseAudioContext.prototype", "createDynamicsCompressor"),
    ("WebGLRenderingContext.prototype", "getParameter"),
    ("WebGLRenderingContext.prototype", "getSupportedExtensions"),
    ("WebGL2RenderingContext.prototype", "getParameter"),
    ("WebGL2RenderingContext.prototype", "getSupportedExtensions"),
    # sinks -- where a collected value could leave the page
    ("window", "fetch"),
    ("navigator", "sendBeacon"),
    ("XMLHttpRequest.prototype", "open"),
    ("XMLHttpRequest.prototype", "send"),
    ("Storage.prototype", "setItem"),
    # behavioral listeners -- logged by the event *name* argument, see JS below
    ("EventTarget.prototype", "addEventListener"),
]
# LISTEN_EVENTS' keys (mousemove, keydown, ...) are matched client-side
# against addEventListener's first argument -- see LISTEN_EVENT_NAMES below.
LISTEN_EVENT_NAMES = sorted(fpa.LISTEN_EVENTS)


def _build_shim() -> str:
    return """
(() => {
  if (window.__fp_calls) return;              // avoid double-injection
  window.__fp_calls = [];
  window.__fp_shim_loaded = true;              // set immediately -- lets chrome_crawl.py
                                                 // tell "shim never injected" apart from
                                                 // "shim injected but nothing instrumented fired"
  const NAV_PROPS = %(nav_props)s;
  const SCREEN_PROPS = %(screen_props)s;
  const METHOD_TARGETS = %(method_targets)s;
  const LISTEN_EVENT_NAMES = new Set(%(listen_events)s);

  function record(symbol, kind, value, args) {
    try {
      window.__fp_calls.push({
        symbol, kind,
        value: safeStringify(value),
        args: (args || []).map(safeStringify),
        stack: (new Error()).stack || null,
        t: Date.now(),
      });
    } catch (e) { /* never let instrumentation break the page */ }
  }
  function safeStringify(v) {
    try {
      if (typeof v === 'string') return v.length > 500 ? v.slice(0, 500) + '...' : v;
      if (v === null || v === undefined) return v;
      if (typeof v === 'object') return JSON.stringify(v).slice(0, 500);
      return String(v);
    } catch (e) { return '[unstringifiable]'; }
  }

  function wrapGetter(obj, prop, symbol) {
    try {
      const desc = Object.getOwnPropertyDescriptor(obj, prop)
                || Object.getOwnPropertyDescriptor(Object.getPrototypeOf(obj), prop);
      if (!desc || !desc.get) return;
      const orig = desc.get;
      Object.defineProperty(obj, prop, {
        configurable: true,
        get() { const v = orig.call(this); record(symbol, 'get', v, []); return v; },
      });
    } catch (e) { /* property may not exist in this browser/version */ }
  }

  function wrapMethod(pathStr, method) {
    try {
      const path = pathStr.split('.');
      let obj = window;
      for (const p of path) obj = obj[p];
      if (!obj || typeof obj[method] !== 'function') return;
      const symbol = pathStr + '.' + method;
      const orig = obj[method];
      obj[method] = function (...args) {
        if (symbol.endsWith('addEventListener')) {
          const evtName = args[0];
          if (!LISTEN_EVENT_NAMES.has(evtName)) return orig.apply(this, args);
          record('addEventListener:' + evtName, 'call', null, []);
          return orig.apply(this, args);
        }
        const result = orig.apply(this, args);
        record(symbol, 'call', result, args);
        return result;
      };
      obj[method].__fpWrapped = true;
    } catch (e) { /* leave unwrapped rather than break the page */ }
  }

  for (const p of NAV_PROPS) wrapGetter(Navigator.prototype, p, 'navigator.' + p);
  for (const p of SCREEN_PROPS) wrapGetter(Screen.prototype, p, 'screen.' + p);
  for (const [pathStr, method] of METHOD_TARGETS) wrapMethod(pathStr, method);
})();
""" % {
        "nav_props": json.dumps(NAVIGATOR_PROPS),
        "screen_props": json.dumps(SCREEN_PROPS),
        "method_targets": json.dumps(METHOD_TARGETS),
        "listen_events": json.dumps(LISTEN_EVENT_NAMES),
    }


INIT_SCRIPT = _build_shim()

if __name__ == "__main__":
    print(INIT_SCRIPT)
