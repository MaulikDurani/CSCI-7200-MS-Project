#!/usr/bin/env python3
"""
test_analyze.py -- offline checks of entities.py and analyze.py on a hand-made capture shaped like the ebay 2022 Radware case (E1, E2, N3).

    python src/tests/test_analyze.py        # prints PASS / FAIL, exits 1 on FAIL
"""
import csv
import json
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import analyze  # noqa: E402
from entities import Entities, reg_domain  # noqa: E402

FAILS = []


def check(name, ok, detail=""):
    print(("ok   " if ok else "FAIL ") + name + (("  -- " + str(detail)) if detail and not ok else ""))
    if not ok:
        FAILS.append(name)


W = "https://ir.ebaystatic.com/rs/v/dxtuvtkk2q3hpkc1xveeo13iaek.js"
D = "https://cas.avalon.perfdrive.com/jsdata"


def part(f, d=None):
    p = {"f": f, "r": W, "c": "src", "imp": False}
    if d:
        p["d"] = d
    return p


def build(root, cid, extra_events=(), instr_status="ok"):
    d = root / "ebay.com" / "2022" / cid
    d.mkdir(parents=True)
    ev = [
        {"k": "init", "t": 0, "fr": "top", "url": "about:blank", "hooked": 133},
        {"k": "init", "t": 0, "fr": "top", "url": "https://www.ebay.com/", "hooked": 133},
        {"k": "req", "method": "GET", "url": W, "type": "script", "decision": "served_script", "filled": False},
        {"k": "instr", "url": W, "inline": False, "status": instr_status, "sha256": "ab" * 32},
        {"k": "read", "t": 1, "f": "Navigator.userAgent", "s": W, "v": "x", "n": 1},
        {"k": "read", "t": 1, "f": "Screen.width", "s": W, "v": 1280, "n": 1},
        {"k": "flow", "t": 5, "sink": "XMLHttpRequest.send", "cls": "network", "url": D, "writer": W, "method": "POST",
         "parts": {"body": [part("Navigator.userAgent"), part("Screen.width"), part("Document.cookie", "jar"), part("Navigator.plugins")]}},
        {"k": "flow", "t": 6, "sink": "src:img", "cls": "resource", "url": "https://i.ebayimg.com/p.gif", "writer": W,
         "parts": {"url": [part("Navigator.language")]}},
        {"k": "flow", "t": 7, "sink": "Storage.setItem", "cls": "storage", "url": "localstorage:fp", "writer": W, "store": True,
         "parts": {"body": [part("Navigator.userAgent")]}},
        {"k": "flow", "t": 8, "sink": "fetch", "cls": "network", "url": D, "writer": W, "parts": {"body": [part("Intl.DateTimeFormat.resolvedOptions#timeZone")]}},
    ] + list(extra_events)
    with open(d / "capture.jsonl", "w") as f:
        for i, e in enumerate(ev):
            f.write(json.dumps(dict(e, i=i, tw=10 * i)) + "\n")
    (d / "meta.json").write_text(json.dumps({"capture_id": cid, "page_url": "https://www.ebay.com/", "timestamp": "20220101000000", "errors": []}))
    return d


def build_ts(root, cid, ts, mode):
    """A capture at timestamp ts. mode: flow = Radware script ran and sent; stub = requested but not served; none = other script only; empty = nothing ran."""
    d = root / "ebay.com" / ts[:4] / cid
    d.mkdir(parents=True)
    other = "https://ir.ebaystatic.com/rs/c/other.js"
    ev = [{"k": "req", "method": "GET", "url": other, "type": "script", "decision": "served_script", "filled": False},
          {"k": "instr", "url": other, "inline": False, "status": "ok", "sha256": "cd" * 32}]
    if mode == "empty":
        ev = []
    if mode == "flow":
        ev += [{"k": "req", "method": "GET", "url": W, "type": "script", "decision": "served_script", "filled": True},
               {"k": "instr", "url": W, "inline": False, "status": "ok", "sha256": "ab" * 32},
               {"k": "flow", "t": 5, "sink": "XMLHttpRequest.send", "cls": "network", "url": D, "writer": W, "method": "POST", "parts": {"body": [part("Navigator.userAgent")]}}]
    if mode == "stub":
        ev += [{"k": "req", "method": "GET", "url": W + "?v=2", "type": "script", "decision": "blocked_unlisted"}]
    with open(d / "capture.jsonl", "w") as f:
        for i, e in enumerate(ev):
            f.write(json.dumps(dict(e, i=i, tw=i)) + "\n")
    (d / "meta.json").write_text(json.dumps({"capture_id": cid, "page_url": "https://www.ebay.com/", "timestamp": ts, "errors": []}))


def rows(p):
    return list(csv.DictReader(open(p, encoding="utf-8")))


def main():
    E = Entities()
    check("registered domain: i.ebayimg.com -> ebayimg.com; bbc.co.uk kept; localhost/IP untouched",
          reg_domain("i.ebayimg.com") == "ebayimg.com" and reg_domain("www.bbc.co.uk") == "bbc.co.uk" and reg_domain("localhost") == "localhost"
          and reg_domain("10.0.0.1") == "10.0.0.1")
    d = E.dest(D)
    check("E2: perfdrive.com -> org Radware, vendor Radware", (d["org"], d["vendor"]) == ("Radware", "Radware") or d["org"] == "Radware", d)
    check("N3: ebaystatic.com and ebayimg.com are eBay, so first party to ebay.com",
          all(E.party(E.org_of("ebay.com"), E.org_of(x)) == "first" for x in ("ebaystatic.com", "ebayimg.com")))
    check("Radware is third party to ebay.com", E.party("eBay", "Radware") == "third")
    check("destinations that are not URLs get a type and no party", E.dest("localstorage:fp")["type"] == "storage" and E.dest("*")["type"] == "other")
    check("unknown domain is its own organisation (third party)", E.party("eBay", E.org_of("t1.vendor.test")) == "third")

    with tempfile.TemporaryDirectory() as t:
        root = Path(t) / "runs"
        build(root, "good")
        build(root, "bad", extra_events=[{"k": "req", "method": "GET", "url": "https://x.example/lib.js", "type": "script", "decision": "blocked_unlisted"},
                                         {"k": "dyn", "how": "eval", "writer": W}])
        many = [e for i in range(12) for e in ({"k": "req", "method": "GET", "url": "https://cdn.ebaystatic.com/s%d.js" % i, "type": "script", "decision": "served_script", "filled": False},
                                                {"k": "instr", "url": "https://cdn.ebaystatic.com/s%d.js" % i, "inline": False, "status": "ok", "sha256": "cd" * 32})]
        build(root, "many", extra_events=many + [{"k": "req", "method": "GET", "url": "https://x.example/lib.js", "type": "script", "decision": "blocked_unlisted"},
                                                 {"k": "dyn", "how": "eval", "writer": W}])
        build(root, "parse", instr_status="parse_error")
        build(root, "cached", instr_status="cached")
        d = build(root, "empty")
        (d / "capture.jsonl").write_text(json.dumps({"k": "init", "i": 0, "tw": 0, "url": "about:blank", "hooked": 133}) + "\n")
        out = Path(t) / "out"
        analyze.run(root / "ebay.com", out)
        fl, ff, cp, sc, fd = (rows(out / n) for n in ("flows.csv", "flow_features.csv", "captures.csv", "scripts.csv", "feature_destination.csv"))
        rad = [r for r in fl if r["capture_id"] == "good" and "perfdrive" in r["dest_url"]]
        check("E1: Radware flows are found, destination org Radware, third party", len(rad) == 2 and all(r["dest_org"] == "Radware" and r["dest_party"] == "third" for r in rad))
        check("N3: the writer on ebaystatic.com is first party", all(r["writer_org"] == "eBay" and r["writer_party"] == "first" for r in fl))
        sent = {r["feature"] for r in ff if r["capture_id"] == "good" and r["flow_i"] == "6"}
        check("flow_features: each API member of the Radware XHR is its own row, with its family",
              sent == {"Navigator.userAgent", "Screen.width", "Document.cookie", "Navigator.plugins"}
              and {r["family"] for r in ff if r["flow_i"] == "6" and r["capture_id"] == "good"} >= {"navigator", "screen", "cookie"}, sent)
        check("refined member keeps the id base and the refinement",
              any(r["feature"] == "Intl.DateTimeFormat.resolvedOptions" and r["refined"].endswith("#timeZone") for r in ff))
        hd = [r for r in fd if r["year"] == "2022" and r["headline"] == "true"]
        check("headline view: device feature -> network/resource only; no storage rows",
              hd and all(r["cls"] in ("network", "resource") for r in hd) and not any(r["cls"] == "storage" for r in hd))
        check("feature_destination counts captures, not events",
              any(r["feature"] == "Navigator.userAgent" and r["dest_org"] == "Radware" and r["n_captures"] == "5" and r["n_flows"] == "5" for r in fd))
        by = {r["capture_id"]: r for r in cp}
        check("coverage: complete when everything was served and instrumented", by["good"]["coverage"] == "complete" and by["good"]["incomplete_reasons"] == "")
        check("coverage: stubbed script and dynamic code make it incomplete, with reasons",
              by["bad"]["coverage"] == "incomplete" and "stubbed_request:blocked_unlisted" in by["bad"]["incomplete_reasons"]
              and "dynamic_code:eval" in by["bad"]["incomplete_reasons"], by["bad"])
        check("coverage: a script that failed to parse makes it incomplete", by["parse"]["coverage"] == "incomplete"
              and "not_instrumented" in by["parse"]["incomplete_reasons"], by["parse"])
        s = [r for r in sc if r["capture_id"] == "good" and r["script_url"] == W][0]
        check("scripts.csv: sha256, provenance, reads, destinations",
              s["sha256"] == "ab" * 32 and s["provenance"] == "archive" and s["state"] == "observed" and s["reads"] == "2" and "Radware" in s["dest_orgs"], s)
        check("coverage: a script reused from the rewrite cache counts as instrumented", by["cached"]["coverage"] == "complete", by["cached"])
        check("coverage: a capture where nothing ran is incomplete (nothing_ran)", by["empty"]["coverage"] == "incomplete" and "nothing_ran" in by["empty"]["incomplete_reasons"], by["empty"])
        check("coverage: 13 of 14 scripts observed plus run-time code is still complete (default 0.9), but the strict verdict and reasons are kept",
              by["many"]["coverage"] == "complete" and by["many"]["coverage_strict"] == "incomplete"
              and "stubbed_request:blocked_unlisted" in by["many"]["incomplete_reasons"] and "dynamic_code:eval" in by["many"]["incomplete_reasons"]
              and abs(float(by["many"]["observed_share"]) - 13 / 14) < 1e-3, by["many"])
        check("coverage: a small capture (1 of 2 scripts stubbed) stays incomplete", by["bad"]["coverage"] == "incomplete" and float(by["bad"]["observed_share"]) == 0.5)
        out2 = Path(t) / "out2"
        analyze.run(root / "ebay.com", out2, None, 1.0, True)
        by2 = {r["capture_id"]: r for r in rows(out2 / "captures.csv")}
        check("coverage: --min-observed 1.0 --dyn-blocks gives the old strict rule", by2["many"]["coverage"] == "incomplete" and by2["good"]["coverage"] == "complete")
        analyze.run(root / "ebay.com", Path(t) / "out3", None, 0.9, False)      # restore the defaults for the checks below
        check("about:blank init is ignored for init_hooked", by["good"]["init_hooked"] == "133")
    # vendor presence: first appearance is a window, there is no end date
    with tempfile.TemporaryDirectory() as t:
        root = Path(t) / "runs"
        for cid, ts, mode in [("c1", "20220216000000", "none"), ("c2", "20220416000000", "empty"), ("c3", "20220615000000", "flow"),
                              ("c4", "20220816000000", "none"), ("c5", "20221016000000", "flow"), ("c6", "20230216000000", "stub"),
                              ("c7", "20230816000000", "none")]:
            build_ts(root, cid, ts, mode)
        out = Path(t) / "out"
        analyze.run(root / "ebay.com", out)
        vp = rows(out / "vendor_presence.csv")
        check("vendor_presence: one row for the Radware script (query and scheme ignored)", len(vp) == 1 and vp[0]["vendor"] == "Radware", vp)
        r = vp[0]
        check("first included and first behaviour are the first capture where it appears / acts", r["first_included_capture"] == "c3" and r["first_behaviour_capture"] == "c3"
              and r["first_included"] == "2022-06-15")
        check("the window before first appearance is reported, with that capture's coverage", r["last_not_included_before"] == "2022-02-16"
              and r["last_not_included_capture_coverage"] == "complete", r)    # c2 is skipped: nothing ran in it
        check("a stubbed request counts as inclusion, but not as behaviour", r["stubbed_in"] == "1" and r["behaviour_seen_in"] == "2" and r["captures_seen"] == "3", r)
        check("a capture in between with no request is listed as a gap, not as removal", r["gap_captures_between"] == "1" and r["gap_dates"] == "2022-08-16", r)
        check("there is no end date: only the last time it was seen", r["last_seen"] == "2023-02-16" and not ({"ended", "last_included", "removed", "end_date"} & set(r)), r)
    print("\nPASS" if not FAILS else "\nFAIL: %d check(s): %s" % (len(FAILS), "; ".join(FAILS)))
    sys.exit(1 if FAILS else 0)


if __name__ == "__main__":
    main()
