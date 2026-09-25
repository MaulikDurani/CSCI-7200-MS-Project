#!/usr/bin/env python3
"""
fp_flow_analyzer.py -- structural analysis of archived (Wayback) scripts for
browser-fingerprinting evidence, and of how that evidence changes over time.

WHAT IT DOES (per site directory)
  1. Real content versioning. The <capture>_<hash>.js filename suffix is
     sha256(script_url)[:20], NOT a content hash, so this tool hashes the bytes
     (raw + token-stream) and groups scripts into lineages across snapshots.
  2. Signal-read detection on a real JS parse (tree-sitter), with scope-aware
     alias resolution (`var n = navigator; n.plugins`). Reports a direct-only
     set (lower bound) and a scoped set (includes resolved aliases).
  3. Tightness, in three layers. (a) Window: the smallest span of source
     (bytes) that contains K distinct signal categories -- replaces
     "categories per function", which mistakes a whole-script wrapper for a
     tight bundle. (b) Structural cohesion: the AST lowest-common-ancestor
     of the hits in that window, checked for whether it sits inside a single
     function and how many sibling statement slots it spans -- this catches
     the case a byte window alone cannot: several unrelated statements that
     happen to be byte-adjacent (e.g. from minifier concatenation of
     unrelated vendor snippets) rather than one cohesive routine; such hits
     are downgraded to "bundle_loose" instead of "bundle". (c) Convergence:
     whether several categories' values are combined into the same array,
     object literal, or call's arguments (directly, or through one hop of a
     local variable) -- the strongest tier, "collector", since it shows the
     values are deliberately gathered together, not just read nearby.
  4. Vendor mention classifier: every vendor-name hit is typed as sdk_code,
     code_reference, loader_reference, config_or_flag, network_hint,
     text_mention or noise (token-boundary failure, e.g. "Comforter").
  5. Cross-version diff: for each lineage, consecutive content versions are
     compared (rename-invariant anchor similarity, category added/removed,
     bundle tier, vendor evidence) and emitted as events, with the snapshot
     gap and whether vendor scripts were listed-but-unfetched inside it.
  6. Coverage accounting: listed vs fetched scripts per snapshot, with
     unfetched scripts attributed to a fetch cap or to a Wayback miss.

WHAT IT DOES NOT DO
  * No data-flow / taint analysis. "bundle" means signal reads that sit close
    together in source, not that their values are transmitted.
  * It cannot see intent. Tiers are heuristic and UNCALIBRATED (see the
    constants below); treat them as triage labels, not findings.
  * Absence is not removal: a script that was listed but not fetched is
    reported as such, never as "gone".

INPUT (a site directory, e.g. wayback_output/coinbase.com/)
    external/  inline/  html/        saved files: <capture_id>_<...>.{js,html}
    captures.jsonl                   capture_id, timestamp, counts
    external_scripts.csv             timestamp,page_url,script_url,archived,...
OUTPUT (--out, default <site_dir>/analysis)
    report.md  analysis.json  events.csv  versions.csv  snapshot_signals.csv

USAGE
    pip install tree-sitter tree-sitter-javascript
    python fp_flow_analyzer.py wayback_output/coinbase.com
    python fp_flow_analyzer.py wayback_output/walmart.com --vendors my_vendors.json
"""
import argparse
import csv
import functools
import hashlib
import json
import re
import sys
import time
from collections import Counter, defaultdict
from pathlib import Path
from urllib.parse import urlsplit

import tree_sitter_javascript as tsjs
from tree_sitter import Language, Parser

# --------------------------------------------------------------------------
# Tunable, UNCALIBRATED heuristics
# --------------------------------------------------------------------------
BUNDLE_WINDOW_BYTES = 25_000   # a "tight" bundle must fit in this much source
BUNDLE_MIN_CATEGORIES = 6      # ...and contain at least this many categories
CLUSTER_MIN_CATEGORIES = 4     # weaker: 4-5 categories in the window
HASH_NEAR_BYTES = 10_000       # hash constants this close to a bundle count
SPAN_KS = (3, 4, 6, 8, 10, 12, 15)
FUZZY_EXTERNAL_MIN = 0.85      # anchor similarity to link renamed externals
FUZZY_INLINE_MIN = 0.50        # ... and inline scripts
MAX_MENTIONS_PER_VENDOR = 300
STMT_SPAN_TIGHT = 8            # <= this many LCA sibling slots spanned = "structurally tight"
CONVERGENCE_MIN_CATEGORIES = 3 # distinct categories landing in one array/object/call = a "collector"

# --------------------------------------------------------------------------
# Signal tables (Python dicts: no prototype-key collisions)
# --------------------------------------------------------------------------
NAV_ONLY = {  # only count when the object is navigator (or a resolved alias)
    "plugins": "plugins", "language": "language", "languages": "language",
    "platform": "platform", "webdriver": "webdriver", "connection": "connection",
    "cookieEnabled": "cookie_enabled", "doNotTrack": "dnt",
}
ANY_OBJ = {   # distinctive enough to count on any object
    "mimeTypes": "mimetypes", "hardwareConcurrency": "cpu", "deviceMemory": "memory",
    "maxTouchPoints": "touch", "userAgentData": "client_hints",
    "getHighEntropyValues": "client_hints", "enumerateDevices": "media_devices",
    "devicePixelRatio": "dpr", "resolvedOptions": "timezone",
    "getTimezoneOffset": "timezone", "toDataURL": "canvas", "getImageData": "canvas",
    "measureText": "fonts", "createOscillator": "audio",
    "createDynamicsCompressor": "audio", "getSupportedExtensions": "webgl",
    "getBattery": "battery",
}
SCREEN_PROPS = {"width", "height", "colorDepth", "pixelDepth", "availWidth", "availHeight"}
BARE_IDENTS = {"devicePixelRatio": "dpr", "OfflineAudioContext": "audio",
               "webkitOfflineAudioContext": "audio"}
STRING_HITS = {"webgl": "webgl", "experimental-webgl": "webgl", "webgl2": "webgl",
               "WEBGL_debug_renderer_info": "webgl", "UNMASKED_RENDERER_WEBGL": "webgl"}
LISTEN_EVENTS = {"mousemove": "mouse_listener", "mousedown": "mouse_listener",
                 "keydown": "key_listener", "keyup": "key_listener",
                 "keypress": "key_listener", "touchstart": "touch_listener",
                 "touchmove": "touch_listener", "devicemotion": "motion_listener",
                 "deviceorientation": "motion_listener"}
LISTEN_CALLS = {"addEventListener", "on", "bind"}
HASH_CONSTANTS = {0xcc9e2d51, 0x1b873593, 0x85ebca6b, 0xc2b2ae35, 0x87c37b91,
                  0x4cf5ad43, 0x239b961b, 0xab0e9789, 0x38b34ae5, 0xa1e38b93,
                  0x52dce729, 0x38495ab5, 0x114253d5, 0x2745937f}  # murmur3 family
FUNC_TYPES = {"function_declaration", "function_expression", "function",
              "generator_function", "generator_function_declaration",
              "arrow_function", "method_definition"}

# --------------------------------------------------------------------------
# Vendor table. `names` are plain substrings (the classifier applies token
# boundaries so noise like "Comforter" is reported, not hidden). `markers`
# are code-level strings; >= min_markers distinct markers (or a `banner` in
# the first 600 bytes) mark a JS file as containing the vendor's SDK.
# `urls` flag scripts that are LISTED but unfetched. These lists are starting
# points: extend them with --vendors (JSON, same shape).
# --------------------------------------------------------------------------
VENDORS = {
    "PerimeterX/HUMAN": dict(kind="bot/fraud", names=["perimeterx", "px-cloud.net", "px-cdn.net", "pxchk.net", "pxi.pub"],
        banner=r"PerimeterX, Inc", markers=[r"PerimeterX, Inc", r"px-cloud\.net", r"pxi\.pub", r"_pxvid|_pxhd|_px3"],
        min_markers=2, urls=[r"/px/PX[A-Za-z0-9]{6,12}/", r"px-cdn\.net", r"px-cloud\.net", r"pxchk\.net"]),
    "Akamai Bot Manager": dict(kind="bot/fraud", names=["_abck", "bmak", "ak_bmsc", "bm_sz", "aksb.min.js"],
        markers=[r"_abck", r"\bbmak\b", r"ak_bmsc", r"bm_sz"], min_markers=2, urls=[r"akamaihd\.net/aksb"]),
    "ThreatMetrix": dict(kind="bot/fraud", names=["threatmetrix", "threat-metrix", "online-metrix.net"],
        markers=[r"online-metrix\.net", r"ThreatMetrix"], min_markers=2, urls=[r"online-metrix\.net"]),
    "FingerprintJS": dict(kind="device-id", names=["fingerprintjs", "Fingerprint2", "fpjs.io", "fpcdn.io"],
        markers=[r"Fingerprint2", r"x64hash128", r"getV18", r"fingerprintjs"], min_markers=2,
        urls=[r"fingerprintjs", r"fpjs\.io", r"fpcdn\.io"]),
    "Sardine": dict(kind="bot/fraud", names=["sardine"], markers=[r"sardine\.ai"], min_markers=1, urls=[r"sardine\.ai"]),
    "Forter": dict(kind="bot/fraud", names=["forter"], markers=[r"forter\.com", r"ftr__"], min_markers=2,
        urls=[r"forter\.com", r"fortertech"]),
    "Iovation": dict(kind="device-id", names=["iovation", "iesnare", "ioBlackBox", "io_bbout_element_id"],
        markers=[r"iovation", r"ioBlackBox", r"io_bbout_element_id", r"iesnare"], min_markers=2, urls=[r"iovation|iesnare"]),
    "DataDome": dict(kind="bot/fraud", names=["datadome"], markers=[r"datadome"], min_markers=1, urls=[r"datadome\.co"]),
    "Kount": dict(kind="bot/fraud", names=["kount"], markers=[r"kount"], min_markers=2, urls=[r"kount\.net"]),
    "Riskified": dict(kind="bot/fraud", names=["riskified"], markers=[r"riskified"], min_markers=2, urls=[r"riskified\.com"]),
    "Signifyd": dict(kind="bot/fraud", names=["signifyd"], markers=[r"signifyd"], min_markers=2, urls=[r"signifyd\.com"]),
    "BioCatch": dict(kind="behavioral", names=["biocatch"], markers=[r"biocatch"], min_markers=2, urls=[r"biocatch"]),
    "Arkose Labs": dict(kind="bot/fraud", names=["arkoselabs", "funcaptcha"], markers=[r"arkoselabs", r"funcaptcha"],
        min_markers=2, urls=[r"arkoselabs|funcaptcha"]),
    "Imperva": dict(kind="bot/fraud", names=["incapsula", "reese84"], markers=[r"incapsula", r"reese84", r"_incap_"],
        min_markers=2, urls=[r"incapsula|reese84"]),
    "Cloudflare challenge": dict(kind="bot/fraud", names=["challenges.cloudflare.com", "cdn-cgi/challenge-platform"],
        markers=[r"challenges\.cloudflare\.com", r"cf_chl_"], min_markers=2, urls=[r"challenges\.cloudflare\.com|cdn-cgi/challenge-platform"]),
    "Adobe Target": dict(kind="personalization", names=["omtrdc.net", "targetGlobalSettings", "adobe.target"],
        markers=[r"omtrdc\.net", r"targetGlobalSettings", r"mboxCreate|mboxDefault"], min_markers=2, urls=[r"omtrdc\.net"]),
}
MENTION_RANK = ["sdk_code", "code_reference", "loader_reference", "config_or_flag",
                "network_hint", "text_mention", "noise"]
MENTION_LETTER = {"sdk_code": "S", "code_reference": "C", "loader_reference": "L",
                  "config_or_flag": "F", "network_hint": "N", "text_mention": "T", "noise": "x"}

CAT_NAMES = defaultdict(set)
for _d in (NAV_ONLY, ANY_OBJ, BARE_IDENTS):
    for _k, _c in _d.items():
        CAT_NAMES[_c].add(_k)
for _k, _c in STRING_HITS.items():
    CAT_NAMES[_c].add(_k)
for _k, _c in LISTEN_EVENTS.items():
    CAT_NAMES[_c].add(_k)
CAT_NAMES["screen"] |= {"colorDepth", "pixelDepth", "availWidth", "availHeight"}


def names_still_in_source(cat, raw):
    """True if any API name for `cat` still appears in the source as a whole
    word. A category that vanished from the AST but whose name is still
    present may have been hidden by obfuscation rather than removed."""
    for n in CAT_NAMES.get(cat, ()):
        if re.search(rb"(?<![A-Za-z0-9_$])" + re.escape(n.encode()) + rb"(?![A-Za-z0-9_$])", raw):
            return True
    return False


JS_LANG = Language(tsjs.language())


def new_parser():
    return Parser(JS_LANG)


# --------------------------------------------------------------------------
# Scope model for alias resolution
# --------------------------------------------------------------------------
class Scope:
    __slots__ = ("parent", "bindings")

    def __init__(self, parent):
        self.parent = parent
        self.bindings = {}        # name -> set of alias kinds ('navigator','screen')

    def declare(self, name):
        return self.bindings.setdefault(name, set())

    def lookup(self, name):
        s = self
        while s is not None:
            b = s.bindings.get(name)
            if b is not None:
                return b
            s = s.parent
        return None


def _t(src, n):
    return src[n.start_byte:n.end_byte]


def _str_value(src, n):
    """Inner text of a string literal node (escapes left as-is)."""
    return _t(src, n)[1:-1].decode("utf-8", "replace")


def _unwrap(n):
    while n is not None and n.type == "parenthesized_expression" and n.named_child_count:
        n = n.named_children[0]
    return n


def _pattern_names(src, n, out):
    if n is None:
        return
    if n.type in ("identifier", "shorthand_property_identifier_pattern"):
        out.append(_t(src, n).decode("utf-8", "replace"))
        return
    for c in n.children:
        if c.type in ("property_identifier",):
            continue
        _pattern_names(src, c, out)


def _parse_number(text):
    try:
        t = text.replace(b"_", b"").decode("ascii")
        v = int(t, 0) if t[:2].lower() in ("0x", "0o", "0b") else float(t)
        return int(v) if float(v).is_integer() else None
    except Exception:
        return None


# --------------------------------------------------------------------------
# Per-file analysis
# --------------------------------------------------------------------------
class _Ctx:
    """Everything one DFS over a file collects."""

    def __init__(self):
        self.root_scope = Scope(None)
        self.items = []          # candidate member reads
        self.decls = []          # (scope, name, value_node)
        self.assigns = []        # (scope, name, value_node)
        self.iifes = []          # (outer_scope, fn_id, [arg nodes])
        self.scope_of_fn = {}
        self.fn_params = {}
        self.direct_hits = []    # (offset, cat)  literal / bare-identifier hits
        self.sinks = Counter()
        self.hash_consts = set()
        self.hash_offsets = []
        self.anchors = Counter()
        self.mem_total = 0
        self.mem_opaque = 0


def _dfs(root, src, want_anchors):
    ctx = _Ctx()
    norm = hashlib.sha256()
    stack = [(root, ctx.root_scope)]
    while stack:
        node, scope = stack.pop()
        t = node.type
        if t == "comment":
            continue
        cc = node.child_count
        if cc == 0:                                   # leaf token
            txt = _t(src, node)
            norm.update(txt)
            norm.update(b" ")
            if want_anchors:
                if t == "property_identifier":
                    ctx.anchors[b"p:" + txt] += 1
                elif t == "string_fragment" and len(txt) >= 3:
                    ctx.anchors[b"s:" + (txt if len(txt) <= 64 else hashlib.md5(txt).digest())] += 1
                elif t == "number" and len(txt) >= 3:
                    ctx.anchors[b"n:" + txt] += 1
            if t == "number":
                v = _parse_number(txt)
                if v is not None and v >= 0 and (v & 0xFFFFFFFF) in HASH_CONSTANTS and v <= 0xFFFFFFFF:
                    ctx.hash_consts.add("%08x" % v)
                    ctx.hash_offsets.append(node.start_byte)
            elif t == "identifier":
                name = txt.decode("utf-8", "replace")
                cat = BARE_IDENTS.get(name)
                if cat:
                    ctx.direct_hits.append((node.start_byte, cat, node))
                elif name == "XMLHttpRequest":
                    ctx.sinks["xhr"] += 1
                elif name == "fetch":
                    ctx.sinks["fetch_ref"] += 1
            continue

        new_scope = scope
        if t in FUNC_TYPES:
            new_scope = Scope(scope)
            ctx.scope_of_fn[node.id] = new_scope
            nm = node.child_by_field_name("name")
            if nm is not None and nm.type == "identifier":
                (scope if t in ("function_declaration", "generator_function_declaration") else new_scope
                 ).declare(_t(src, nm).decode("utf-8", "replace"))
            params = []
            pnode = node.child_by_field_name("parameters")
            single = node.child_by_field_name("parameter")
            if single is not None and single.type == "identifier":
                params.append(_t(src, single).decode("utf-8", "replace"))
            elif pnode is not None:
                for pc in pnode.named_children:
                    if pc.type == "identifier":
                        params.append(_t(src, pc).decode("utf-8", "replace"))
                    elif pc.type == "assignment_pattern":
                        left = pc.child_by_field_name("left")
                        params.append(_t(src, left).decode("utf-8", "replace")
                                      if left is not None and left.type == "identifier" else None)
                        names = []
                        _pattern_names(src, left, names)
                        for n_ in names:
                            new_scope.declare(n_)
                    else:
                        params.append(None)
                        names = []
                        _pattern_names(src, pc, names)
                        for n_ in names:
                            new_scope.declare(n_)
            for p_ in params:
                if p_:
                    new_scope.declare(p_)
            ctx.fn_params[node.id] = params
        elif t == "variable_declarator":
            nm = node.child_by_field_name("name")
            val = node.child_by_field_name("value")
            if nm is not None and nm.type == "identifier":
                name = _t(src, nm).decode("utf-8", "replace")
                scope.declare(name)
                if val is not None:
                    ctx.decls.append((scope, name, val))
            elif nm is not None:
                names = []
                _pattern_names(src, nm, names)
                for n_ in names:
                    scope.declare(n_)
        elif t == "assignment_expression":
            left = node.child_by_field_name("left")
            right = node.child_by_field_name("right")
            if left is not None and right is not None:
                if left.type == "identifier":
                    ctx.assigns.append((scope, _t(src, left).decode("utf-8", "replace"), right))
                elif left.type == "member_expression":
                    p = left.child_by_field_name("property")
                    if p is not None and _t(src, p) == b"cookie":
                        ctx.sinks["cookie_write"] += 1
        elif t == "catch_clause":
            names = []
            _pattern_names(src, node.child_by_field_name("parameter"), names)
            for n_ in names:
                scope.declare(n_)
        elif t == "class_declaration":
            nm = node.child_by_field_name("name")
            if nm is not None:
                scope.declare(_t(src, nm).decode("utf-8", "replace"))
        elif t == "call_expression":
            fn = node.child_by_field_name("function")
            args_node = node.child_by_field_name("arguments")
            args = list(args_node.named_children) if args_node is not None else []
            f = _unwrap(fn)
            if f is not None and f.type in FUNC_TYPES:
                ctx.iifes.append((scope, f.id, args))
            elif f is not None and f.type == "member_expression":
                obj = _unwrap(f.child_by_field_name("object"))
                prop = f.child_by_field_name("property")
                pn = _t(src, prop) if prop is not None else b""
                if obj is not None and obj.type in FUNC_TYPES and pn == b"call":
                    ctx.iifes.append((scope, obj.id, args[1:]))
                if pn == b"sendBeacon":
                    ctx.sinks["sendBeacon"] += 1
                elif pn == b"setItem":
                    ctx.sinks["storage_write"] += 1
                elif pn == b"fetch":
                    ctx.sinks["fetch_ref"] += 1
                if pn.decode("ascii", "ignore") in LISTEN_CALLS and args and args[0].type == "string":
                    cat = LISTEN_EVENTS.get(_str_value(src, args[0]))
                    if cat:
                        ctx.direct_hits.append((node.start_byte, cat, node))
        elif t == "member_expression" or t == "subscript_expression":
            ctx.mem_total += 1
            obj = node.child_by_field_name("object")
            if t == "member_expression":
                prop = node.child_by_field_name("property")
                pname = _t(src, prop).decode("utf-8", "replace") if prop is not None else None
            else:
                idx = node.child_by_field_name("index")
                pname = _str_value(src, idx) if idx is not None and idx.type == "string" else None
                if idx is not None and idx.type not in ("string", "number"):
                    ctx.mem_opaque += 1
            if pname is not None and obj is not None and (
                    pname in NAV_ONLY or pname in ANY_OBJ or pname in SCREEN_PROPS):
                ctx.items.append((node.start_byte, pname, obj, scope, node))
        elif t == "string":
            v = _str_value(src, node)
            cat = STRING_HITS.get(v)
            if cat:
                ctx.direct_hits.append((node.start_byte, cat, node))

        for c in reversed(node.children):
            stack.append((c, new_scope))
    return ctx, norm.hexdigest()


def _like(src, expr, scope, kind):
    """Is `expr` the global `kind` ('navigator'/'screen') or a resolved alias?
    Returns (is_like, is_direct)."""
    expr = _unwrap(expr)
    if expr is None:
        return False, False
    t = expr.type
    if t == "identifier":
        name = _t(src, expr).decode("utf-8", "replace")
        b = scope.lookup(name)
        if b is None:
            return (name == kind), (name == kind)
        return (kind in b), False
    if t == "member_expression":
        p = expr.child_by_field_name("property")
        ok = p is not None and _t(src, p) == kind.encode()
        return ok, ok
    if t == "subscript_expression":
        idx = expr.child_by_field_name("index")
        ok = idx is not None and idx.type == "string" and _str_value(src, idx) == kind
        return ok, ok
    if t == "binary_expression":
        op = expr.child_by_field_name("operator")
        if op is not None and _t(src, op) in (b"||", b"??", b"&&"):
            for side in ("left", "right"):
                ok, _d = _like(src, expr.child_by_field_name(side), scope, kind)
                if ok:
                    return True, False
    return False, False


def _propagate_aliases(src, ctx):
    for _ in range(4):
        changed = False
        for scope, name, val in ctx.decls:
            for kind in ("navigator", "screen"):
                ok, _d = _like(src, val, scope, kind)
                if ok:
                    b = scope.lookup(name)
                    if b is not None and kind not in b:
                        b.add(kind)
                        changed = True
        for scope, name, val in ctx.assigns:
            for kind in ("navigator", "screen"):
                ok, _d = _like(src, val, scope, kind)
                if ok:
                    b = scope.lookup(name)
                    if b is None:
                        b = ctx.root_scope.declare(name)
                    if kind not in b:
                        b.add(kind)
                        changed = True
        for outer, fid, args in ctx.iifes:
            inner = ctx.scope_of_fn.get(fid)
            params = ctx.fn_params.get(fid, [])
            if inner is None:
                continue
            for i, a in enumerate(args):
                if i < len(params) and params[i]:
                    for kind in ("navigator", "screen"):
                        ok, _d = _like(src, a, outer, kind)
                        if ok:
                            b = inner.declare(params[i])
                            if kind not in b:
                                b.add(kind)
                                changed = True
        if not changed:
            break


def _resolve_hits(src, ctx):
    hits = list(ctx.direct_hits)            # (offset, cat, node) -- always direct
    aliased_hits = []                        # (offset, cat, node) -- only via alias
    for off, pname, obj, scope, node in ctx.items:
        if pname in SCREEN_PROPS:
            ok, direct = _like(src, obj, scope, "screen")
            cat = "screen"
        elif pname in NAV_ONLY:
            ok, direct = _like(src, obj, scope, "navigator")
            cat = NAV_ONLY[pname]
        else:
            ok, direct, cat = True, True, ANY_OBJ[pname]
        if not ok:
            continue
        (hits if direct else aliased_hits).append((off, cat, node))
    return hits, aliased_hits


def _min_span(hits, K):
    """Smallest byte window containing K distinct categories. `hits` is
    sorted (offset, cat, node) triples. Returns (span, start, end, cats, l, r)
    -- l/r are indices into `hits` so the caller can recover which nodes are
    in the window, for the structural checks below."""
    n = len(hits)
    cnt, d, l, best = {}, 0, 0, None
    for r in range(n):
        c = hits[r][1]
        cnt[c] = cnt.get(c, 0) + 1
        if cnt[c] == 1:
            d += 1
        while d >= K:
            span = hits[r][0] - hits[l][0]
            if best is None or span < best[0]:
                best = (span, hits[l][0], hits[r][0], sorted({h[1] for h in hits[l:r + 1]}), l, r)
            cl = hits[l][1]
            cnt[cl] -= 1
            if cnt[cl] == 0:
                d -= 1
            l += 1
    return best


# --------------------------------------------------------------------------
# Structural cohesion: is a set of hits actually one syntactic unit, or just
# physically nearby (e.g. because a minifier concatenated unrelated vendor
# snippets back to back)? We answer this with the AST rather than bytes:
# find the lowest common ancestor (LCA) of the hit nodes, and measure how
# many of the LCA's immediate child slots ("statements") the hits are spread
# across. Two hits in the same object literal or the same 3-line function
# have a small stmt-span regardless of how the file is formatted; two hits
# that are merely byte-adjacent because of unrelated concatenated code
# usually have a large one, because the LCA has to climb up to something
# broad (often Program) to cover both, and many sibling statements sit
# between them.
# --------------------------------------------------------------------------
def _lca2(a, b):
    """Pairwise lowest common ancestor of two tree-sitter nodes."""
    anc_a = set()
    n = a
    while n is not None:
        anc_a.add(n.id)
        n = n.parent
    n = b
    while n is not None and n.id not in anc_a:
        n = n.parent
    return n  # None only if the nodes are from different trees


def _lca(nodes):
    lca = nodes[0]
    for other in nodes[1:]:
        lca = _lca2(lca, other)
        if lca is None:
            return None
    return lca


def _enclosed_in_function(node):
    """Does `node` sit inside a function body (as opposed to top-level
    module/script code)? Hits that cohere only at Program scope are weaker
    evidence of a deliberate routine than hits that share a function."""
    n = node
    while n is not None:
        if n.type in FUNC_TYPES:
            return True
        n = n.parent
    return False


def _lca_stmt_span(lca, nodes):
    """How many of the LCA's immediate named children contain a hit. 1 means
    all hits sit in the same single statement/element; a large number means
    they're scattered across many siblings even if the LCA itself is small."""
    if lca is None:
        return None
    touched = set()
    for node in nodes:
        n = node
        while n is not None and n.parent is not None and n.parent.id != lca.id:
            n = n.parent
        if n is not None and n.id != lca.id:
            touched.add(n.id)
    return len(touched) or 1


def _structural_info(hits_window):
    """hits_window: list of (offset, cat, node). Returns None if <2 nodes."""
    nodes = [h[2] for h in hits_window]
    if len(nodes) < 2:
        return None
    lca = _lca(nodes)
    if lca is None:
        return None
    return {
        "lca_type": lca.type,
        "lca_bytes": lca.end_byte - lca.start_byte,
        "stmt_span": _lca_stmt_span(lca, nodes),
        "in_function": _enclosed_in_function(lca),
    }


# --------------------------------------------------------------------------
# Sink convergence: do several *different* signal categories' values end up
# as elements of the same array literal, properties of the same object
# literal, or arguments to the same call? That's direct structural evidence
# that the values are being deliberately combined (a "collector"), rather
# than merely read near each other -- without needing real taint tracking.
# We check the hit node itself, and one hop through a local variable
# (`var ua = navigator.userAgent; collect(ua, ...)`), by name only (no full
# scope resolution) -- a pragmatic approximation in keeping with the rest of
# this tool's heuristics.
# --------------------------------------------------------------------------
def _collect_use_sites(root):
    """Yield (kind, container_node, value_node) for every expression that
    sits directly in an object-property value, array-element, or
    call-argument position, anywhere in the file."""
    stack = [root]
    while stack:
        n = stack.pop()
        p = n.parent
        if p is not None:
            if p.type == "pair":
                v = p.child_by_field_name("value")
                if v is not None and v.id == n.id:
                    yield ("object", p.parent, n)
            elif p.type == "arguments":
                yield ("call", p.parent, n)
            elif p.type == "array":
                yield ("array", p, n)
        for c in n.children:
            stack.append(c)


def _detect_convergence(root, src, scoped_hits, decls):
    """Find array/object/call sites where >= CONVERGENCE_MIN_CATEGORIES
    distinct signal categories are combined, either directly or through a
    one-hop local variable (`var x = navigator.foo` then `x` used as an
    element/property/argument). Returns convergence sites, strongest
    (most categories) first."""
    hit_node_cat = {node.id: cat for _o, cat, node in scoped_hits}
    name_to_cat = {}
    for _scope, name, val in decls:
        v = _unwrap(val)
        if v is not None and v.id in hit_node_cat:
            name_to_cat[name] = hit_node_cat[v.id]

    groups = defaultdict(dict)          # (kind, container_id) -> {cat: node}
    container_by_key = {}
    for kind, container, value in _collect_use_sites(root):
        cat = hit_node_cat.get(value.id)
        if cat is None and value.type == "identifier":
            cat = name_to_cat.get(_t(src, value).decode("utf-8", "replace"))
        if cat is None:
            continue
        key = (kind, container.id)
        container_by_key[key] = container
        groups[key].setdefault(cat, value)

    sites = []
    for key, cats in groups.items():
        if len(cats) >= CONVERGENCE_MIN_CATEGORIES:
            kind, _cid = key
            container = container_by_key[key]
            sites.append({
                "kind": kind, "offset": container.start_byte,
                "categories": sorted(cats),
                "snippet": _snippet(src, container.start_byte, min(container.end_byte, container.start_byte + 40), w=20),
            })
    sites.sort(key=lambda s: -len(s["categories"]))
    return sites


def _tightness(root, src, scoped_hits, hash_offsets, decls):
    """scoped_hits: list of (offset, cat, node)."""
    hits = sorted(scoped_hits, key=lambda h: h[0])
    ncat = len({c for _o, c, _n in hits})
    spans, win = {}, None
    for K in SPAN_KS:
        if K > ncat:
            break
        b = _min_span(hits, K)
        if b:
            spans[K] = b[0]
            if b[0] <= BUNDLE_WINDOW_BYTES:
                win = (K, b)
    k_in_window = win[0] if win else 0
    hash_near = False
    structural = None
    if win:
        _K, (_sp, s, e, _c, l, r) = win
        hash_near = any(s - HASH_NEAR_BYTES <= o <= e + HASH_NEAR_BYTES for o in hash_offsets)
        structural = _structural_info(hits[l:r + 1])

    convergence = _detect_convergence(root, src, scoped_hits, decls) if ncat >= CONVERGENCE_MIN_CATEGORIES else []

    structurally_tight = bool(structural and structural["in_function"]
                               and structural["stmt_span"] <= STMT_SPAN_TIGHT)

    if ncat == 0:
        tier = "none"
    elif convergence:
        tier = "collector"
    elif k_in_window >= BUNDLE_MIN_CATEGORIES:
        if hash_near:
            tier = "identifier_forming"
        elif structurally_tight:
            tier = "bundle"
        else:
            tier = "bundle_loose"   # byte-close, but not structurally cohesive -- likely coincidental adjacency
    elif k_in_window >= CLUSTER_MIN_CATEGORIES:
        tier = "cluster"
    else:
        tier = "isolated"

    out = {"tier": tier, "span_bytes_by_k": spans, "k_within_window": k_in_window,
           "hash_near_bundle": hash_near, "structural": structural,
           "convergence": convergence or []}
    if win:
        out["tightest_window"] = {"k": win[0], "span": win[1][0], "start_offset": win[1][1],
                                  "categories": win[1][3]}
    return out


# --------------------------------------------------------------------------
# Vendor mention classification
# --------------------------------------------------------------------------
def _alnum(b):
    return 48 <= b <= 57 or 65 <= b <= 90 or 97 <= b <= 122


def _boundary_ok(buf, s, e):
    if s > 0 and _alnum(buf[s - 1]):
        camel = (97 <= buf[s - 1] <= 122 or 48 <= buf[s - 1] <= 57) and 65 <= buf[s] <= 90
        if not camel:
            return False
    if e < len(buf) and _alnum(buf[e]):
        if not (65 <= buf[e] <= 90):
            return False
    return True


def _snippet(buf, s, e, w=60):
    return buf[max(0, s - w):e + w].decode("utf-8", "replace").replace("\n", " ")


def _classify_js(root, src, s, e):
    node = root.descendant_for_byte_range(s, e)
    if node is None:
        return "text_mention", ""
    t = node.type
    if t == "comment":
        return "text_mention", "comment"
    if t in ("identifier", "property_identifier", "shorthand_property_identifier",
             "shorthand_property_identifier_pattern", "private_property_identifier"):
        par = node.parent
        if par is not None and par.type == "pair":
            key = par.child_by_field_name("key")
            if key is not None and key.id == node.id:
                val = par.child_by_field_name("value")
                return "config_or_flag", "key=%s value=%s" % (
                    _t(src, node).decode("utf-8", "replace")[:60],
                    _t(src, val).decode("utf-8", "replace")[:30] if val is not None else "?")
        return "code_reference", "identifier"
    if t in ("string_fragment", "string", "template_string", "escape_sequence"):
        sn = node
        while sn is not None and sn.type not in ("string", "template_string"):
            sn = sn.parent
        if sn is not None:
            par = sn.parent
            if par is not None and par.type == "pair":
                key = par.child_by_field_name("key")
                if key is not None and key.id == sn.id:
                    val = par.child_by_field_name("value")
                    return "config_or_flag", "key=%s value=%s" % (
                        _t(src, sn).decode("utf-8", "replace")[:60],
                        _t(src, val).decode("utf-8", "replace")[:30] if val is not None else "?")
            content = _t(src, sn)
            run = re.search(rb"[^\s\"'<>()]*" + re.escape(src[s:e]) + rb"[^\s\"'<>()]*", content, re.I)
            if run and (b"://" in run.group(0) or run.group(0).startswith(b"//")):
                return "loader_reference", "url_literal"
        return "text_mention", "string"
    if t in ("regex", "regex_pattern", "number"):
        return "noise", t
    return "text_mention", t


def _classify_html(buf, s, e):
    lt, gt = buf.rfind(b"<", 0, s), buf.rfind(b">", 0, s)
    if lt > gt:
        seg = buf[lt:s]
        tag = re.match(rb"<\s*([A-Za-z0-9-]+)", seg)
        tag = tag.group(1).lower().decode() if tag else ""
        attr = re.search(rb"([A-Za-z_:-]+)\s*=\s*([\"'])[^\"']*$", seg)
        attr = attr.group(1).lower().decode() if attr else ""
        if tag in ("script", "iframe") and attr in ("src", "data-src"):
            return "loader_reference", "<%s %s>" % (tag, attr)
        if tag in ("link", "meta", "a", "img"):
            return "network_hint", "<%s %s>" % (tag, attr)
        return "text_mention", "<%s>" % tag
    before, after = buf[max(0, s - 120):s], buf[e:e + 140]
    if re.search(rb'"[^"\n]{0,80}$', before) and re.match(rb'[^"\n]{0,80}"\s*:', after):
        k = re.search(rb'"([^"\n]{0,80})$', before)
        v = re.match(rb'[^"\n]{0,80}"\s*:\s*([^,}\n]{0,30})', after)
        return "config_or_flag", "key=%s value=%s" % (
            (k.group(1) + buf[s:e]).decode("utf-8", "replace")[:60] if k else "?",
            v.group(1).decode("utf-8", "replace") if v else "?")
    run = re.search(rb"[^\s\"'<>()]*$", before)
    run = (run.group(0) if run else b"") + buf[s:e] + (re.match(rb"[^\s\"'<>()]*", after).group(0))
    if b"://" in run or run.startswith(b"//"):
        return "loader_reference", "url"
    return "text_mention", "text"


def _vendor_mentions(kind, buf, root, vendors):
    out = {}
    head = buf[:600]
    for vname, v in vendors.items():
        pats = [re.compile(re.escape(n.encode()), re.I) for n in v["names"]]
        found = []
        for p in pats:
            for m in p.finditer(buf):
                found.append((m.start(), m.end()))
                if len(found) >= MAX_MENTIONS_PER_VENDOR:
                    break
        if not found:
            continue
        sdk = False
        sdk_markers = []
        if kind == "js":
            for mk in v.get("markers", []):
                if re.search(mk.encode(), buf, re.I):
                    sdk_markers.append(mk)
            ban = v.get("banner")
            sdk = bool(ban and re.search(ban.encode(), head, re.I)) or len(sdk_markers) >= v.get("min_markers", 2)
        counts, example = Counter(), {}
        for s, e in sorted(set(found)):
            if not _boundary_ok(buf, s, e):
                typ, detail = "noise", "token-boundary"
            elif sdk:
                typ, detail = "sdk_code", ",".join(sdk_markers)[:80]
            elif kind == "js" and root is not None:
                typ, detail = _classify_js(root, buf, s, e)
            else:
                typ, detail = _classify_html(buf, s, e)
            counts[typ] += 1
            example.setdefault(typ, {"detail": detail, "snippet": _snippet(buf, s, e)})
        best = min(counts, key=MENTION_RANK.index)
        out[vname] = {"strongest": best, "counts": dict(counts), "example": example[best]}
    return out


# --------------------------------------------------------------------------
# File-level analysis (cached by content hash)
# --------------------------------------------------------------------------
_analysis_cache = {}


def analyze_file(path, kind, vendors):
    raw = Path(path).read_bytes()
    sha = hashlib.sha256(raw).hexdigest()
    key = (sha, kind)
    if key in _analysis_cache:
        return _analysis_cache[key]
    res = {"sha256": sha, "bytes": len(raw), "kind": kind}
    if kind == "html":
        res["vendors"] = _vendor_mentions("html", raw, None, vendors)
        res["norm_hash"] = hashlib.sha256(re.sub(rb"\s+", b" ", raw)).hexdigest()
        _analysis_cache[key] = res
        return res
    parser = new_parser()
    tree = parser.parse(raw)
    root = tree.root_node
    ctx, norm = _dfs(root, raw, want_anchors=False)
    _propagate_aliases(raw, ctx)
    direct, aliased = _resolve_hits(raw, ctx)
    scoped = direct + aliased
    res.update({
        "norm_hash": norm,
        "parse_suspect": bool(root.has_error),
        "categories_direct": sorted({c for _o, c, _n in direct}),
        "categories_scoped": sorted({c for _o, c, _n in scoped}),
        "category_counts_scoped": dict(Counter(c for _o, c, _n in scoped)),
        "alias_only_categories": sorted({c for _o, c, _n in scoped} - {c for _o, c, _n in direct}),
        "tightness": _tightness(root, raw, scoped, ctx.hash_offsets, ctx.decls),
        "hash_constants": sorted(ctx.hash_consts),
        "opacity": round(ctx.mem_opaque / ctx.mem_total, 3) if ctx.mem_total else 0.0,
        "sinks": dict(ctx.sinks),
        "vendors": _vendor_mentions("js", raw, root, vendors),
    })
    _analysis_cache[key] = res
    return res


@functools.lru_cache(maxsize=6)
def _anchors(path):
    raw = Path(path).read_bytes()
    tree = new_parser().parse(raw)
    ctx, _n = _dfs(tree.root_node, raw, want_anchors=True)
    return ctx.anchors


def anchor_similarity(path_a, path_b):
    """Rename-invariant similarity: weighted Jaccard over property names,
    string literals and numeric literals (which minifiers do not rename)."""
    a, b = _anchors(str(path_a)), _anchors(str(path_b))
    keys = a.keys() | b.keys()
    if not keys:
        return 1.0
    mn = sum(min(a.get(k, 0), b.get(k, 0)) for k in keys)
    mx = sum(max(a.get(k, 0), b.get(k, 0)) for k in keys)
    return mn / mx if mx else 1.0


# --------------------------------------------------------------------------
# Site loading
# --------------------------------------------------------------------------
def url_hash(u):
    return hashlib.sha256(u.encode()).hexdigest()[:20]


_STAMP = re.compile(r"/\d{5,8}(?=/)")
_UUID = r"[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}"
_HEXISH = re.compile(r"(%s)|[0-9a-f]{8,}(?:-[0-9a-f]{2,})*" % _UUID, re.I)  # UUIDs identify a script: keep
_VER = re.compile(r"(?<![A-Za-z])v?\d+(?:\.\d+){1,3}(?![A-Za-z])|\.v\d+(?=\.)")


def lineage_key(url):
    u = urlsplit(url)
    path = _STAMP.sub("/{stamp}", u.path)
    path = _HEXISH.sub(lambda m: m.group(1) or "{h}", path)
    path = _VER.sub("{v}", path)
    return (u.netloc.lower() + path)


def load_site(site_dir):
    site = Path(site_dir)
    caps = []
    cp = site / "captures.jsonl"
    if cp.exists():
        for line in cp.read_text(encoding="utf-8", errors="replace").splitlines():
            if line.strip():
                caps.append(json.loads(line))
    caps.sort(key=lambda c: c["timestamp"])
    ts_by_cid = {c["capture_id"]: c["timestamp"] for c in caps}
    cid_by_ts = {c["timestamp"]: c["capture_id"] for c in caps}
    rows = []
    ep = site / "external_scripts.csv"
    if ep.exists():
        with open(ep, newline="", encoding="utf-8", errors="replace") as f:
            for i, r in enumerate(csv.DictReader(f)):
                r["timestamp"] = str(r["timestamp"]).split(".")[0]
                r["archived"] = str(r["archived"]).strip().lower() in ("true", "1")
                rows.append(r)
    return site, caps, ts_by_cid, cid_by_ts, rows


def good(name):
    return not name.startswith("._") and not name.startswith(".")


def collect_instances(site, caps, ts_by_cid, cid_by_ts, rows):
    """Every archived script/html file as an instance dict, with URL when known."""
    by_snap_rows = defaultdict(list)
    for r in rows:
        by_snap_rows[r["timestamp"]].append(r)
    url_by_key = {}
    for ts, rs in by_snap_rows.items():
        cid = cid_by_ts.get(ts)
        for pos, r in enumerate(rs):
            url_by_key[(cid, url_hash(r["script_url"]))] = (r["script_url"], pos + 1)
    inst = []
    for kind in ("external", "inline", "html"):
        d = site / kind
        if not d.exists():
            continue
        for f in sorted(d.iterdir()):
            if not good(f.name) or f.suffix not in (".js", ".html"):
                continue
            parts = f.stem.split("_")
            cid = parts[0]
            if cid not in ts_by_cid:
                continue
            url, pos, slot, uh = None, None, None, None
            if kind == "external" and len(parts) >= 2:
                uh = parts[1]
                url, pos = url_by_key.get((cid, uh), (None, None))
            if kind == "inline" and len(parts) >= 3:
                slot = parts[1]
            inst.append({"kind": kind, "path": str(f), "cid": cid, "ts": ts_by_cid[cid],
                         "url": url, "pos": pos, "slot": slot, "urlhash": uh})
    return inst, by_snap_rows


# --------------------------------------------------------------------------
# Lineages and versions
# --------------------------------------------------------------------------
def inst_key(s):
    """Stable identity of an external script across snapshots: the normalized
    URL, or (if external_scripts.csv is missing) the filename's URL hash."""
    if s["url"]:
        return lineage_key(s["url"])
    if s.get("urlhash"):
        return "urlhash:" + s["urlhash"]
    return None


def build_lineages(scripts):
    """scripts: list of instances (external+inline JS) with 'analysis'. Returns
    a list of lineages: {id, kind, key, members:[instance...]} sorted by time."""
    lineages = []
    by_key = {}
    snaps = sorted({s["ts"] for s in scripts})
    for ts in snaps:
        cur = [s for s in scripts if s["ts"] == ts]
        used = set()
        # 1. exact URL-key matches
        for s in cur:
            k = inst_key(s) if s["kind"] == "external" else None
            if k:
                if k in by_key and by_key[k]["id"] not in used:
                    by_key[k]["members"].append(s)
                    used.add(by_key[k]["id"])
                    s["lineage"] = by_key[k]["id"]
        # 2. fuzzy matches for the rest (renamed externals, inline scripts)
        recent = [L for L in lineages if L["id"] not in used]
        for s in cur:
            if "lineage" in s:
                continue
            best, best_sim = None, 0.0
            thr = FUZZY_EXTERNAL_MIN if s["kind"] == "external" else FUZZY_INLINE_MIN
            for L in recent:
                if L["kind"] != s["kind"] or L["id"] in used:
                    continue
                last = L["members"][-1]
                if snaps.index(last["ts"]) < snaps.index(ts) - 2:
                    continue
                if abs(last["analysis"]["bytes"] - s["analysis"]["bytes"]) > 0.6 * max(last["analysis"]["bytes"], 1):
                    continue
                sim = anchor_similarity(last["path"], s["path"])
                if sim > best_sim:
                    best, best_sim = L, sim
            if best is not None and best_sim >= thr:
                best["members"].append(s)
                used.add(best["id"])
                s["lineage"] = best["id"]
                s["linked_by_similarity"] = round(best_sim, 3)
            else:
                lid = len(lineages)
                k = inst_key(s) if s["kind"] == "external" else None
                L = {"id": lid, "kind": s["kind"], "key": k or "inline#%s" % s["slot"], "members": [s]}
                lineages.append(L)
                used.add(lid)
                s["lineage"] = lid
                if k:
                    by_key.setdefault(k, L)
    return lineages


def versions_of(L):
    """Consecutive members with identical raw bytes form one version."""
    vs = []
    for m in L["members"]:
        if vs and vs[-1]["sha256"] == m["analysis"]["sha256"]:
            vs[-1]["snapshots"].append(m["ts"])
            vs[-1]["last"] = m["ts"]
        else:
            vs.append({"sha256": m["analysis"]["sha256"], "first": m["ts"], "last": m["ts"],
                       "snapshots": [m["ts"]], "instance": m})
    return vs


def fmt_ts(ts):
    return "%s-%s" % (ts[:4], ts[4:6])


# --------------------------------------------------------------------------
# Main pipeline
# --------------------------------------------------------------------------
def analyze_site(site_dir, out_dir, vendors, quiet=False):
    t0 = time.time()
    site, caps, ts_by_cid, cid_by_ts, rows = load_site(site_dir)
    inst, rows_by_snap = collect_instances(site, caps, ts_by_cid, cid_by_ts, rows)
    log = (lambda *a: None) if quiet else (lambda *a: print(*a, file=sys.stderr))
    log("[%s] %d files in %d snapshots" % (site.name, len(inst), len(caps)))

    for i, it in enumerate(inst):
        it["analysis"] = analyze_file(it["path"], "html" if it["kind"] == "html" else "js", vendors)
        if not quiet and (i + 1) % 100 == 0:
            log("  analyzed %d/%d (%.0fs)" % (i + 1, len(inst), time.time() - t0))

    scripts = [it for it in inst if it["kind"] in ("external", "inline")]
    snaps = [c["timestamp"] for c in caps]

    # ---- coverage ------------------------------------------------------
    fetched_counts = [sum(1 for r in rows_by_snap[ts] if r["archived"]) for ts in snaps]
    capped = [(len(rows_by_snap[ts]), f) for ts, f in zip(snaps, fetched_counts)
              if len(rows_by_snap[ts]) > f]
    cap_est = None
    if capped:
        common = Counter(f for _l, f in capped).most_common(1)[0]
        if common[1] >= 3:
            cap_est = common[0]
    coverage, unfetched_vendor = [], defaultdict(list)
    vend_url_res = {vn: [re.compile(u, re.I) for u in v.get("urls", [])] for vn, v in vendors.items()}
    for ts, cap in zip(snaps, caps):
        rs = rows_by_snap[ts]
        arch_pos = [i for i, r in enumerate(rs) if r["archived"]]
        # A row is attributed to the cap when the run had already fetched
        # `cap_est` scripts and this row lies after the last fetched one.
        capped_here = cap_est is not None and len(arch_pos) == cap_est
        last_arch = arch_pos[-1] if arch_pos else -1

        def reason(pos):
            return "fetch_cap" if capped_here and pos > last_arch else "wayback_miss_or_error"
        n_unf = len(rs) - len(arch_pos)
        n_cap = sum(1 for pos, r in enumerate(rs) if not r["archived"] and reason(pos) == "fetch_cap")
        for pos, r in enumerate(rs):
            if r["archived"]:
                continue
            for vn, pats in vend_url_res.items():
                if any(p.search(r["script_url"]) for p in pats):
                    unfetched_vendor[ts].append({"vendor": vn, "url": r["script_url"], "position": pos + 1,
                                                 "reason": reason(pos)})
        new_frac = None
        coverage.append({"snapshot": ts, "listed": len(rs), "fetched": len(arch_pos),
                         "inline": cap.get("inline_script_count"), "unfetched": n_unf,
                         "unfetched_cap": n_cap, "unfetched_miss": n_unf - n_cap,
                         "unfetched_vendor_candidates": len(unfetched_vendor.get(ts, [])),
                         "new_lineage_fraction": new_frac})

    # ---- lineages / versions / events -----------------------------------
    lineages = build_lineages(scripts)
    ts_index = {ts: i for i, ts in enumerate(snaps)}
    seen_before = set()
    for ts in snaps:
        ids = {s["lineage"] for s in scripts if s["ts"] == ts and s["kind"] == "external"}
        c = next(c for c in coverage if c["snapshot"] == ts)
        c["new_lineage_fraction"] = round(len(ids - seen_before) / len(ids), 2) if ids and seen_before else None
        seen_before |= ids

    events, version_rows, lineage_out = [], [], []
    for L in lineages:
        vs = versions_of(L)
        last_url = next((m["url"] for m in reversed(L["members"]) if m["url"]), None)
        listing_ts = {ts for ts, rs in rows_by_snap.items() if last_url and any(r["script_url"] == last_url for r in rs)}
        vout = []
        for i, v in enumerate(vs):
            a = v["instance"]["analysis"]
            row = {"lineage": L["id"], "key": L["key"], "kind": L["kind"], "version": i + 1,
                   "first": v["first"], "last": v["last"], "n_snapshots": len(v["snapshots"]),
                   "bytes": a["bytes"], "sha256": a["sha256"][:12], "norm_hash": a["norm_hash"][:12],
                   "tier": a["tightness"]["tier"], "opacity": a["opacity"],
                   "span_k6": a["tightness"]["span_bytes_by_k"].get(6),
                   "converges": ";".join(sorted({cat for site in a["tightness"]["convergence"]
                                                  for cat in site["categories"]})),
                   "categories_scoped": a["categories_scoped"],
                   "categories_direct": a["categories_direct"],
                   "vendors": {vn: d["strongest"] for vn, d in a["vendors"].items()},
                   "similarity_to_prev": None, "cosmetic_only": None}
            if i > 0:
                p = vs[i - 1]
                pa = p["instance"]["analysis"]
                row["cosmetic_only"] = pa["norm_hash"] == a["norm_hash"]
                row["similarity_to_prev"] = round(anchor_similarity(p["instance"]["path"], v["instance"]["path"]), 4)
                gap = [ts for ts in snaps[ts_index[p["last"]] + 1: ts_index[v["first"]]]]
                gap_unfetched = [ts for ts in gap if ts in listing_ts]
                base = {"lineage": L["id"], "key": L["key"], "from_snapshot": p["last"], "to_snapshot": v["first"],
                        "gap_snapshots": len(gap), "gap_listed_but_unfetched": len(gap_unfetched),
                        "similarity": row["similarity_to_prev"], "cosmetic_only": row["cosmetic_only"],
                        "prev_sha": pa["sha256"][:12], "new_sha": a["sha256"][:12]}
                for c in sorted(set(a["categories_scoped"]) - set(pa["categories_scoped"])):
                    events.append({**base, "event": "category_added", "detail": c})
                new_raw = Path(v["instance"]["path"]).read_bytes()
                for c in sorted(set(pa["categories_scoped"]) - set(a["categories_scoped"])):
                    still = names_still_in_source(c, new_raw)
                    events.append({**base, "event": "category_removed_uncertain" if still else "category_removed",
                                   "detail": c + (" [API name still in source: may be hidden by obfuscation]" if still else "")})
                if pa["tightness"]["tier"] != a["tightness"]["tier"]:
                    same = set(pa["categories_scoped"]) == set(a["categories_scoped"])
                    events.append({**base, "event": "tier_changed", "detail": "%s->%s%s" % (
                        pa["tightness"]["tier"], a["tightness"]["tier"],
                        " [category set unchanged: layout-only]" if same else "")})
                if abs(a["opacity"] - pa["opacity"]) >= 0.10:
                    events.append({**base, "event": "obfuscation_shift", "detail": "opacity %.2f->%.2f" % (pa["opacity"], a["opacity"])})
                for vn in sorted(set(a["vendors"]) | set(pa["vendors"])):
                    x, y = pa["vendors"].get(vn, {}).get("strongest"), a["vendors"].get(vn, {}).get("strongest")
                    if x != y:
                        events.append({**base, "event": "vendor_evidence_changed", "detail": "%s: %s->%s" % (vn, x, y)})
            else:
                if a["categories_scoped"]:
                    events.append({"lineage": L["id"], "key": L["key"], "from_snapshot": "", "to_snapshot": v["first"],
                                   "gap_snapshots": "", "gap_listed_but_unfetched": "", "similarity": "", "cosmetic_only": "",
                                   "prev_sha": "", "new_sha": a["sha256"][:12], "event": "lineage_first_seen_with_signals",
                                   "detail": ",".join(a["categories_scoped"])})
            vout.append(row)
            version_rows.append(row)
        lineage_out.append({"id": L["id"], "key": L["key"], "kind": L["kind"], "versions": vout})

    # ---- vendor matrix & snapshot signals ---------------------------------
    vendor_matrix = defaultdict(dict)
    for it in inst:
        for vn, d in it["analysis"].get("vendors", {}).items():
            cur = vendor_matrix[vn].get(it["ts"])
            if cur is None or MENTION_RANK.index(d["strongest"]) < MENTION_RANK.index(cur["strongest"]):
                vendor_matrix[vn][it["ts"]] = {"strongest": d["strongest"], "example": d["example"], "file": Path(it["path"]).name}
    snapshot_signals = defaultdict(lambda: defaultdict(int))
    for it in scripts:
        for c in it["analysis"]["categories_scoped"]:
            snapshot_signals[it["ts"]][c] += 1

    result = {"site": site.name, "snapshots": snaps, "fetch_cap_estimate": cap_est,
              "n_files": len(inst), "coverage": coverage, "lineages": lineage_out, "events": events,
              "vendor_matrix": {vn: {ts: d["strongest"] for ts, d in m.items()} for vn, m in vendor_matrix.items()},
              "unfetched_vendor_candidates": unfetched_vendor,
              "parse_suspect_files": sum(1 for it in scripts if it["analysis"].get("parse_suspect")),
              "runtime_seconds": round(time.time() - t0, 1)}
    write_outputs(Path(out_dir), result, version_rows, events, snapshot_signals, vendor_matrix, vendors)
    return result


# --------------------------------------------------------------------------
# Output
# --------------------------------------------------------------------------
def write_outputs(out, R, version_rows, events, snapshot_signals, vendor_matrix, vendors):
    out.mkdir(parents=True, exist_ok=True)
    (out / "analysis.json").write_text(json.dumps(R, indent=1, default=list), encoding="utf-8")
    ev_cols = ["event", "detail", "lineage", "key", "from_snapshot", "to_snapshot", "gap_snapshots",
               "gap_listed_but_unfetched", "similarity", "cosmetic_only", "prev_sha", "new_sha"]
    with open(out / "events.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=ev_cols)
        w.writeheader()
        for e in events:
            w.writerow({k: e.get(k, "") for k in ev_cols})
    vcols = ["lineage", "key", "kind", "version", "first", "last", "n_snapshots", "bytes", "sha256", "norm_hash",
             "similarity_to_prev", "cosmetic_only", "tier", "span_k6", "converges", "opacity", "categories_direct",
             "categories_scoped", "vendors"]
    with open(out / "versions.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=vcols)
        w.writeheader()
        for r in version_rows:
            rr = dict(r)
            for k in ("categories_direct", "categories_scoped"):
                rr[k] = ";".join(rr[k])
            rr["vendors"] = ";".join("%s=%s" % kv for kv in rr["vendors"].items())
            w.writerow({k: rr.get(k, "") for k in vcols})
    cats = sorted({c for m in snapshot_signals.values() for c in m})
    with open(out / "snapshot_signals.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["snapshot"] + cats)
        for ts in R["snapshots"]:
            w.writerow([ts] + [snapshot_signals[ts].get(c, 0) for c in cats])

    L = []
    L.append("# %s: fingerprint-evidence report\n" % R["site"])
    L.append("%d files, %d snapshots (%s to %s), %d files with parse suspicion, %.0fs.\n" % (
        R["n_files"], len(R["snapshots"]), fmt_ts(R["snapshots"][0]), fmt_ts(R["snapshots"][-1]),
        R["parse_suspect_files"], R["runtime_seconds"]))
    L.append("Structural evidence only (no data-flow analysis); tiers are heuristic and uncalibrated.\n")
    L.append("## Coverage\n")
    L.append("Estimated fetch cap: %s\n" % (R["fetch_cap_estimate"] or "none detected"))
    L.append("| snapshot | listed | fetched | inline | unfetched | due to cap | miss/error | vendor URLs unfetched | new-lineage frac |")
    L.append("|---|---|---|---|---|---|---|---|---|")
    for c in R["coverage"]:
        L.append("| %s | %d | %d | %s | %d | %d | %d | %d | %s |" % (
            fmt_ts(c["snapshot"]), c["listed"], c["fetched"], c["inline"], c["unfetched"], c["unfetched_cap"], c["unfetched_miss"],
            c["unfetched_vendor_candidates"], c["new_lineage_fraction"] if c["new_lineage_fraction"] is not None else ""))
    L.append("\nnew-lineage frac = share of this snapshot's external scripts with no earlier lineage; a spike suggests a site rebuild.\n")
    if R["unfetched_vendor_candidates"]:
        L.append("### Vendor-pattern scripts listed but not fetched\n")
        for ts in sorted(R["unfetched_vendor_candidates"]):
            for u in R["unfetched_vendor_candidates"][ts]:
                L.append("- %s: %s at listing position %d (%s): `%s`" % (fmt_ts(ts), u["vendor"], u["position"], u["reason"], u["url"][:110]))
        L.append("")
    L.append("## Vendor evidence by snapshot\n")
    L.append("S=SDK code, C=code reference, L=loader reference, F=config/flag, N=network hint, T=text mention, x=noise only, U=vendor URL listed but unfetched\n")
    tss = R["snapshots"]
    L.append("| vendor | " + " | ".join(t[2:6] for t in tss) + " |")
    L.append("|---|" + "---|" * len(tss))
    for vn in sorted(set(R["vendor_matrix"]) | {u["vendor"] for us in R["unfetched_vendor_candidates"].values() for u in us}):
        cells = []
        for ts in tss:
            m = R["vendor_matrix"].get(vn, {}).get(ts)
            u = any(x["vendor"] == vn for x in R["unfetched_vendor_candidates"].get(ts, []))
            cells.append(("%s" % MENTION_LETTER.get(m, "")) + ("U" if u else "") or ".")
        L.append("| %s | %s |" % (vn, " | ".join(cells)))
    L.append("\n### Example evidence per vendor (strongest type, first snapshot seen)\n")
    for vn in sorted(vendor_matrix):
        ts = sorted(vendor_matrix[vn])[0]
        d = vendor_matrix[vn][ts]
        best = min(vendor_matrix[vn].items(), key=lambda kv: (MENTION_RANK.index(kv[1]["strongest"]), kv[0]))
        L.append("- **%s** best evidence `%s` in %s (%s): `%s` %s" % (
            vn, best[1]["strongest"], fmt_ts(best[0]), best[1]["file"][:28], best[1]["example"]["snippet"][:110],
            "[%s]" % best[1]["example"]["detail"] if best[1]["example"]["detail"] else ""))
    L.append("\n## Script lineages with signal evidence\n")
    L.append("Versions are grouped by identical bytes. `sim` is rename-invariant similarity to the previous version; `cosmetic` means the token stream is unchanged.\n")
    for lin in R["lineages"]:
        vs = lin["versions"]
        if not any(v["categories_scoped"] for v in vs):
            continue
        L.append("### %s  (lineage %d, %s)\n" % (lin["key"][:100], lin["id"], lin["kind"]))
        L.append("| ver | span | snaps | KB | tier | k6 span B | converges | opacity | categories (scoped; +alias-only) | sim | cosmetic |")
        L.append("|---|---|---|---|---|---|---|---|---|---|---|")
        for v in vs:
            alias_only = sorted(set(v["categories_scoped"]) - set(v["categories_direct"]))
            L.append("| %d | %s..%s | %d | %d | %s | %s | %s | %.2f | %s%s | %s | %s |" % (
                v["version"], fmt_ts(v["first"]), fmt_ts(v["last"]), v["n_snapshots"], v["bytes"] // 1000, v["tier"],
                v["span_k6"] if v["span_k6"] is not None else "-", v["converges"] or "-", v["opacity"],
                ",".join(v["categories_scoped"]) or "-", (" (+%s)" % ",".join(alias_only)) if alias_only else "",
                v["similarity_to_prev"] if v["similarity_to_prev"] is not None else "", "yes" if v["cosmetic_only"] else ("no" if v["cosmetic_only"] is False else "")))
        L.append("")
    L.append("## Change events (version transitions)\n")
    L.append("Each event is bounded by the last snapshot of the old version and the first of the new one; `gap` counts snapshots between them and how many of those had the script listed but unfetched (so the true change date is uncertain).\n")
    L.append("| event | detail | from | to | gap | listed-unfetched | sim | cosmetic | lineage |")
    L.append("|---|---|---|---|---|---|---|---|---|")
    for e in sorted(R["events"], key=lambda e: (e["to_snapshot"], e["event"], e["detail"])):
        L.append("| %s | %s | %s | %s | %s | %s | %s | %s | %s |" % (
            e["event"], e["detail"], fmt_ts(e["from_snapshot"]) if e["from_snapshot"] else "", fmt_ts(e["to_snapshot"]),
            e["gap_snapshots"], e["gap_listed_but_unfetched"], e["similarity"], e["cosmetic_only"], e["key"][:60]))
    (out / "report.md").write_text("\n".join(L) + "\n", encoding="utf-8")


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("site_dir", help="site directory (contains external/, inline/, html/, captures.jsonl, external_scripts.csv)")
    ap.add_argument("--out", default=None, help="output directory (default: <site_dir>/analysis)")
    ap.add_argument("--vendors", default=None, help="JSON file of extra vendors to merge into the vendor table")
    ap.add_argument("--quiet", action="store_true")
    a = ap.parse_args()
    vendors = dict(VENDORS)
    if a.vendors:
        extra = json.loads(Path(a.vendors).read_text(encoding="utf-8"))
        vendors.update(extra)
    if not Path(a.site_dir).is_dir():
        sys.exit("not a directory: %s" % a.site_dir)
    out = a.out or str(Path(a.site_dir) / "analysis")
    R = analyze_site(a.site_dir, out, vendors, quiet=a.quiet)
    print("wrote %s (report.md, analysis.json, events.csv, versions.csv, snapshot_signals.csv); %d events" % (out, len(R["events"])))


if __name__ == "__main__":
    main()