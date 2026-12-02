#!/usr/bin/env python3
"""
test_oracle.py -- offline checks of the value check (oracle.py) on a synthetic capture where we know which values are in the request.

    python src/tests/test_oracle.py      # prints PASS / FAIL
"""
import base64
import csv
import hashlib
import json
import sys
import tempfile
from pathlib import Path
from urllib.parse import quote

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import analyze  # noqa: E402
import oracle  # noqa: E402

FAILS = []


def check(name, ok, detail=""):
    print(("ok   " if ok else "FAIL ") + name + (("  -- " + str(detail)) if detail and not ok else ""))
    if not ok:
        FAILS.append(name)


W = "https://ir.ebaystatic.com/rs/v/vendor.js"
D = "https://cas.avalon.perfdrive.com/jsdata"
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.8010.12 Safari/537.36"
CANVAS = "data:image/png;base64," + "iVBORw0KGgoAAAANSUhEUgAAANwAAAAo" * 8
TZ = "America/New_York"


def part(f, d=None):
    p = {"f": f, "r": W, "c": "src", "imp": False}
    if d:
        p["d"] = d
    return p


def rd(f, v, **kw):
    return dict({"k": "read", "t": 1, "f": f, "s": W, "v": v}, **kw)


def main():
    body = json.dumps({"ua": quote(UA), "w": 1280, "lang": "en-US", "tz": base64.b64encode(TZ.encode()).decode(), "c": hashlib.md5(CANVAS.encode()).hexdigest(),
                       "plugins": ["PDF Viewer", "Chrome PDF Viewer"], "ck": "ABCDEFGH12345"})
    ev = [{"k": "init", "t": 0, "url": "https://www.ebay.com/", "hooked": 1},
          {"k": "req", "method": "GET", "url": W, "type": "script", "decision": "served_script", "filled": False},
          {"k": "instr", "url": W, "inline": False, "status": "ok", "sha256": "ab" * 32},
          rd("Navigator.userAgent", UA), rd("Screen.width", 1280), rd("Navigator.language", "en-US"),
          rd("Intl.DateTimeFormat.resolvedOptions", json.dumps({"locale": "en-US", "timeZone": TZ})),
          rd("HTMLCanvasElement.toDataURL", CANVAS[:4096], len=len(CANVAS)), rd("HTMLCanvasElement.toBlob", "x" * 4096, len=9000, trunc=1), rd("Navigator.plugins", json.dumps(["PDF Viewer", "Chrome PDF Viewer"]), json=1),
          rd("Navigator.hardwareConcurrency", 8), rd("Document.cookie", "a=1; sess=ABCDEFGH12345; _t=zzzz9999"), rd("Navigator.vendor", "Google Inc."), rd("Navigator.appVersion", UA[len("Mozilla/"):]), rd("Navigator.platform", "[object Platform]"),
          {"k": "flow", "t": 5, "sink": "XMLHttpRequest.send", "cls": "network", "url": D, "writer": W, "method": "POST",
           "parts": {"body": [part("Navigator.userAgent"), part("Screen.width"), part("Navigator.language"), part("Intl.DateTimeFormat.resolvedOptions#timeZone"),
                              part("HTMLCanvasElement.toDataURL"), part("HTMLCanvasElement.toBlob"), part("Navigator.plugins"), part("Navigator.hardwareConcurrency"), part("Navigator.vendor"),
                              part("Navigator.platform")],
                     "headers": [part("Navigator.vendor")]}},
          {"k": "req", "method": "POST", "url": D, "type": "xhr", "decision": "blocked_unlisted", "post_preview": body},
          {"k": "flow", "t": 9, "sink": "html:innerHTML", "cls": "markup", "url": None, "writer": W, "parts": {"body": [part("Navigator.userAgent")]},
           "pay": "<div class='x'>hello</div>"},
          {"k": "flow", "t": 9, "sink": "html:innerHTML", "cls": "markup", "url": None, "writer": W, "parts": {"body": [part("Navigator.vendor")]},
           "pay": "<img src=\"https://rover.ebay.com/px?g=" + quote("Google Inc.") + "&amp;z=1\">"},
          {"k": "req", "method": "GET", "url": "https://rover.ebay.com/px?g=" + quote("Google Inc.") + "&z=1", "type": "image", "decision": "blocked_unlisted"},
          {"k": "req", "method": "GET", "url": "https://rover.ebay.com/ua?u=" + quote(UA), "type": "image", "decision": "blocked_unlisted"},
          {"k": "flow", "t": 9, "sink": "document.cookie", "cls": "storage", "url": "https://www.ebay.com", "writer": W, "store": True,
           "parts": {"body": [part("Document.cookie")]}, "pay": "sess=ABCDEFGH12345; path=/"},
          {"k": "flow", "t": 10, "sink": "Storage.setItem", "cls": "storage", "url": "localStorage:fp", "writer": W, "store": True,
           "parts": {"body": [part("Navigator.userAgent")]}, "pay": UA}]
    with tempfile.TemporaryDirectory() as t:
        d = Path(t) / "runs" / "ebay.com" / "2022" / "c1"
        d.mkdir(parents=True)
        with open(d / "capture.jsonl", "w") as f:
            for i, e in enumerate(ev):
                f.write(json.dumps(dict(e, i=i, tw=i)) + "\n")
        (d / "meta.json").write_text(json.dumps({"capture_id": "c1", "page_url": "https://www.ebay.com/", "timestamp": "20220615000000", "errors": []}))
        out = Path(t) / "an"
        analyze.run(Path(t) / "runs" / "ebay.com", out)
        rows = oracle.run(Path(t) / "runs" / "ebay.com", out)
        by = {}
        for r in rows:
            by[(r["flow_i"], r["feature"], r["part"])] = r
        flows = sorted({int(r["flow_i"]) for r in rows})
        x, h, mkf, ck, s = flows[0], flows[1], flows[2], flows[3], flows[4]

        def v(i, feat, part="body"):
            r = by[(str(i), feat, part)]
            return r["oracle_verdict"], r["oracle_how"]
        check("a long value found percent-encoded is confirmed (url)", v(x, "Navigator.userAgent") == ("confirmed", "url"), v(x, "Navigator.userAgent"))
        check("a short value that stands alone is only weak", v(x, "Screen.width")[0] == "weak", v(x, "Screen.width"))
        check("language en-US (short) is weak, not confirmed", v(x, "Navigator.language")[0] == "weak", v(x, "Navigator.language"))
        check("one key of an object read (timeZone) found inside base64 is confirmed", v(x, "Intl.DateTimeFormat.resolvedOptions") == ("confirmed", "base64"),
              v(x, "Intl.DateTimeFormat.resolvedOptions"))
        check("a value the script hashed itself (md5 of a canvas string) is confirmed as hash", v(x, "HTMLCanvasElement.toDataURL") == ("confirmed", "md5"),
              v(x, "HTMLCanvasElement.toDataURL"))
        check("a truncated value that is not found cannot be called absent (value_truncated)", by[(str(x), "HTMLCanvasElement.toBlob", "body")]["oracle_reason"] == "value_truncated")
        check("a list value is confirmed when its leaves are present", v(x, "Navigator.plugins")[0] == "confirmed", v(x, "Navigator.plugins"))
        check("a value absent from the body is not_found", v(x, "Navigator.vendor") == ("not_found", ""), v(x, "Navigator.vendor"))
        check("a placeholder read is not_checkable (no_value)", by[(str(x), "Navigator.platform", "body")]["oracle_reason"] == "no_value")
        check("a feature only in headers is not_checkable (headers_only)", by[(str(x), "Navigator.vendor", "headers")]["oracle_reason"] == "headers_only")
        check("innerHTML that does not contain the user agent is not_found (label was over-approximate)", v(h, "Navigator.userAgent") == ("not_found", ""), v(h, "Navigator.userAgent"))
        check("a storage write that holds the user agent is confirmed from the payload", v(s, "Navigator.userAgent")[0] == "confirmed"
              and by[(str(s), "Navigator.userAgent", "body")]["oracle_where"] == "payload")
        check("a cookie write carrying one value of the jar is confirmed (the jar is split into cookies)", v(ck, "Document.cookie")[0] == "confirmed", v(ck, "Document.cookie"))
        rec = list(csv.DictReader(open(out / "oracle_recall.csv")))
        miss = [r for r in rec if r["feature"] == "Document.cookie"]
        check("recall: a cookie value in the POST body that no label named is listed as missed", any(r["url"].startswith(D) and r["request_had_labels"] == "true" for r in miss), rec)
        check("recall: values the labels did name are not listed as missed", not any(r["feature"] == "Navigator.userAgent" and r["url"].startswith(D) for r in rec), rec)
        check("recall: appVersion, which is the user agent minus 'Mozilla/', is not reported when the user agent is in the request",
              not any(r["feature"] == "Navigator.appVersion" and r["url"].startswith(D) for r in rec), [r["feature"] for r in rec])
        check("recall: a user agent in a request that carries no label is reported", any(r["feature"] == "Navigator.userAgent" and "rover.ebay.com/ua" in r["url"] for r in rec), rec)
        mk = list(csv.DictReader(open(out / "oracle_markup_requests.csv")))
        check("markup link: an innerHTML flow is tied to the image request its markup caused", len(mk) == 1 and mk[0]["dest_org"] == "eBay" and "Navigator.vendor" in mk[0]["features"], mk)
        # second pass: replay -> analyze -> oracle -> analyze, written to another folder
        out2 = Path(t) / "an_linked"
        analyze.run(Path(t) / "runs" / "ebay.com", out2, out)
        fl2 = list(csv.DictReader(open(out2 / "flows.csv")))
        ff2 = list(csv.DictReader(open(out2 / "flow_features.csv")))
        m = [r for r in fl2 if r["sink"] == "html:innerHTML" and r["via_markup"] == "true"]
        check("second pass: the markup flow takes the destination of the request its markup caused", len(m) == 1 and m[0]["dest_org"] == "eBay" and m[0]["cls_effective"] == "resource"
              and m[0]["cls"] == "markup" and m[0]["dest_party"] == "first", m)
        check("second pass: a markup flow with no URL stays markup, without a destination", any(r["sink"] == "html:innerHTML" and r["via_markup"] == "false" and r["dest_org"] == "" for r in fl2))
        hv = [r for r in ff2 if r["feature"] == "Navigator.vendor" and r["via_markup"] == "true"]
        check("second pass: the linked row is in the headline view and carries the oracle verdict", hv and hv[0]["headline"] == "true" and hv[0]["oracle_verdict"] in ("confirmed", "weak")
              and hv[0]["headline_value_found"] == "true", hv)
        check("second pass: the first pass is untouched (no via_markup rows there)", not any(r["via_markup"] == "true" for r in csv.DictReader(open(out / "flows.csv"))))
        check("second pass: row counts of unlinked flows are unchanged", len(fl2) == len(list(csv.DictReader(open(out / "flows.csv")))))
        summ = list(csv.DictReader(open(out / "oracle_summary.csv")))
        check("oracle_summary counts the verdicts per sink", sum(int(r["not_found"] or 0) for r in summ if r["sink"] == "html:innerHTML") == 1, summ)
    print("\nPASS" if not FAILS else "\nFAIL: %d check(s): %s" % (len(FAILS), "; ".join(FAILS)))
    sys.exit(1 if FAILS else 0)


if __name__ == "__main__":
    main()
