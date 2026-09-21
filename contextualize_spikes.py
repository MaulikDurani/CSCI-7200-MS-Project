#!/usr/bin/env python3
"""
contextualize_spikes.py -- put the "new-lineage fraction" spikes from
fp_flow_analyzer.py in context, using a locally-run Qwen model (Ollama).

A spike is a snapshot where a large share of the page's scripts had never been
seen before (a site rebuild, a new vendor, a new build toolchain...). For each
spike this script

  1. builds an EVIDENCE PACKET deterministically from your data: which scripts
     are new / ended, which technology markers appeared or disappeared (Next.js,
     webpack, AEM clientlibs, jQuery, tag managers, monitoring agents...), vendor
     evidence changes, change events at that boundary, and fetch-cap warnings;
  2. asks the model three questions, kept apart on purpose:
       Q1  EVIDENCE ONLY. What kind of change does this look like? The model may not
           use outside knowledge and must cite the evidence. It may answer
           "measurement_artifact" or "unclear".
       Q2  COMPANY DEVELOPMENTS (recall, UNVERIFIED). What products, redesigns, platform
           or vendor migrations, acquisitions or compliance programmes does the model
           remember for the company in that window?
       Q3  NON-COMPANY EXPLANATIONS (recall, UNVERIFIED). Browser, regulatory or industry
           developments in that window that could produce a similar change on many sites.
  3. writes a verification worksheet. A local model has no internet access and can
     recall wrongly; Q2/Q3 answers are hypotheses to check against primary sources,
     never findings. You record what you verified in the worksheet.
  4. optionally (--known-events) scores your VERIFIED events against the spikes:
     the rate of known events in spike intervals vs non-spike intervals.

The model's training cutoff is not exposed by Ollama. Set --knowledge-cutoff to the
real value for your model; Q2/Q3 are skipped for windows after it (Q1 still runs).

USAGE
    pip install requests
    ollama pull qwen2.5:14b
    python contextualize_spikes.py wayback_output/chase.com/analysis --out context
    python contextualize_spikes.py wayback_output/*/analysis --known-events verified_events.csv
    python contextualize_spikes.py wayback_output/chase.com/analysis --dry-run   # write prompts only

The raw scripts are read from the parent of each analysis directory (the layout in
README.md); override with --site-dirs.

OUTPUT (--out)
    context_report.md            spikes, evidence, model answers (labelled), alignment
    context.json                 everything, including every raw model response
    verification_worksheet.csv   hypotheses to verify + blank rows; feed back via --known-events
    prompts/<site>_<snapshot>_q*.txt   the exact prompts sent
"""
import argparse
import csv
import hashlib
import json
import math
import re
import sys
import time
from collections import Counter, defaultdict
from datetime import datetime, timedelta
from pathlib import Path

DEFAULT_MODEL = "qwen2.5:14b"
DEFAULT_HOST = "http://localhost:11434"
MAX_EVIDENCE_CHARS = 9000

CHANGE_TYPES = {
    "front_end_replatform": "the front end was rebuilt on a different framework or stack (many scripts replaced, framework markers change)",
    "build_toolchain_change": "same product, different bundler or build output (chunk naming, code splitting) without a framework change",
    "vendor_service_added": "a third-party service (analytics, personalization, fraud, monitoring, ads) starts to appear",
    "vendor_service_removed": "a third-party service stops appearing",
    "library_upgrade": "existing libraries replaced by newer versions",
    "tag_or_analytics_change": "the tag manager or analytics/measurement set-up changed",
    "hosting_or_cdn_change": "scripts moved to a different host, CDN or path scheme",
    "measurement_artifact": "the spike is probably produced by the fetch cap, missing captures or renamed files, not by a real change",
    "unclear": "the evidence does not support a conclusion",
}
HOW_SURE = ("recalled_confident", "recalled_unsure", "guess")

# Technology markers: name -> regex searched in the raw bytes of every saved file of a snapshot.
TECH_MARKERS = {
    "next.js": rb"_next/static|__NEXT_DATA__",
    "webpack runtime": rb"webpackJsonp|webpackChunk|__webpack_require__",
    "react (runtime marker)": rb"__REACT_DEVTOOLS_GLOBAL_HOOK__|data-reactroot|react-dom",
    "angular": rb"ng-version|ng-app=|angular\.module",
    "vue": rb"Vue\.version|__vue__|data-v-[0-9a-f]{6,}",
    "jquery": rb"jQuery v?\d|jquery-\d",
    "requirejs": rb"RequireJS \d|requirejs\.config|define\.amd",
    "AEM clientlibs (/etc/designs, clientlibs)": rb"/etc/designs/|/etc\.clientlibs/|clientlibs/",
    "wordpress": rb"wp-content|wp-includes",
    "service worker registration": rb"serviceWorker\.register|sw-register",
    "graphql / apollo": rb"__APOLLO_STATE__|persistedquer|graphql",
    "google tag manager": rb"googletagmanager\.com/gtm\.js|GTM-[A-Z0-9]{4,}",
    "google analytics / gtag": rb"gtag\(|google-analytics\.com/analytics\.js|UA-\d{4,}-\d+",
    "adobe launch / dtm": rb"assets\.adobedtm\.com|_satellite",
    "adobe target": rb"omtrdc\.net|adobe\.target",
    "optimizely": rb"optimizely",
    "tealium": rb"tiqcdn\.com|utag\.js",
    "dynatrace agent": rb"ruxitagent|dtrum",
    "datadog rum": rb"datadoghq|DD_RUM",
    "sentry": rb"sentry-cdn|Sentry\.init|@sentry",
    "launchdarkly": rb"launchdarkly",
    "segment": rb"cdn\.segment\.(?:com|io)",
}
GENERATOR_RE = re.compile(rb"<meta[^>]+name=[\"']generator[\"'][^>]*content=[\"']([^\"']{1,80})", re.I)
BANNER_RE = re.compile(rb"\s*(/\*.*?\*/|//[^\n]*)", re.S)


# --------------------------------------------------------------------------
# small helpers
# --------------------------------------------------------------------------
def dt(ts):
    return datetime.strptime(str(ts)[:8], "%Y%m%d")


def ym(ts):
    return dt(ts).strftime("%Y-%m")


def parse_any_date(s):
    s = (s or "").strip()
    for fmt, adj in (("%Y-%m-%d", 0), ("%Y-%m", 14), ("%Y", 182)):
        try:
            return datetime.strptime(s, fmt) + timedelta(days=adj)
        except ValueError:
            continue
    return None


def short(s, n=140):
    s = str(s)
    return s if len(s) <= n else s[: n - 1] + "\u2026"


def company_guess(site):
    base = site.split(".")[0]
    return base[:1].upper() + base[1:]


# --------------------------------------------------------------------------
# loading
# --------------------------------------------------------------------------
def load_analysis(adir):
    adir = Path(adir)
    R = json.loads((adir / "analysis.json").read_text(encoding="utf-8"))
    events = []
    ep = adir / "events.csv"
    if ep.exists():
        events = list(csv.DictReader(open(ep, newline="", encoding="utf-8")))
    return R, events


def load_captures(site_dir):
    p = Path(site_dir) / "captures.jsonl"
    caps = {}
    if p.exists():
        for line in p.read_text(encoding="utf-8", errors="replace").splitlines():
            if line.strip():
                c = json.loads(line)
                caps[c["timestamp"]] = c["capture_id"]
    return caps


def snapshot_files(site_dir, cid):
    out = []
    for kind in ("external", "inline", "html"):
        d = Path(site_dir) / kind
        if d.exists():
            for f in sorted(d.iterdir()):
                if f.name.startswith(cid) and not f.name.startswith("._"):
                    out.append((kind, f))
    return out


# --------------------------------------------------------------------------
# spikes
# --------------------------------------------------------------------------
def find_spikes(R, threshold, min_scripts):
    cov = R["coverage"]
    spikes = []
    for i in range(1, len(cov)):
        c, p = cov[i], cov[i - 1]
        f = c.get("new_lineage_fraction")
        if f is None or f < threshold or c["fetched"] < min_scripts:
            continue
        capped = (c.get("unfetched_cap", 0) or 0) > 0 or (p.get("unfetched_cap", 0) or 0) > 0
        spikes.append({"snapshot": c["snapshot"], "prev": p["snapshot"], "fraction": f,
                       "fetched_now": c["fetched"], "listed_now": c["listed"], "fetched_prev": p["fetched"],
                       "listed_prev": p["listed"], "inline_now": c.get("inline"), "inline_prev": p.get("inline"),
                       "cap_affected": capped,
                       "reliability": "low" if capped else "normal"})
    return spikes


def interval_table(R, threshold, min_scripts):
    cov = R["coverage"]
    spike_ts = {s["snapshot"] for s in find_spikes(R, threshold, min_scripts)}
    rows = []
    for i in range(1, len(cov)):
        a, b = dt(cov[i - 1]["snapshot"]), dt(cov[i]["snapshot"])
        rows.append({"start": a, "end": b, "days": (b - a).days, "snapshot": cov[i]["snapshot"],
                     "fraction": cov[i].get("new_lineage_fraction"), "spike": cov[i]["snapshot"] in spike_ts})
    return rows


# --------------------------------------------------------------------------
# evidence
# --------------------------------------------------------------------------
def scan_markers(site_dir, cid):
    counts, generators = Counter(), set()
    for kind, f in snapshot_files(site_dir, cid):
        try:
            if f.stat().st_size > 8_000_000:
                continue
            data = f.read_bytes()
        except OSError:
            continue
        for name, pat in TECH_MARKERS.items():
            if re.search(pat, data):
                counts[name] += 1
        if kind == "html":
            for m in GENERATOR_RE.finditer(data):
                generators.add(m.group(1).decode("utf-8", "replace"))
    return counts, sorted(generators)


def banner_of(path):
    try:
        head = Path(path).read_bytes()[:600]
    except OSError:
        return ""
    m = BANNER_RE.match(head)
    if not m:
        return ""
    return short(re.sub(r"\s+", " ", m.group(1).decode("utf-8", "replace")), 170)


def build_evidence(site, R, events, spike, site_dir, caps):
    T, P = spike["snapshot"], spike["prev"]
    ev = {"site": site, "interval": {"previous_snapshot": ym(P), "this_snapshot": ym(T),
                                     "days_between": (dt(T) - dt(P)).days},
          "new_lineage_fraction": spike["fraction"],
          "coverage": {"scripts_listed_prev": spike["listed_prev"], "scripts_fetched_prev": spike["fetched_prev"],
                       "scripts_listed_now": spike["listed_now"], "scripts_fetched_now": spike["fetched_now"],
                       "inline_scripts_prev": spike["inline_prev"], "inline_scripts_now": spike["inline_now"]}}
    if spike["cap_affected"]:
        ev["coverage"]["warning"] = ("The crawler fetched only the first ~10 scripts in page order at these snapshots. "
                                     "A reordered or grown page can make old scripts look new, so this fraction may "
                                     "reflect page order, not a real change.")
    # sha prefix -> file, for the scripts of snapshot T (banners)
    sha_to_file = {}
    cidT = caps.get(T)
    if site_dir and cidT:
        for kind, f in snapshot_files(site_dir, cidT):
            if kind == "external":
                try:
                    sha_to_file[hashlib.sha256(f.read_bytes()).hexdigest()[:12]] = f
                except OSError:
                    pass
    new, ended = [], []
    for L in R["lineages"]:
        if L["kind"] != "external":
            continue
        vs = L["versions"]
        first, last = min(v["first"] for v in vs), max(v["last"] for v in vs)
        v0 = sorted(vs, key=lambda v: int(v["version"]))[0]
        if first == T:
            item = {"script": short(L["key"]), "kb": round(int(v0["bytes"]) / 1000),
                    "signal_categories": [c for c in (v0["categories_scoped"] if isinstance(v0["categories_scoped"], list)
                                                       else str(v0["categories_scoped"]).split(";")) if c]}
            vend = v0["vendors"]
            if vend:
                item["vendor_evidence"] = vend if isinstance(vend, dict) else dict(kv.split("=", 1) for kv in str(vend).split(";") if "=" in kv)
            f = sha_to_file.get(str(v0["sha256"])[:12])
            if f:
                b = banner_of(f)
                if b:
                    item["header_comment"] = b
            new.append((int(v0["bytes"]), item))
        if last == P:
            ended.append((int(vs[-1]["bytes"]), {"script": short(L["key"]), "kb": round(int(vs[-1]["bytes"]) / 1000)}))
    new.sort(key=lambda t: -t[0])
    ended.sort(key=lambda t: -t[0])
    ev["new_scripts"] = {"count": len(new), "largest": [i for _b, i in new]}
    ev["scripts_no_longer_present"] = {"count": len(ended), "largest": [i for _b, i in ended]}
    # vendor evidence change
    vchg = {}
    for v, per in R.get("vendor_matrix", {}).items():
        a, b = per.get(P), per.get(T)
        if a != b:
            vchg[v] = {"previous": a, "now": b}
    if vchg:
        ev["vendor_evidence_changes"] = vchg
    # change events at this boundary
    boundary = [e for e in events if e["to_snapshot"] == T]
    if boundary:
        cnt = Counter(e["event"] for e in boundary)
        ev["change_events_at_boundary"] = {"counts": dict(cnt),
                                           "examples": [short("%s: %s (%s)" % (e["event"], e["detail"], e["key"]), 150)
                                                        for e in boundary[:10]]}
    # technology markers
    if site_dir and caps.get(P) and cidT:
        cp, gp = scan_markers(site_dir, caps[P])
        cn, gn = scan_markers(site_dir, cidT)
        tm = {"appeared": sorted(set(cn) - set(cp)), "disappeared": sorted(set(cp) - set(cn)),
              "present_in_both": sorted(set(cp) & set(cn)),
              "files_with_marker_prev": dict(cp), "files_with_marker_now": dict(cn)}
        ev["technology_markers"] = tm
        if gp or gn:
            ev["html_generator_meta"] = {"previous": gp, "now": gn}
    else:
        ev["technology_markers"] = "unavailable (raw files not found)"
    return ev


def fit_evidence(ev, max_chars=MAX_EVIDENCE_CHARS):
    ev = json.loads(json.dumps(ev))
    for limit in (15, 10, 6, 3):
        s = json.dumps(ev, indent=1)
        if len(s) <= max_chars:
            return ev
        for k in ("new_scripts", "scripts_no_longer_present"):
            ev[k]["largest"] = ev[k]["largest"][:limit]
        if isinstance(ev.get("technology_markers"), dict):
            ev["technology_markers"].pop("files_with_marker_prev", None)
            ev["technology_markers"].pop("files_with_marker_now", None)
    return ev


# --------------------------------------------------------------------------
# prompts
# --------------------------------------------------------------------------
def prompt_q1(ev):
    types = "\n".join("  - %s: %s" % (k, v) for k, v in CHANGE_TYPES.items())
    return """[Q1] You are analysing archived website JavaScript to explain why the set of scripts on a page changed between two snapshots.

RULES
- Use ONLY the EVIDENCE below. Do not use outside knowledge about the company or its history.
- Quote or cite specific evidence items for every claim.
- If the evidence does not support a conclusion, answer "unclear". If the coverage warning applies, consider "measurement_artifact".

DEFINITIONS
- new_lineage_fraction: share of this snapshot's fetched external scripts that had never appeared in any earlier snapshot.
- technology_markers: strings found inside the saved files (for example "next.js" means Next.js paths or data were found).

EVIDENCE
%s

CHANGE TYPES (pick the single best one)
%s

Return ONLY a JSON object with exactly these keys:
{"change_type": "<one of the change type names above>",
 "supporting_evidence": ["<short quotes or paraphrases of evidence items>"],
 "contradicting_or_missing_evidence": ["<what does not fit, or what you would need to be sure>"],
 "possible_measurement_artifact": {"is_possible": true or false, "why": "<one sentence>"},
 "confidence": "low" or "medium" or "high"}""" % (json.dumps(ev, indent=1), types)


def prompt_q2(site, company, start, end, summary, cutoff_status):
    note = ""
    if cutoff_status == "straddles":
        note = "\nNote: your training data may end partway through this window; say so in knowledge_note."
    return """[Q2] Answer from your own knowledge only. You have no internet access.

Organization: %s, which operates the website %s.
Time window: %s to %s (the change was observed in archived copies of the website, so it happened at some point in this window).
Technical observation from archived scripts: %s

Question: which publicly announced developments involving this organization do you remember in or near this window that could plausibly explain this technical change? Consider new products or services, website or app redesigns, platform or vendor migrations, acquisitions, security or fraud programmes, and compliance changes.

RULES
- Do not invent. If you do not reliably know, return an empty list and say so in knowledge_note.
- how_sure must be one of: recalled_confident, recalled_unsure, guess.
- Do not give URLs.%s

Return ONLY a JSON object:
{"knowledge_note": "<what you do and do not know about this period>",
 "developments": [{"description": "<what happened>", "approx_date": "<YYYY or YYYY-MM>", "how_sure": "recalled_confident" or "recalled_unsure" or "guess", "why_related": "<how it could explain the technical observation>"}]}""" % (
        company, site, start, end, summary, note)


def prompt_q3(site, start, end, summary, cutoff_status):
    note = ""
    if cutoff_status == "straddles":
        note = "\nNote: your training data may end partway through this window; say so in knowledge_note."
    return """[Q3] Answer from your own knowledge only. You have no internet access.

A change was observed in archived copies of the website %s at some point between %s and %s. Technical observation: %s

Question: ignoring the specific company, which browser, regulatory, or industry-wide developments in or near this window could produce a similar change on many unrelated websites? Consider browser releases that removed or restricted features, privacy or consent regulation, changes in third-party vendor products or their distribution, and shifts in front-end tooling.

RULES
- Do not invent. If you do not reliably know, return an empty list and say so in knowledge_note.
- how_sure must be one of: recalled_confident, recalled_unsure, guess.
- Do not give URLs.%s

Return ONLY a JSON object:
{"knowledge_note": "<what you do and do not know about this period>",
 "developments": [{"description": "<what happened>", "approx_date": "<YYYY or YYYY-MM>", "how_sure": "recalled_confident" or "recalled_unsure" or "guess", "why_related": "<how it could explain the technical observation>"}],
 "test_to_separate_company_vs_industry": "<one sentence: what data would show whether this is company-specific or industry-wide>"}""" % (
        site, start, end, summary, note)


def deterministic_summary(ev):
    """Facts only. Deliberately excludes Q1's answer so Q2/Q3 stay independent of it."""
    parts = ["%d of the fetched external scripts were new (fraction %.2f) and %d earlier scripts no longer appeared." % (
        ev["new_scripts"]["count"], ev["new_lineage_fraction"], ev["scripts_no_longer_present"]["count"])]
    tm = ev.get("technology_markers")
    if isinstance(tm, dict):
        if tm["appeared"]:
            parts.append("Technology markers appeared: %s." % ", ".join(tm["appeared"]))
        if tm["disappeared"]:
            parts.append("Technology markers disappeared: %s." % ", ".join(tm["disappeared"]))
    if ev.get("vendor_evidence_changes"):
        parts.append("Vendor evidence changed for: %s." % ", ".join(ev["vendor_evidence_changes"]))
    if "warning" in ev["coverage"]:
        parts.append("Caution: fetch cap may distort this fraction.")
    return " ".join(parts)


def verification_queries(company, site, start, end):
    y0, y1 = start[:4], end[:4]
    years = y0 if y0 == y1 else "%s %s" % (y0, y1)
    return ['"%s" press release %s' % (company, years),
            '"%s" new website OR redesign OR relaunch %s' % (site, years),
            '"%s" engineering blog platform migration %s' % (company, years),
            '"%s" launches OR announces new %s' % (company, years),
            '"%s" acquisition OR partnership %s' % (company, years)]


# --------------------------------------------------------------------------
# model access
# --------------------------------------------------------------------------
class OllamaLLM:
    def __init__(self, model, host, num_ctx=8192, timeout=600):
        try:
            import requests
        except ImportError:
            sys.exit("This step needs the 'requests' package: pip install requests")
        self.requests = requests
        self.model, self.host, self.num_ctx, self.timeout = model, host.rstrip("/"), num_ctx, timeout

    def generate_json(self, prompt, temperature=0.0, seed=42):
        last_raw = ""
        for attempt in (1, 2):
            p = prompt if attempt == 1 else prompt + "\n\nYour previous reply was not valid JSON. Reply with ONLY the JSON object."
            try:
                resp = self.requests.post(
                    "%s/api/generate" % self.host,
                    json={"model": self.model, "prompt": p, "format": "json", "stream": False,
                          "options": {"temperature": temperature, "seed": seed, "num_ctx": self.num_ctx}},
                    timeout=self.timeout)
                resp.raise_for_status()
            except self.requests.exceptions.ConnectionError as e:
                raise RuntimeError("Could not reach Ollama at %s. Is it running? (ollama serve, then ollama pull %s)"
                                   % (self.host, self.model)) from e
            except self.requests.exceptions.Timeout as e:
                raise RuntimeError("Ollama call timed out after %ss (model %s)." % (self.timeout, self.model)) from e
            last_raw = resp.json().get("response", "")
            try:
                obj = json.loads(last_raw)
                if isinstance(obj, dict):
                    return obj
            except json.JSONDecodeError:
                pass
        raise RuntimeError("Model %s did not return a valid JSON object. Raw output: %r" % (self.model, last_raw[:300]))


def clean_q1(obj):
    warnings = []
    ct = obj.get("change_type")
    if ct not in CHANGE_TYPES:
        warnings.append("invalid change_type %r replaced by 'unclear'" % (ct,))
        ct = "unclear"
    conf = obj.get("confidence")
    if conf not in ("low", "medium", "high"):
        conf = "low"
    pma = obj.get("possible_measurement_artifact")
    if not isinstance(pma, dict):
        pma = {"is_possible": False, "why": ""}
    return {"change_type": ct, "confidence": conf,
            "supporting_evidence": [str(x) for x in obj.get("supporting_evidence", []) if x][:8],
            "contradicting_or_missing_evidence": [str(x) for x in obj.get("contradicting_or_missing_evidence", []) if x][:8],
            "possible_measurement_artifact": {"is_possible": bool(pma.get("is_possible")), "why": str(pma.get("why", ""))},
            "warnings": warnings}


def clean_dev_answer(obj):
    devs = []
    for d in obj.get("developments", []) or []:
        if not isinstance(d, dict) or not str(d.get("description", "")).strip():
            continue
        hs = d.get("how_sure")
        devs.append({"description": str(d["description"]).strip(), "approx_date": str(d.get("approx_date", "")).strip(),
                     "how_sure": hs if hs in HOW_SURE else "guess", "why_related": str(d.get("why_related", "")).strip()})
    out = {"knowledge_note": str(obj.get("knowledge_note", "")), "developments": devs}
    if "test_to_separate_company_vs_industry" in obj:
        out["test_to_separate_company_vs_industry"] = str(obj["test_to_separate_company_vs_industry"])
    return out


def run_q1(llm, prompt, repeats):
    runs = []
    for i in range(repeats):
        temp, seed = (0.0, 42) if repeats == 1 else (0.6, i + 1)
        runs.append(clean_q1(llm.generate_json(prompt, temperature=temp, seed=seed)))
    votes = Counter(r["change_type"] for r in runs)
    top, n = votes.most_common(1)[0]
    rep = next(r for r in runs if r["change_type"] == top)
    return {**rep, "repeats": repeats, "agreement": round(n / repeats, 2), "votes": dict(votes)}


def cutoff_status(start_ts, end_ts, cutoff):
    c = parse_any_date(cutoff)
    c_end = (c.replace(day=1) + timedelta(days=32)).replace(day=1) - timedelta(days=1) if c else None
    if c_end is None:
        return "before"
    if dt(start_ts) > c_end:
        return "after"
    if dt(end_ts) > c_end:
        return "straddles"
    return "before"


# --------------------------------------------------------------------------
# alignment with verified events
# --------------------------------------------------------------------------
def load_known_events(path):
    out = defaultdict(list)
    for r in csv.DictReader(open(path, newline="", encoding="utf-8")):
        if "verified" in r and (r["verified"] or "").strip().lower() not in ("y", "yes", "true", "1"):
            continue
        d = parse_any_date(r.get("date") or r.get("verified_date") or "")
        site = (r.get("site") or "").strip()
        if d and site:
            out[site].append({"date": d, "description": (r.get("description") or "").strip(),
                              "source_url": (r.get("source_url") or "").strip()})
    return out


def poisson_upper(k, mu):
    """P(X >= k) for X ~ Poisson(mu)."""
    if k <= 0:
        return 1.0
    s = sum(math.exp(-mu) * mu ** i / math.factorial(i) for i in range(k))
    return max(0.0, 1.0 - s)


def align(sites_data, known, threshold, min_scripts):
    res = {}
    for site, (R, _ev) in sites_data.items():
        evs = known.get(site, [])
        rows = interval_table(R, threshold, min_scripts)
        for r in rows:
            r["events"] = [e for e in evs if r["start"] < e["date"] <= r["end"]]
        def agg(sel):
            days = sum(r["days"] for r in sel)
            n = sum(len(r["events"]) for r in sel)
            return {"intervals": len(sel), "days": days, "events": n,
                    "intervals_with_event": sum(1 for r in sel if r["events"]),
                    "events_per_year": round(n / days * 365, 2) if days else None}
        sp, non = [r for r in rows if r["spike"]], [r for r in rows if not r["spike"]]
        a, b = agg(sp), agg(non)
        p = None
        if a["days"] and b["days"] and b["events"] is not None:
            mu = (a["events"] + b["events"]) * a["days"] / (a["days"] + b["days"]) if (a["events"] + b["events"]) else 0
            p = round(poisson_upper(a["events"], mu), 3) if mu else None
        res[site] = {"known_events": len(evs), "spike": a, "non_spike": b, "p_events_in_spikes_at_least_as_many": p,
                     "spike_matches": [{"snapshot": r["snapshot"], "events": [(e["date"].strftime("%Y-%m-%d"), e["description"]) for e in r["events"]]}
                                       for r in sp]}
    return res


# --------------------------------------------------------------------------
# main
# --------------------------------------------------------------------------
def main():
    ap = argparse.ArgumentParser(description="Contextualize new-lineage spikes with a local Qwen model")
    ap.add_argument("analysis_dirs", nargs="+")
    ap.add_argument("--site-dirs", nargs="*", default=None, help="raw-file directories (default: parent of each analysis dir)")
    ap.add_argument("--out", default="context")
    ap.add_argument("--model", default=DEFAULT_MODEL)
    ap.add_argument("--host", default=DEFAULT_HOST)
    ap.add_argument("--num-ctx", type=int, default=8192)
    ap.add_argument("--timeout", type=int, default=600)
    ap.add_argument("--threshold", type=float, default=0.5, help="new-lineage fraction that counts as a spike")
    ap.add_argument("--min-scripts", type=int, default=3, help="minimum fetched external scripts for a spike")
    ap.add_argument("--knowledge-cutoff", default="2023-12",
                    help="YYYY-MM end of the model's training data. Ollama does not expose it: set the real value")
    ap.add_argument("--ask-beyond-cutoff", action="store_true", help="ask Q2/Q3 even for windows after the cutoff")
    ap.add_argument("--questions", default="1,2,3", help="comma-separated subset of 1,2,3")
    ap.add_argument("--repeats", type=int, default=1, help="repeat Q1 this many times (temperature 0.6) to measure agreement")
    ap.add_argument("--company-names", nargs="*", default=[], help="domain=Name pairs, e.g. chase.com=\"JPMorgan Chase\"")
    ap.add_argument("--known-events", default=None, help="CSV of VERIFIED events (site,date,description) or the filled worksheet")
    ap.add_argument("--dry-run", action="store_true", help="build evidence and write prompts; do not call the model")
    a = ap.parse_args()

    qs = {int(x) for x in a.questions.split(",") if x.strip()}
    names = dict(kv.split("=", 1) for kv in a.company_names if "=" in kv)
    out = Path(a.out)
    (out / "prompts").mkdir(parents=True, exist_ok=True)
    llm = None if a.dry_run else OllamaLLM(a.model, a.host, a.num_ctx, a.timeout)

    sites_data, results, worksheet = {}, [], []
    for i, ad in enumerate(a.analysis_dirs):
        adir = Path(ad)
        if not (adir / "analysis.json").exists():
            sys.exit("no analysis.json in %s" % adir)
        site_dir = Path(a.site_dirs[i]) if a.site_dirs and i < len(a.site_dirs) else adir.parent
        R, events = load_analysis(adir)
        site = R["site"]
        company = names.get(site, company_guess(site))
        caps = load_captures(site_dir)
        sites_data[site] = (R, events)
        spikes = find_spikes(R, a.threshold, a.min_scripts)
        print("[%s] %d spike(s) at threshold %.2f" % (site, len(spikes), a.threshold), file=sys.stderr)
        for sp in spikes:
            T, P = sp["snapshot"], sp["prev"]
            ev = fit_evidence(build_evidence(site, R, events, sp, site_dir if caps else None, caps))
            rec = {"site": site, "company": company, "snapshot": T, "previous_snapshot": P, "fraction": sp["fraction"],
                   "reliability": sp["reliability"], "evidence": ev, "model": None if a.dry_run else a.model}
            tag = "%s_%s" % (site, T[:8])
            p1 = prompt_q1(ev)
            (out / "prompts" / (tag + "_q1.txt")).write_text(p1, encoding="utf-8")
            if 1 in qs and llm:
                print("  %s Q1 ..." % ym(T), file=sys.stderr)
                rec["q1"] = run_q1(llm, p1, a.repeats)
            summary = deterministic_summary(ev)
            start, end = ym(P), ym(T)
            cst = cutoff_status(P, T, a.knowledge_cutoff)
            rec["knowledge_cutoff_status"] = cst
            rec["verification_queries"] = verification_queries(company, site, start, end)
            for qn, builder in ((2, lambda: prompt_q2(site, company, start, end, summary, cst)),
                                (3, lambda: prompt_q3(site, start, end, summary, cst))):
                if qn not in qs:
                    continue
                pq = builder()
                (out / "prompts" / ("%s_q%d.txt" % (tag, qn))).write_text(pq, encoding="utf-8")
                if cst == "after" and not a.ask_beyond_cutoff:
                    rec["q%d" % qn] = {"skipped": "window is after the model's knowledge cutoff (%s)" % a.knowledge_cutoff}
                elif llm:
                    print("  %s Q%d ..." % (ym(T), qn), file=sys.stderr)
                    rec["q%d" % qn] = clean_dev_answer(llm.generate_json(pq))
            for qn, who in ((2, "company"), (3, "industry")):
                q = rec.get("q%d" % qn) or {}
                for d in q.get("developments", []):
                    worksheet.append({"site": site, "spike_snapshot": ym(T), "interval_start": start, "interval_end": end,
                                      "source": "llm_%s" % who, "description": d["description"], "approx_date": d["approx_date"],
                                      "how_sure": d["how_sure"], "verified": "", "verified_date": "", "event_type": "", "source_type": "",
                                      "source_url": "", "archive_url": "", "retrieved_on": "", "verified_by": "", "notes": ""})
            for _ in range(2):
                worksheet.append({"site": site, "spike_snapshot": ym(T), "interval_start": start, "interval_end": end,
                                  "source": "manual", "description": "", "approx_date": "", "how_sure": "", "verified": "",
                                  "verified_date": "", "event_type": "", "source_type": "", "source_url": "",
                                  "archive_url": "", "retrieved_on": "", "verified_by": "", "notes": ""})
            results.append(rec)

    known = load_known_events(a.known_events) if a.known_events else None
    alignment = align(sites_data, known, a.threshold, a.min_scripts) if known else None

    (out / "context.json").write_text(json.dumps({"model": None if a.dry_run else a.model, "threshold": a.threshold,
                                                  "knowledge_cutoff": a.knowledge_cutoff, "spikes": results,
                                                  "alignment": alignment}, indent=1, default=str), encoding="utf-8")
    cols = ["site", "spike_snapshot", "interval_start", "interval_end", "source", "description", "approx_date",
            "how_sure", "verified", "verified_date", "event_type", "source_type", "source_url", "archive_url",
            "retrieved_on", "verified_by", "notes"]
    with open(out / "verification_worksheet.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=cols)
        w.writeheader()
        w.writerows(worksheet)
    write_report(out / "context_report.md", a, results, alignment, sites_data)
    print("wrote %s (context_report.md, context.json, verification_worksheet.csv, prompts/)" % out)


def write_report(path, a, results, alignment, sites_data):
    L = ["# Context for new-lineage spikes\n"]
    L.append("Model: %s. Spike threshold: new-lineage fraction >= %.2f. Knowledge cutoff assumed: %s.\n" % (
        "none (dry run)" if a.dry_run else "%s (temperature 0, seed 42; Q1 repeats=%d)" % (a.model, a.repeats),
        a.threshold, a.knowledge_cutoff))
    L.append("**How to read this.** Deterministic evidence comes from your saved scripts. Q1 is the model interpreting that "
             "evidence only. Q2 and Q3 are the model's own recollection with no internet access; treat them as hypotheses to "
             "verify (see verification_worksheet.csv), not findings. Spikes marked `low` reliability were measured while the "
             "fetch cap was active.\n")
    L.append("## Spikes\n")
    L.append("| site | snapshot | previous | fraction | reliability | new scripts | gone | markers appeared | markers disappeared | Q1 classification |")
    L.append("|---|---|---|---|---|---|---|---|---|---|")
    for r in results:
        ev = r["evidence"]
        tm = ev.get("technology_markers")
        q1 = r.get("q1")
        L.append("| %s | %s | %s | %.2f | %s | %d | %d | %s | %s | %s |" % (
            r["site"], ym(r["snapshot"]), ym(r["previous_snapshot"]), r["fraction"], r["reliability"],
            ev["new_scripts"]["count"], ev["scripts_no_longer_present"]["count"],
            ", ".join(tm["appeared"]) if isinstance(tm, dict) and tm["appeared"] else "-",
            ", ".join(tm["disappeared"]) if isinstance(tm, dict) and tm["disappeared"] else "-",
            ("%s (%s)" % (q1["change_type"], q1["confidence"])) if q1 else "-"))
    if not results:
        L.append("| (no spikes at this threshold) | | | | | | | | | |")
    for r in results:
        ev = r["evidence"]
        L.append("\n## %s: %s (interval %s to %s)\n" % (r["site"], ym(r["snapshot"]), ym(r["previous_snapshot"]), ym(r["snapshot"])))
        L.append("Reliability: **%s**. %s\n" % (r["reliability"], ev["coverage"].get("warning", "")))
        L.append("### Deterministic evidence\n")
        L.append("- new scripts: %d; scripts no longer present: %d" % (ev["new_scripts"]["count"], ev["scripts_no_longer_present"]["count"]))
        for it in ev["new_scripts"]["largest"][:8]:
            L.append("  - new: `%s` (%d KB)%s%s" % (it["script"], it["kb"],
                     (" categories: " + ",".join(it["signal_categories"])) if it["signal_categories"] else "",
                     (" header: " + it["header_comment"]) if it.get("header_comment") else ""))
        for it in ev["scripts_no_longer_present"]["largest"][:5]:
            L.append("  - gone: `%s` (%d KB)" % (it["script"], it["kb"]))
        tm = ev.get("technology_markers")
        if isinstance(tm, dict):
            L.append("- technology markers appeared: %s; disappeared: %s" % (", ".join(tm["appeared"]) or "none", ", ".join(tm["disappeared"]) or "none"))
        if ev.get("vendor_evidence_changes"):
            L.append("- vendor evidence changes: %s" % "; ".join("%s %s->%s" % (v, c["previous"], c["now"]) for v, c in ev["vendor_evidence_changes"].items()))
        if ev.get("change_events_at_boundary"):
            L.append("- change events at this boundary: %s" % ", ".join("%s x%d" % kv for kv in ev["change_events_at_boundary"]["counts"].items()))
        q1 = r.get("q1")
        if q1:
            L.append("\n### Q1: evidence-only interpretation (model: %s)\n" % a.model)
            L.append("**%s**, confidence %s (agreement %s over %d run(s))" % (q1["change_type"], q1["confidence"], q1["agreement"], q1["repeats"]))
            for k, lab in (("supporting_evidence", "Supporting"), ("contradicting_or_missing_evidence", "Contradicting / missing")):
                for x in q1[k]:
                    L.append("- %s: %s" % (lab, x))
            if q1["possible_measurement_artifact"]["is_possible"]:
                L.append("- possible measurement artifact: %s" % q1["possible_measurement_artifact"]["why"])
            for w in q1["warnings"]:
                L.append("- warning: %s" % w)
        for qn, title in ((2, "Q2: company developments the model recalls (UNVERIFIED)"), (3, "Q3: non-company explanations the model recalls (UNVERIFIED)")):
            q = r.get("q%d" % qn)
            if q is None:
                continue
            L.append("\n### %s\n" % title)
            if "skipped" in q:
                L.append("_Skipped: %s._" % q["skipped"])
                continue
            if r["knowledge_cutoff_status"] == "straddles":
                L.append("_The window straddles the assumed knowledge cutoff._")
            L.append("Model's note on its knowledge: %s" % (q["knowledge_note"] or "(none)"))
            if not q["developments"]:
                L.append("- (nothing recalled)")
            for d in q["developments"]:
                L.append("- [%s] %s (%s). Why related: %s" % (d["how_sure"], d["description"], d["approx_date"] or "date?", d["why_related"]))
            if q.get("test_to_separate_company_vs_industry"):
                L.append("- To separate company-specific from industry-wide: %s" % q["test_to_separate_company_vs_industry"])
        L.append("\n### How to verify\n")
        for qq in r["verification_queries"]:
            L.append("- search: `%s`" % qq)
        L.append("- primary sources: the company's newsroom and engineering blog, Wayback captures of those pages, app-store release notes, and (for public companies) filings.")
    cospikes = defaultdict(list)
    for r in results:
        cospikes[ym(r["snapshot"])].append(r["site"])
    multi = {k: v for k, v in cospikes.items() if len(set(v)) > 1}
    if len({r["site"] for r in results}) > 1:
        L.append("\n## Spikes shared across sites\n")
        if multi:
            for k, v in sorted(multi.items()):
                L.append("- %s: %s. Simultaneous spikes across unrelated sites point away from a single company's decision." % (k, ", ".join(sorted(set(v)))))
        else:
            L.append("No snapshot month has spikes in more than one site.")
    if alignment:
        L.append("\n## Alignment with verified events\n")
        L.append("Events per year of interval time, in spike intervals versus all other intervals. Only events you verified are used. "
                 "This is only meaningful if the events were gathered for the whole period, not just near spikes; and with a handful "
                 "of spikes the p-value has very little power.\n")
        L.append("| site | known events | spike intervals (n, days, events, per year) | other intervals (n, days, events, per year) | P(>= as many events in spikes by chance) |")
        L.append("|---|---|---|---|---|")
        for site, r in alignment.items():
            s, n = r["spike"], r["non_spike"]
            L.append("| %s | %d | %d, %d, %d, %s | %d, %d, %d, %s | %s |" % (site, r["known_events"], s["intervals"], s["days"], s["events"], s["events_per_year"],
                                                                          n["intervals"], n["days"], n["events"], n["events_per_year"],
                                                                          r["p_events_in_spikes_at_least_as_many"]))
        for site, r in alignment.items():
            for m in r["spike_matches"]:
                L.append("- %s spike %s: %s" % (site, ym(m["snapshot"]), "; ".join("%s %s" % e for e in m["events"]) or "no verified event in the interval"))
    Path(path).write_text("\n".join(L) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()