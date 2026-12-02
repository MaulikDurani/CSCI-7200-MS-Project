/*
 * runtime.js -- the one script injected into every page of a replay (Playwright add_init_script, every frame, before any page code).
 * It replaces v1's hooks.js + taint_runtime.js, which were two init scripts joined by a window property.
 *
 * Configuration (window.__FP_CFG, set by the driver from src/taxonomy/taxonomy.json) and the output channel (window.__fp_emit) are
 * captured and deleted at start, so page code never sees them.
 *
 * 1. SOURCES  Each feature of the taxonomy (one Chrome API member: Navigator.userAgent, Screen.width, HTMLCanvasElement.toDataURL,
 *             ...) is hooked where the browser defines it. A read logs a `read` event (who read what, with the value) and the result
 *             is LABELLED: a string or number is boxed (a String/Number object) and carries a set of label ids; an object gets its
 *             labels through a WeakMap. A label id is interned from (feature, reader script, class, detail). Booleans cannot be boxed.
 *             Refinements (taxonomy `refine`): getParameter(pname) -> one feature per parameter; getHighEntropyValues and
 *             resolvedOptions -> one feature per key of the result; Storage.getItem(key) -> the key is recorded as `d`.
 * 2. FLOW     instrument.js rewrites the page's own code so every operator, property access, call and template goes through `$$t`
 *             (below). A box survives +, templates, slicing, JSON, btoa, encodeURIComponent, hashing, arrays/objects, await/then and
 *             localStorage round trips. A native function gets unboxed arguments; its result gets the union of what went in.
 * 3. SINKS    fetch, XHR, sendBeacon, WebSocket, EventSource/Worker, src/href/action setters, setAttribute, location, window.open,
 *             cookie and storage writes, postMessage, innerHTML are checked BEFORE unboxing. A `flow` event says: these features (read
 *             by these scripts) were in the url / body / headers of this call, written by this script, class cls.
 * 4. IMPLICIT Off unless cfg.implicit. When on: probe-tier features (layout measurements, feature tests) are hooked and the
 *             patterns `'x' in window`, `typeof window.x`, if/?:/filter/map on a probe value leave "implicit" labels.
 *
 * Events (JSON lines through __fp_emit): init, read, label, flow, dyn, sum. The driver adds req, cdp, instr, meta.
 * Not tracked (state these in the paper): booleans, destructuring, x++, optional chains, direct eval, code built at run time,
 * inline event-handler attributes, Workers and cross-origin frames (a Worker starts clean), per-character labels, typed arrays
 * longer than MAXELEM element by element.
 */
(() => {
  'use strict';
  const EMIT0 = window.__fp_emit;
  const CFG = window.__FP_CFG;
  try { delete window.__fp_emit; } catch (e) {}
  try { delete window.__FP_CFG; } catch (e) {}
  if (typeof EMIT0 !== 'function' || !CFG) return;
  const IMPLICIT = !!CFG.implicit;
  const TABLES = CFG.tables || {};

  const MAXSET = 24, MAXELEM = 300000, DEEP = 3, BUDGET = 400, VMAX = 4096, CAP = 2000;
  const perfNow = performance.now.bind(performance);
  const T0 = perfNow();
  const FRAME = window === window.top ? 'top' : 'sub';
  const emit = (o) => { try { EMIT0(JSON.stringify(o)); } catch (e) {} };

  // wrappers must look native, also to the instrumented code's own isNative() check
  const nativeToString = Function.prototype.toString;
  const nativeText = new WeakMap();
  const nativeLike = new WeakSet();
  const fakeToString = function toString() { const n = nativeText.get(this); return n !== undefined ? n : nativeToString.call(this); };
  nativeText.set(fakeToString, nativeToString.call(nativeToString));
  Object.defineProperty(Function.prototype, 'toString', { value: fakeToString, writable: true, configurable: true });
  function asNative(w, orig) { try { nativeText.set(w, nativeToString.call(orig)); } catch (e) {} nativeLike.add(w); return w; }

  // ---------------------------------------------------------------- labels ----
  const LABELS = [];                 // id -> {f: feature, r: reader script, c: 'src'|'probe', i: implicit?, d: detail}
  const LKEY = new Map();
  function labelId(f, r, c, imp, d, quiet) {
    const k = f + '|' + r + '|' + c + '|' + (imp ? 1 : 0) + '|' + (d || '');
    let id = LKEY.get(k);
    if (id === undefined) {
      id = LABELS.length; LABELS.push({ f: f, r: r, c: c, i: !!imp, d: d || null }); LKEY.set(k, id);
      if (!imp && !quiet) emit({ k: 'label', t: Math.round(perfNow() - T0), f: f, r: r, c: c, d: d || undefined, fr: FRAME });   // who read what, flow or no flow
    }
    return id;
  }
  function union(a, b) {
    if (!a || !a.length) return b && b.length ? b : null;
    if (!b || !b.length || a === b) return a;
    const out = []; let i = 0, j = 0;
    while (i < a.length || j < b.length) {
      const x = i < a.length ? a[i] : Infinity, y = j < b.length ? b[j] : Infinity;
      if (x === y) { out.push(x); i++; j++; } else if (x < y) { out.push(x); i++; } else { out.push(y); j++; }
      if (out.length >= MAXSET) break;
    }
    return out;
  }
  const PRIM = new WeakMap();        // box -> primitive
  const LAB = new WeakMap();         // box or object -> label set
  const isObj = (v) => (typeof v === 'object' && v !== null) || typeof v === 'function';
  const u = (v) => { if (typeof v === 'object' && v !== null) { const p = PRIM.get(v); return p !== undefined ? p : v; } return v; };
  const lab = (v) => (isObj(v) ? LAB.get(v) || null : null);
  function box(p, L) {
    if (!L || !L.length || p === null || p === undefined) return p;
    const ty = typeof p;
    let b;
    if (ty === 'string') b = new String(p);
    else if (ty === 'number') b = new Number(p);
    else if (ty === 'object' || ty === 'function') { const old = LAB.get(p); const L2 = union(old, L); if (L2) LAB.set(p, L2); return p; }
    else return p;                                   // booleans, bigint, symbol: not boxed
    PRIM.set(b, p); LAB.set(b, L);
    return b;
  }
  function withMore(v, L) {          // add labels to a value that may already be a box
    if (!L || !L.length) return v;
    if (typeof v === 'object' && v !== null && PRIM.has(v)) return box(PRIM.get(v), union(LAB.get(v), L));
    return box(v, union(lab(v), L));
  }
  const probeOnly = (L) => { if (!L) return null; const o = L.filter((i) => LABELS[i].c === 'probe'); return o.length ? o : null; };
  const asImplicit = (L) => {
    if (!L) return null;
    const o = []; for (const i of L) { const l = LABELS[i]; if (l.c === 'probe') o.push(labelId(l.f, l.r, l.c, true, l.d)); }
    return o.length ? o.sort((a, b) => a - b) : null;
  };

  function plainish(o) {
    const s = Object.prototype.toString.call(o);
    return s === '[object Object]' || s === '[object Array]';
  }
  const isHost = (o) => isObj(o) && typeof o !== 'function' && !plainish(o);
  function deepLab(v, depth, st) {
    if (!isObj(v)) return null;
    st = st || { n: BUDGET };
    let L = LAB.get(v) || null;
    if (depth === undefined) depth = DEEP;
    if (depth <= 0 || typeof v === 'function' || !plainish(v)) return L;
    try {
      const ks = Object.keys(v);
      for (let i = 0; i < ks.length && st.n-- > 0; i++) {
        const x = v[ks[i]];
        if (isObj(x)) L = union(L, deepLab(x, depth - 1, st));
      }
    } catch (e) {}
    return L;
  }
  const argsLab = (args) => { let L = null; const st = { n: BUDGET }; for (let i = 0; i < args.length; i++) L = union(L, deepLab(args[i], DEEP, st)); return L; };

  // ---------------------------------------------------------------- stack ----
  const URL_RE = /(https?:\/\/[^\s)]+?)(?::\d+){1,2}\)?\s*$/;
  function stackUrls() {
    let s = '';
    try { s = new Error().stack || ''; } catch (e) { return []; }
    const out = [];
    for (const line of s.split('\n')) {
      const m = URL_RE.exec(line);
      if (m && out.indexOf(m[1]) < 0) { out.push(m[1]); if (out.length >= 3) break; }
    }
    return out;
  }
  const where = () => { const s = stackUrls(); return s[0] || (location.href.split('#')[0] + '#inline'); };

  // ------------------------------------------------------- value summaries ----
  let busy = false;                  // true while the runtime itself runs: its own reads of hooked APIs are never logged or labelled
  function pv(v) {
    const was = busy; busy = true;
    try { return pv0(v); } catch (e) { return { v: '[?]' }; } finally { busy = was; }
  }
  function pv0(v) {
    const t = typeof v;
    if (v === null || v === undefined) return { v: String(v) };
    if (t === 'string') return v.length > VMAX ? { v: v.slice(0, VMAX), len: v.length, trunc: 1 } : { v: v, len: v.length };
    if (t === 'number' || t === 'boolean') return { v: v };
    if (t === 'function') return { v: '[function]' };
    if (ArrayBuffer.isView(v) || v instanceof ArrayBuffer)
      return { v: '[' + ((v.constructor && v.constructor.name) || 'buffer') + ' len=' + (v.length !== undefined ? v.length : v.byteLength) + ']' };
    if (typeof Blob !== 'undefined' && v instanceof Blob) return { v: '[Blob size=' + v.size + ']' };
    if (Array.isArray(v) || plainish(v)) {
      let s = JSON.stringify(v);
      if (s === undefined) s = '[?]';
      return s.length > VMAX ? { v: s.slice(0, VMAX), len: s.length, trunc: 1, json: 1 } : { v: s, json: 1 };
    }
    return { v: '[' + Object.prototype.toString.call(v).slice(8, -1) + ']' };
  }

  // read events: identical consecutive ones are merged into one carrying n; a safety cap per (feature, script)
  const seen = new Map();
  let pend = null;
  function sendPend() { if (!pend) return; const p = pend; pend = null; if (p.n > 1) p.e.n = p.n; emit(p.e); }
  function readEvent(f, d, reader, summary) {
    const key = f + '|' + reader;
    const c = (seen.get(key) || 0) + 1;
    seen.set(key, c);
    if (c > CAP) return;
    const e = { k: 'read', t: Math.round(perfNow() - T0), f: f, s: reader, fr: FRAME };
    if (d) e.d = d;
    Object.assign(e, summary);
    const sig = key + '|' + (d || '') + '|' + (summary.v === undefined ? '' : summary.v) + '|' + (summary.len || '');
    if (pend && pend.sig === sig) { pend.n++; return; }
    sendPend();
    pend = { sig: sig, e: e, n: 1 };
  }
  setInterval(sendPend, 300);
  addEventListener('pagehide', sendPend);
  document.addEventListener('visibilitychange', sendPend);

  // -------------------------------------------------------------- sources ----
  let PEND = null;                   // probe labels of comparisons / probe booleans seen since the last p0()
  function relabelDeep(v, L, depth) {          // fresh API results: box primitive members in place so reads of them stay labelled
    if (!isObj(v)) return box(v, L);
    box(v, L);
    if (depth <= 0 || typeof v === 'function') return v;
    try {
      if (!Object.isFrozen(v) && plainish(v)) {
        for (const k of Object.keys(v)) {
          const x = v[k], ty = typeof x;
          if (ty === 'string' || ty === 'number') v[k] = box(x, L);
          else if (isObj(x)) relabelDeep(x, L, depth - 1);
        }
      }
    } catch (e) {}
    return v;
  }
  function labelPromise(p, L) {
    if (p && typeof p.then === 'function') { try { LAB.set(p, union(LAB.get(p), L)); } catch (e) {} }
    return p;
  }
  // a plain result object whose keys are separate features (getHighEntropyValues, resolvedOptions): box each key with its own label
  function relabelKeys(v, F, reader) {
    if (!isObj(v) || Object.isFrozen(v)) return v;
    try {
      for (const k of Object.keys(v)) {
        const x = v[k], ty = typeof x;
        if (x === undefined || x === null || ty === 'boolean') continue;
        const L = [labelId(F.id + '#' + k, reader, 'src', false, null, true)];
        if (ty === 'string' || ty === 'number') v[k] = box(x, L);
        else if (isObj(x)) relabelDeep(x, L, 2);
      }
    } catch (e) {}
    return v;
  }
  const detailOf = (args, idx) => (Array.isArray(idx) ? idx : [idx]).map((i) => String(u(args[i]))).join(',');

  // the result of one hooked read -> event + labelled value
  function srcResult(F, ths, args, v) {
    if (busy) return v;
    busy = true;
    try {
      const reader = where();
      const R = F.refine;
      const c = F.tier === 'probe' ? 'probe' : 'src';
      let fid = F.id, d = null;
      if (R && R.by === 'arg') {
        if (R.as === 'id') { const a = u(args[R.index]); fid = F.id + '#' + ((R.table && TABLES[R.table] && TABLES[R.table][a]) || (typeof a === 'number' ? '0x' + a.toString(16).toUpperCase().padStart(4, '0') : String(a))); }
        else d = detailOf(args, R.index);
      } else if (R && R.by === 'arg_field') {
        const a = u(args[R.index]); d = isObj(a) ? String(u(a[R.field])) : String(a);
      }
      if (F.id === 'Storage.getItem') { try { d = (ths === window.localStorage ? 'local:' : 'session:') + d; } catch (e) {} }
      const keys = R && R.by === 'result_keys';
      const base = keys ? labelId(F.id, reader, c, false, null) : null;   // "this script read this feature" (the per-key ids are quiet)
      const L = keys ? null : [labelId(fid, reader, c, false, d)];

      if (F.result && F.result.indexOf('out_arg:') === 0) {                // the call filled one of its arguments
        const n = +F.result.slice(8);
        if (isObj(args[n])) box(args[n], L);
        readEvent(fid, d, reader, pv(args[n]));
        return v;
      }
      if (F.value === 'promise' && v && typeof v.then === 'function') {
        const p2 = v.then((res) => {
          const was = busy; busy = true;
          try { readEvent(fid, d, reader, pv(res)); } finally { busy = was; }
          return keys ? relabelKeys(res, F, reader) : (c === 'probe' && typeof res === 'boolean' ? res : relabelDeep(res, L, 2));
        });
        return p2;
      }
      if (v === undefined || v === null) { readEvent(fid, d, reader, pv(v)); return v; }
      readEvent(fid, d, reader, pv(v));
      if (typeof v === 'boolean') { if (c === 'probe') PEND = union(PEND, L); return v; }
      if (keys) return relabelKeys(v, F, reader);
      if (c === 'probe') return (typeof v === 'number' || typeof v === 'string' || isObj(v)) ? box(v, L) : v;
      if (typeof v === 'object' && typeof v.then === 'function') return labelPromise(v, L);
      return relabelDeep(v, L, 2);
    } finally { busy = false; }
  }

  // ------------------------------------------------------------ the hooks ----
  const desc = (o, n) => { try { return Object.getOwnPropertyDescriptor(o, n); } catch (e) { return undefined; } };
  const proto = (n) => { try { return window[n] && window[n].prototype; } catch (e) { return undefined; } };
  function startsFor(F) {
    if (F.interface === 'Window') return [window, proto('Window')];
    let C;
    try { C = window; for (const n of F.interface.split('.')) C = C[n]; } catch (e) { return []; }
    if (!C) return [];
    return F.static ? [C] : [C.prototype];
  }
  function findOwner(starts, member) {
    for (const st of starts) {
      for (let o = st; o && o !== Object.prototype && o !== Function.prototype; o = Object.getPrototypeOf(o)) {
        const d = desc(o, member);
        if (d) return { o: o, d: d };
      }
    }
    return null;
  }
  // several features can map to one definition (DOMRect.width and DOMRectReadOnly.width): the receiver decides
  function pick(list, ths) {
    if (list.length === 1) return list[0];
    try {
      for (let p = ths; p; p = Object.getPrototypeOf(p)) {
        const nm = p.constructor && p.constructor.name;
        for (const F of list) if (F.interface === nm) return F;
      }
    } catch (e) {}
    return list[0];
  }
  function beforeCall(F, args) {     // callback results (toBlob(cb)): label what the callback receives
    if (F.result && F.result.indexOf('callback:') === 0 && !busy) {
      const n = +F.result.slice(9), cb = args[n];
      if (typeof cb === 'function') {
        const reader = where();
        const L = [labelId(F.id, reader, 'src', false, null)];
        args[n] = function (x) { if (isObj(x)) box(x, L); return cb.apply(this, arguments); };
      }
    }
  }

  const hooked = [], missing = [];
  (function install() {
    const groups = new Map();        // owner -> Map(member -> [features])
    for (const F of CFG.features) {
      if (F.tier === 'probe' && !IMPLICIT) continue;
      const f = findOwner(startsFor(F), F.member);
      if (!f) { missing.push(F.id); continue; }
      let m = groups.get(f.o); if (!m) groups.set(f.o, m = new Map());
      let g = m.get(F.member); if (!g) m.set(F.member, g = { d: f.d, list: [] });
      g.list.push(F);
    }
    groups.forEach((m, o) => m.forEach((g, member) => {
      const d = g.d, list = g.list;
      try {
        if (d.get) {
          const og = d.get;
          const gt = { [member]() { const v = og.call(this); return srcResult(pick(list, this), this, [], v); } }[member];
          asNative(gt, og);
          Object.defineProperty(o, member, { get: gt, set: d.set, enumerable: d.enumerable, configurable: true });
        } else if (typeof d.value === 'function') {
          const of = d.value;
          const w = { [member](...a) {
            const F = pick(list, this);
            beforeCall(F, a);
            const r = of.apply(this, a);
            return srcResult(F, this, a, r);
          } }[member];
          asNative(w, of);
          Object.defineProperty(o, member, { value: w, writable: d.writable, enumerable: d.enumerable, configurable: true });
        } else { list.forEach((F) => missing.push(F.id)); return; }
        list.forEach((F) => hooked.push(F.id));
      } catch (e) { list.forEach((F) => missing.push(F.id)); }
    }));
  })();

  // --------------------------------------------------------------- natives ----
  const NATIVE = new WeakMap();
  function isNative(f) {
    if (nativeLike.has(f)) return true;
    let r = NATIVE.get(f);
    if (r === undefined) {
      try { r = /\{\s*\[native code\]\s*\}\s*$/.test(Function.prototype.toString.call(f)); } catch (e) { r = true; }
      NATIVE.set(f, r);
    }
    return r;
  }
  // natives that store their arguments inside a container: they keep the boxes (and the container gets the labels)
  const KEEP = new Set(['push', 'unshift', 'splice', 'fill', 'set', 'add', 'append', 'concat', 'assign', 'setItem', 'setRequestHeader', 'defineProperty', 'from', 'of']);
  const BOOLISH = new Set(['includes', 'startsWith', 'endsWith', 'test', 'has', 'every', 'some', 'isArray', 'isNaN', 'isFinite', 'isInteger']);

  function post(r, L, f) {
    if (!L) return r;
    if (isObj(r)) { if (typeof r !== 'function' && r !== window && !(r instanceof Node)) box(r, L); return r; }
    if (typeof r === 'boolean' || r === undefined || r === null) return r;
    return box(r, L);
  }

  // ----------------------------------------------------------------- sinks ----
  const XHR = new WeakMap();         // xhr -> {m, url, uL, hL}
  const WSI = new WeakMap();         // ws -> {url, uL}
  const dynSeen = new Set();
  const describeLabels = (L) => L.map((i) => { const l = LABELS[i]; const o = { f: l.f, r: l.r, c: l.c, imp: l.i }; if (l.d) o.d = l.d; return o; });
  // cls: network (leaves the page by itself), resource (a load the page starts: img/script/iframe/link), navigation (location, links,
  // forms), storage (cookie, localStorage, sessionStorage), message (postMessage), markup (innerHTML)
  function flow(sink, url, parts, extra) {
    let any = null;
    for (const k in parts) any = union(any, parts[k]);
    if (!any) return;
    let dest = null;
    try { dest = url ? new URL(String(u(url)), location.href).href : null; } catch (e) { dest = String(u(url)); }
    const st = stackUrls();
    const e = { k: 'flow', t: Math.round(perfNow() - T0), sink: sink, url: dest && dest.length > 400 ? dest.slice(0, 400) : dest,
                writer: st[0] || (location.href.split('#')[0] + '#inline'), stack: st, fr: FRAME, parts: {} };
    for (const k in parts) if (parts[k]) e.parts[k] = describeLabels(parts[k]);
    if (extra) for (const x in extra) e[x] = extra[x];
    emit(e);
  }
  // what a non-network sink was given (first PAY chars), so the value check can look for the data in it; network sinks are checked against the request log
  const PAY = 2000;
  function pay(x) { try { const r = pv(u(x)).v; return typeof r === 'string' ? r.slice(0, PAY) : String(r); } catch (e) { return undefined; } }
  const RE_SRC_ATTR = /^(src|href|action|data|poster|formaction|ping)$/i;
  function attrCls(attr, tag) {
    attr = attr.toLowerCase();
    if (attr === 'src' || attr === 'data' || attr === 'poster') return 'resource';
    if (attr === 'href') return tag === 'link' ? 'resource' : 'navigation';
    if (attr === 'ping') return 'network';
    return 'navigation';
  }

  function sinkCall(f, ths, args) {            // called with the ORIGINAL (boxed) arguments, before unboxing
    try {
      if (f === window.fetch) {
        const inp = args[0], init = args[1];
        const isReq = isObj(inp) && !PRIM.has(inp);
        let bL = null, hL = null;
        if (isObj(init)) { bL = deepLab(init.body); hL = deepLab(init.headers); }
        flow('fetch', isReq ? inp.url : inp, { url: isReq ? null : lab(inp), body: union(bL, isReq ? LAB.get(inp) : null), headers: hL },
          { cls: 'network', method: (isObj(init) && init.method) || 'GET' });
      } else if (f === Navigator.prototype.sendBeacon) {
        flow('sendBeacon', args[0], { url: lab(args[0]), body: deepLab(args[1]) }, { cls: 'network', method: 'POST' });
      } else if (f === proto('WebSocket').send) {
        const i = WSI.get(ths) || {};
        flow('WebSocket.send', i.url || ths.url, { url: i.uL, body: deepLab(args[0]) }, { cls: 'network', pay: pay(args[0]) });
      } else if (f === proto('XMLHttpRequest').send) {
        const i = XHR.get(ths) || {};
        flow('XMLHttpRequest.send', i.url, { url: i.uL, headers: i.hL, body: deepLab(args[0]) }, { cls: 'network', method: i.m });
      } else if (f === window.postMessage) {
        flow('postMessage', String(u(args[1] && args[1].targetOrigin || args[1] || '*')), { body: deepLab(args[0]) }, { cls: 'message', pay: pay(args[0]) });
      } else if (f === window.open) {
        flow('window.open', args[0], { url: lab(args[0]) }, { cls: 'navigation' });
      } else if (f === proto('Storage').setItem) {
        flow('Storage.setItem', ((ths === window.localStorage) ? 'localStorage' : 'sessionStorage') + ':' + String(u(args[0])), { body: deepLab(args[1]), url: lab(args[0]) }, { cls: 'storage', store: true, pay: pay(args[1]) });
      } else if (f === proto('Element').setAttribute && RE_SRC_ATTR.test(String(u(args[0])))) {
        const attr = String(u(args[0])), tag = String(ths.tagName || '').toLowerCase();
        flow('setAttribute:' + attr, args[1], { url: lab(args[1]) }, { cls: attrCls(attr, tag), el: tag });
      } else if (typeof f === 'function' && (f === Location.prototype.assign || f === Location.prototype.replace)) {
        flow('location', args[0], { url: lab(args[0]) }, { cls: 'navigation' });
      } else if (f === window.EventSource || f === window.Worker || f === window.SharedWorker || f === window.WebSocket) {
        flow('new ' + f.name, args[0], { url: lab(args[0]) }, { cls: 'network' });
      } else if (f === window.eval || f === window.Function || ((f === window.setTimeout || f === window.setInterval) && typeof u(args[0]) === 'string')) {
        dyn('call');
      }
    } catch (e) {}
  }
  function sinkSet(o, k, v) {                   // property writes
    try {
      const L = lab(v) || (isObj(v) && !PRIM.has(v) ? deepLab(v) : null);
      if (!L) return;
      if (k === 'src' && (o instanceof HTMLImageElement || o instanceof HTMLScriptElement || o instanceof HTMLIFrameElement ||
          o instanceof HTMLMediaElement || o instanceof HTMLSourceElement || o instanceof HTMLEmbedElement)) {
        const tag = o.tagName.toLowerCase(); flow('src:' + tag, v, { url: L }, { cls: 'resource', el: tag });
      } else if ((k === 'href' && (o instanceof HTMLLinkElement || o instanceof HTMLAnchorElement)) || (k === 'action' && o instanceof HTMLFormElement)) {
        const tag = o.tagName.toLowerCase(); flow(k + ':' + tag, v, { url: L }, { cls: attrCls(k, tag), el: tag });
      } else if (k === 'location' || k === 'href' && o === window.location) flow('location', v, { url: L }, { cls: 'navigation' });
      else if (k === 'cookie' && o === document) flow('document.cookie', location.origin, { body: L }, { cls: 'storage', store: true, pay: pay(v) });
      else if (o === window.localStorage || o === window.sessionStorage) flow('Storage.set', (o === window.localStorage ? 'localStorage:' : 'sessionStorage:') + String(k), { body: L }, { cls: 'storage', store: true, pay: pay(v) });
      else if (k === 'innerHTML' || k === 'outerHTML') flow('html:' + k, null, { body: L }, { cls: 'markup', note: 'markup built from labelled data', pay: pay(v) });
    } catch (e) {}
  }
  function sinkNew(C, args) {
    try {
      if (C === window.WebSocket || C === window.EventSource || C === window.Worker || C === window.SharedWorker) flow('new ' + C.name, args[0], { url: lab(args[0]) }, { cls: 'network' });
      else if (C === window.Function) dyn('new Function');
    } catch (e) {}
  }
  function dyn(kind) {
    const w = where(); const k = kind + '|' + w;
    if (dynSeen.has(k)) return; dynSeen.add(k);
    emit({ k: 'dyn', t: Math.round(perfNow() - T0), how: kind, writer: w, fr: FRAME });
  }

  // --------------------------------------------------------------- operators ----
  const PROBE_RECV = () => [[window, 'Window'], [navigator, 'Navigator'], [document, 'Document'], [window.CSS, 'CSS'], [screen, 'Screen']];
  function recvName(o) { for (const p of PROBE_RECV()) if (p[0] === o) return p[1]; return null; }
  function b(op, l, r) {
    const lv = u(l), rv = u(r);
    let res;
    switch (op) {
      case '+': res = lv + rv; break; case '-': res = lv - rv; break; case '*': res = lv * rv; break; case '/': res = lv / rv; break;
      case '%': res = lv % rv; break; case '**': res = lv ** rv; break;
      case '&': res = lv & rv; break; case '|': res = lv | rv; break; case '^': res = lv ^ rv; break;
      case '<<': res = lv << rv; break; case '>>': res = lv >> rv; break; case '>>>': res = lv >>> rv; break;
      case '==': case '!=': case '===': case '!==': case '<': case '>': case '<=': case '>=': case 'in': case 'instanceof': {
        if (op === '==') res = lv == rv; else if (op === '!=') res = lv != rv; else if (op === '===') res = lv === rv; else if (op === '!==') res = lv !== rv;
        else if (op === '<') res = lv < rv; else if (op === '>') res = lv > rv; else if (op === '<=') res = lv <= rv; else if (op === '>=') res = lv >= rv;
        else if (op === 'in') {
          res = lv in rv;
          if (IMPLICIT && isHost(rv)) { const rn = recvName(rv); if (rn) PEND = union(PEND, [labelId('in:' + rn + '.' + String(lv), where(), 'probe', false)]); }
        } else res = lv instanceof rv;
        if (IMPLICIT) { const pl = probeOnly(union(lab(l), lab(r))); if (pl) PEND = union(PEND, pl); }
        return res;
      }
      default: throw new SyntaxError('taint: operator ' + op);
    }
    const L = union(lab(l), lab(r));
    return L ? box(res, L) : res;
  }
  function un(op, v) { const x = u(v); const r = op === '-' ? -x : op === '+' ? +x : ~x; const L = lab(v); return L ? box(r, L) : r; }
  const ty = (v) => typeof u(v);
  function tym(o, k) {
    const ou = u(o), ku = u(k);
    const r = typeof ou[ku];
    if (IMPLICIT && isHost(ou)) { const rn = recvName(ou); if (rn) return box(r, [labelId('typeof:' + rn + '.' + String(ku), where(), 'probe', false)]); }
    return r;
  }
  const tr = (v) => !!u(v);
  const p0 = () => { PEND = null; };
  function tcb(v) {                  // truthiness of an if/?: test; its probe labels go to $$t.C for the branch
    if (!IMPLICIT) return !!u(v);
    const L = probeOnly(lab(v));
    const r = !!u(v);
    const all = union(PEND, L);
    PEND = null;
    api.C = all ? asImplicit(all) : null;
    return r;
  }
  function lb(v, L) {                // value stored in a branch whose test carried probe labels
    if (!L || !L.length) return v;
    if (isObj(v) && !PRIM.has(v)) { if (typeof v === 'function') return v; box(v, L); return v; }
    return withMore(v, L);
  }
  const HPROP = new WeakMap();       // host object -> Map(property -> labels written there)
  function get(o, k) {
    const ou = u(o);
    const ku = u(k);
    const v = ou[ku];
    let L = isObj(o) ? LAB.get(o) : null;
    if (!L) {
      const m = isObj(ou) && typeof ku === 'string' ? HPROP.get(ou) : null;
      L = m ? m.get(ku) || null : null;
      if (!L) return v;
    }
    if (v === null || v === undefined) return v;
    const ty2 = typeof v;
    if (ty2 === 'string' || ty2 === 'number') {
      if (isObj(ou) && ArrayBuffer.isView(ou) && ou.length > MAXELEM) return v;
      return box(v, L);
    }
    if (ty2 === 'object') { if (PRIM.has(v)) return withMore(v, L); if (!LAB.has(v)) box(v, L); return v; }
    return v;
  }
  function set(o, k, v) {
    const ou = u(o), ku = u(k);
    sinkSet(ou, ku, v);
    if (isHost(ou)) {
      const L = lab(v);
      ou[ku] = u(v);
      if (L && typeof ku === 'string') { let m = HPROP.get(ou); if (!m) HPROP.set(ou, m = new Map()); m.set(ku, union(m.get(ku), L)); }
    } else ou[ku] = v;
    return v;
  }
  function call(f, ths, args) {
    if (typeof f !== 'function') return Function.prototype.apply.call(f, ths, args);
    if (!isNative(f)) return f.apply(ths, args);
    return callNative(f, ths, args, f.name, ths);
  }
  const STORED = new Map();          // 'l:key' / 's:key' -> labels stored there
  function callNative(f, ths, args, name, recvLabeled) {
    sinkCall(f, ths, args);
    let L = argsLab(args);
    const rl = lab(recvLabeled);
    if (rl) L = union(L, rl);
    const keep = KEEP.has(name);
    const ua = keep ? args : args.map(u);
    let r = f.apply(ths, ua);
    if (ths === window.localStorage || ths === window.sessionStorage) {
      const sk = (ths === window.localStorage ? 'l:' : 's:') + String(u(args[0]));
      if (name === 'setItem') { const vl = lab(args[1]); if (vl) STORED.set(sk, union(STORED.get(sk), vl)); }
      else if (name === 'getItem' && STORED.has(sk)) r = withMore(r, STORED.get(sk));
    }
    if (keep && L && isObj(ths) && typeof ths !== 'function' && !(ths instanceof Node) && ths !== window) box(ths, L);
    if (BOOLISH.has(name)) return r;
    return post(r, L, f);
  }
  function mc(o, k, args) {
    const ou = u(o), ku = u(k);
    if (ou === null || ou === undefined) return ou[ku]();        // the same TypeError as the original
    const f = ou[ku];
    if (typeof f !== 'function') return f.call();                 // TypeError: f is not a function
    if ((ku === 'call' || ku === 'apply' || ku === 'bind') && typeof ou === 'function' && !isNative(ou)) {
      if (ku === 'call') return call(ou, args[0], args.slice(1));
      if (ku === 'apply') return call(ou, args[0], args[1] ? Array.prototype.slice.call(args[1]) : []);
      const bf = f.apply(ou, args);                               // a bound user function stays "user code"
      NATIVE.set(bf, false);
      return bf;
    }
    if (!isNative(f)) return f.apply(o, args);                    // user code: `this` and arguments stay boxed
    // natives: promise chains keep the labels, XHR bookkeeping, and filter()/map() copy the predicate's probe labels
    if ((ku === 'then' || ku === 'catch' || ku === 'finally') && isObj(ou)) {
      const L = LAB.get(ou);
      if (L && args.length) {
        const a2 = args.map((cb) => (typeof cb === 'function' ? function (v) { return cb.call(this, relabelDeep(v, L, 2)); } : cb));
        return post(f.apply(ou, a2), L, f);
      }
    }
    if (IMPLICIT && ku === 'filter' && Array.isArray(ou) && typeof args[0] === 'function') {
      const cb = args[0], out = [];
      let Lout = LAB.get(ou) || null;
      for (let i = 0; i < ou.length; i++) {
        if (!(i in ou)) continue;
        PEND = null;
        const keepIt = tr(cb.call(args[1], ou[i], i, ou));
        if (keepIt) { const pl = asImplicit(PEND); out.push(pl ? lb(ou[i], pl) : ou[i]); Lout = union(Lout, pl); }
      }
      PEND = null;
      return Lout ? box(out, Lout) : out;
    }
    if (IMPLICIT && ku === 'map' && Array.isArray(ou) && typeof args[0] === 'function') {
      const cb = args[0], res = new Array(ou.length);
      let Lacc = LAB.get(ou) || null;
      for (let i = 0; i < ou.length; i++) {
        if (!(i in ou)) continue;
        PEND = null;
        res[i] = cb.call(args[1], ou[i], i, ou);
        Lacc = union(Lacc, asImplicit(PEND));
      }
      PEND = null;
      return Lacc ? box(res, Lacc) : res;
    }
    if (ou instanceof XMLHttpRequest) {
      if (ku === 'open') { XHR.set(ou, { m: u(args[0]), url: String(u(args[1])), uL: lab(args[1]), hL: null }); }
      else if (ku === 'setRequestHeader') { const i = XHR.get(ou); if (i) i.hL = union(i.hL, union(lab(args[0]), lab(args[1]))); }
    }
    return callNative(f, ou, args, ku, o);
  }
  function nw(C, args) {
    if (typeof C !== 'function') return Reflect.construct(C, args);
    if (!isNative(C)) return Reflect.construct(C, args);
    sinkNew(C, args);
    if (C === Promise && typeof args[0] === 'function') {
      let pl = null, P;
      const ex = args[0];
      P = new Promise((res, rej) => ex(
        (v) => { pl = union(pl, deepLab(v)); if (P) { if (pl) LAB.set(P, pl); } return res(u(v)); },
        (e) => rej(e)));
      if (pl) LAB.set(P, pl);
      return P;
    }
    const L = argsLab(args);
    const r = Reflect.construct(C, KEEP.has(C.name) ? args : args.map(u));
    if (C === window.WebSocket) WSI.set(r, { url: String(u(args[0])), uL: lab(args[0]) });
    return L ? (box(r, L), r) : r;
  }
  function tpl(q, e) {
    let s = q[0], L = null;
    for (let i = 0; i < e.length; i++) {
      const x = e[i];
      L = union(L, isObj(x) ? deepLabShallow(x) : null);
      s += `${u(x)}` + q[i + 1];
    }
    return L ? box(s, L) : s;
  }
  const deepLabShallow = (x) => { const l = LAB.get(x); return l || (plainish(x) ? deepLab(x, 1) : null); };
  function aw(x) {
    const L = isObj(x) ? LAB.get(x) : null;
    if (L && !PRIM.has(x) && typeof x.then === 'function') return Promise.resolve(x).then((v) => relabelDeep(v, L, 2));
    return x;
  }
  const nn = (x) => { const v = u(x); return v === null || v === undefined; };
  const ev = () => dyn('eval');
  const api = { b, un, ty, tym, get, set, call, mc, nw, tpl, aw, u, tr, tc: tcb, tcb, p0, lb, ev, nn, C: null };
  Object.defineProperty(window, '$$t', { value: api, configurable: true });

  emit({ k: 'init', t: 0, fr: FRAME, url: location.href.slice(0, 300), implicit: IMPLICIT, hooked: hooked.length, missing: missing });
  addEventListener('pagehide', () => { sendPend(); emit({ k: 'sum', t: Math.round(perfNow() - T0), fr: FRAME, labels: LABELS.length }); });
})();
