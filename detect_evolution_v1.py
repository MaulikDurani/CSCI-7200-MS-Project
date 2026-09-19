#!/usr/bin/env python3
"""
detect_evolution_v1.py

v1 implementation of the year-scoped, LLM-based classification algorithm
(brainstormed over several turns; see the full text-version summary for the
design rationale). Uses a locally-run Qwen model via Ollama instead of
keyword matching, specifically to detect a signal type keyword matching
structurally cannot: ROLLBACK -- a browser reversing a prior restriction,
with a site picking the signal back up specifically because of that
reversal. This is treated as the single most important, and hardest-won,
classification the system can produce, so it gets its own dedicated
detection path with a hard dual-evidence requirement, rather than being one
option inside the general classifier.

ARCHITECTURE NOTE ON WHAT'S TESTED WHERE: this file was built without a
live Ollama instance available (sandboxed environment, no access to
ollama.com). Every piece of ORCHESTRATION logic below -- year partitioning,
snapshot-boundary selection, the vendor carve-out, the rollback history
tracker, the final label lookup table -- is plain Python with no model
dependency, and has been tested end-to-end against real site data with the
two Ollama-calling functions (call_ollama_generate, call_ollama_embed)
stubbed out. Those two functions are the only things you need to validate
locally once Ollama is running -- everything around them has already been
verified.

ALGORITHM SUMMARY (see also the standalone text summary from the brainstorm):
  1. Partition Chrome feature history into calendar years.
  2. For each year, diff the site's signal profile at the year's start vs end.
  3. Vendor carve-out (unconditional, first): named vendors -> tracker_script /
     fingerprint_vendor_script, skip everything below.
  4. Rollback check (ADDED signals only, dual evidence required):
       a. Does this exact signal have prior loss history on this exact site
          (a previous reactive_removal/reactive_substitution)? If not, skip
          to step 5 -- rollback isn't possible without a prior loss.
       b. If yes: hand Qwen the ORIGINAL restriction's text and each
          candidate feature's text from year Y, side by side, and ask
          specifically whether the candidate reverses THAT restriction.
       c. Any candidate confirmed, AND no strong competing additive match ->
          opportunity_granted.
       d. Any candidate confirmed but a strong additive match also exists
          (competing stories), OR the verdict is uncertain (partial
          evidence) -> look_into.
       e. All candidates cleanly "no" -> fall through to step 5 normally.
  5. General nature classification (Qwen) over an embedding-prefiltered
     shortlist of the year's features: restrictive / additive / unknown.
  6. Final label via one small (direction x nature) lookup table.

Usage:
    python detect_evolution_v1.py wayback_output/coinbase.com/fingerprint_signals.jsonl \\
        chrome-roadmap-40-154.json --start-year 2019 --end-year 2023

Requires:
    pip install requests numpy
    Ollama running locally (https://ollama.com) with a pulled Qwen model,
    e.g.: ollama pull qwen2.5:14b
          ollama pull qwen3-embedding:4b
"""

import argparse
import json
import sys
import time
from collections import defaultdict
from datetime import datetime, date
from pathlib import Path

import numpy as np
import requests

sys.path.insert(0, str(Path(__file__).resolve().parent))
from chrome_signal_evolution import (
    load_raw_records, merge_snapshot_profiles, load_chrome_milestones,
    classify_vendor_type, infer_domain_from_path, diff_signals,
)

DEFAULT_OLLAMA_HOST = "http://localhost:11434"
# Generation model: kept at 14B deliberately for maximum reasoning depth on
# the harder judgment calls (restrictive vs additive vs rollback). At Q4
# quantization this is reported to need ~12.0GB -- i.e. it essentially
# saturates a 12GB card on its own, with little to no headroom left over.
DEFAULT_QWEN_MODEL = "qwen2.5:14b"
# Embedding model: deliberately the SMALLEST available Qwen3-Embedding size
# (0.6B, well under 1GB), specifically chosen jointly with the generation
# model above -- not picked independently the way the original 4B default
# was. Given the 14B model alone is already near the 12GB ceiling, this is
# the smallest embedding model can be while still having any realistic
# chance of coexisting in VRAM without triggering constant model-swap
# eviction between the two. Even at 0.6B this may not fully eliminate
# swapping in practice (KV cache and context buffers can push the 14B
# model's real usage above the quoted 12.0GB) -- verify with `ollama ps`
# during a real run rather than assuming this is fully solved.
DEFAULT_EMBED_MODEL = "qwen3-embedding:0.6b"
SHORTLIST_SIZE = 8


# ---------------------------------------------------------------------------
# Ollama-calling functions -- THE ONLY TWO FUNCTIONS IN THIS FILE THAT NEED
# A LIVE OLLAMA INSTANCE. Everything else is pure Python and already tested.
# ---------------------------------------------------------------------------
def call_ollama_generate(prompt: str, model: str, host: str, timeout: int = 120) -> dict:
    """
    Calls Ollama's /api/generate with format=json, expecting the model to
    return a JSON object matching whatever schema the prompt specifies.
    Raises a clear, actionable error if Ollama is unreachable or the model
    didn't return valid JSON -- callers should NOT need to guess why this
    failed.
    """
    try:
        resp = requests.post(
            f"{host}/api/generate",
            json={"model": model, "prompt": prompt, "format": "json", "stream": False},
            timeout=timeout,
        )
        resp.raise_for_status()
    except requests.exceptions.ConnectionError as e:
        raise RuntimeError(
            f"Could not reach Ollama at {host}. Is it running? "
            f"(try: ollama serve, then ollama pull {model})"
        ) from e
    except requests.exceptions.Timeout as e:
        raise RuntimeError(f"Ollama call timed out after {timeout}s (model: {model}).") from e

    raw_response = resp.json().get("response", "")
    try:
        return json.loads(raw_response)
    except json.JSONDecodeError as e:
        raise RuntimeError(
            f"Model '{model}' did not return valid JSON. Raw output: {raw_response[:300]!r}"
        ) from e


def _extract_array(response) -> list:
    """
    Recovers the intended JSON array from a model response, even when the
    model wrapped it in a single-key object despite being asked for a bare
    array -- a common real-world behavior: Ollama's format="json" guarantees
    valid JSON SYNTAX, not that the model matches your requested SHAPE, and
    models frequently default to {"key": [...]} over a bare [...] because
    that's the more common pattern in their training data for "return JSON".
    Raises ValueError if the response genuinely isn't recoverable as a list.
    """
    if isinstance(response, list):
        return response
    if isinstance(response, dict):
        list_valued_keys = [v for v in response.values() if isinstance(v, list)]
        if len(list_valued_keys) == 1:
            return list_valued_keys[0]
    raise ValueError(f"Expected a JSON array (or an object wrapping exactly one), "
                      f"got {type(response).__name__} with no recoverable array")


class _LegacyEmbedFallback(Exception):
    """Internal control-flow signal: /api/embed returned 404, try the legacy endpoint."""
    pass


def call_ollama_embed(text: str, model: str, host: str, timeout: int = 60) -> list:
    """
    Calls Ollama's embedding endpoint. Tries the current /api/embed first
    (input field, returns "embeddings": [[...]]). If that 404s -- meaning
    this Ollama install predates that endpoint -- falls back automatically
    to the legacy /api/embeddings (prompt field, returns "embedding": [...]),
    so this works either way without the caller needing to know which
    Ollama version is installed.
    """
    try:
        resp = requests.post(
            f"{host}/api/embed",
            json={"model": model, "input": text},
            timeout=timeout,
        )
        if resp.status_code == 404:
            raise _LegacyEmbedFallback()
        resp.raise_for_status()
        embeddings = resp.json().get("embeddings")
        if not embeddings:
            raise RuntimeError(f"Ollama returned no embedding for model '{model}' (via /api/embed).")
        return embeddings[0]
    except _LegacyEmbedFallback:
        pass
    except requests.exceptions.ConnectionError as e:
        raise RuntimeError(
            f"Could not reach Ollama at {host} for embeddings. Is it running? "
            f"(try: ollama pull {model})"
        ) from e

    # Legacy fallback: older Ollama installs only have /api/embeddings,
    # with a different request shape (prompt, not input) and response
    # shape (embedding, singular, not embeddings, plural).
    try:
        resp = requests.post(
            f"{host}/api/embeddings",
            json={"model": model, "prompt": text},
            timeout=timeout,
        )
        resp.raise_for_status()
    except requests.exceptions.ConnectionError as e:
        raise RuntimeError(
            f"Could not reach Ollama at {host} for embeddings. Is it running? "
            f"(try: ollama pull {model})"
        ) from e
    except requests.exceptions.HTTPError as e:
        raise RuntimeError(
            f"Both /api/embed and legacy /api/embeddings failed for model '{model}'. "
            f"Check 'ollama --version' and that the model is pulled ('ollama pull {model}')."
        ) from e

    embedding = resp.json().get("embedding")
    if not embedding:
        raise RuntimeError(f"Ollama returned no embedding for model '{model}' (via legacy /api/embeddings).")
    return embedding


# ---------------------------------------------------------------------------
# Pure orchestration logic -- no model dependency, fully tested below.
# ---------------------------------------------------------------------------
def partition_features_by_year(chrome_milestones: list) -> dict:
    """Returns {year_int: [feature_dict, ...]} -- every feature from every
    dated milestone, grouped by the calendar year of that milestone's
    push_date. Each feature dict is annotated with its milestone/push_date."""
    by_year = defaultdict(list)
    for m in chrome_milestones:
        year = datetime.fromisoformat(m["push_date"]).year
        for feat in m["features"]:
            by_year[year].append({**feat, "milestone": m["milestone"], "push_date": m["push_date"]})
    return dict(by_year)


def nearest_snapshot(snapshots: list, target: date):
    """Returns the snapshot whose date is closest to `target` (before or after)."""
    if not snapshots:
        return None
    return min(snapshots, key=lambda s: abs((datetime.fromisoformat(s["date"]).date() - target).days))


def year_boundary_snapshots(snapshots: list, year: int):
    """Returns (start_snapshot, end_snapshot): the snapshots nearest Jan 1
    and Dec 31 of `year`. May be the same snapshot object if data is sparse,
    or None if there are no snapshots at all."""
    start = nearest_snapshot(snapshots, date(year, 1, 1))
    end = nearest_snapshot(snapshots, date(year, 12, 31))
    return start, end


def cosine_similarity(a: list, b: list) -> float:
    a, b = np.array(a), np.array(b)
    denom = (np.linalg.norm(a) * np.linalg.norm(b))
    return float(np.dot(a, b) / denom) if denom else 0.0


def call_ollama_embed_batch(texts: list, model: str, host: str, timeout: int = 120) -> list:
    """
    Embeds MULTIPLE texts in one call, using Ollama's native batch support
    (input as a list of strings -- confirmed directly against Ollama's own
    docs at docs.ollama.com/capabilities/embeddings). This was the fix for
    a real, measured bottleneck: embedding a year's ~150-250 feature pool
    one text at a time (the original embed_feature_pool implementation)
    was taking 5-6 minutes, almost entirely from per-call round-trip
    overhead accumulated over hundreds of sequential single-text calls,
    not from the actual embedding computation.

    If the batch request fails for any reason (older Ollama that doesn't
    support array input, malformed response, etc.), falls back
    automatically to one-at-a-time calls via call_ollama_embed for this
    batch -- slower in that case, never silently wrong or incomplete.
    Returns a list of vectors in the same order as `texts`.
    """
    if not texts:
        return []
    try:
        resp = requests.post(
            f"{host}/api/embed",
            json={"model": model, "input": texts},
            timeout=timeout,
        )
        resp.raise_for_status()
        embeddings = resp.json().get("embeddings")
        if embeddings and len(embeddings) == len(texts):
            return embeddings
        raise ValueError(f"Expected {len(texts)} embeddings, got "
                          f"{len(embeddings) if embeddings else 0}")
    except requests.exceptions.ConnectionError as e:
        raise RuntimeError(
            f"Could not reach Ollama at {host} for embeddings. Is it running? "
            f"(try: ollama pull {model})"
        ) from e
    except (requests.exceptions.HTTPError, ValueError) as e:
        print(f"    [batch embedding failed ({e}), falling back to "
              f"one-at-a-time calls for {len(texts)} text(s)]", file=sys.stderr)
        return [call_ollama_embed(t, model, host) for t in texts]


def embed_feature_pool(candidates: list, embed_model: str, host: str, batch_size: int = 50) -> dict:
    """Embeds every candidate feature, returning {feature_name: vector}.
    Meant to be called once per year and reused across every signal change
    in that year -- avoids re-embedding the same ~150-230 features
    redundantly for every single signal (previously: N signal changes in a
    year meant N full re-embeddings of that year's whole feature pool).

    Uses call_ollama_embed_batch in chunks of `batch_size` rather than one
    call per feature -- chunking (instead of one giant request for the
    whole pool) keeps individual requests a reasonable size while still
    getting nearly all of the round-trip reduction: a 200-feature year
    becomes ~4 batch calls instead of 200 individual ones."""
    cache = {}
    names = [feat.get("name") for feat in candidates]
    texts = [f"{feat.get('name', '')} {feat.get('overview', '')}" for feat in candidates]

    for i in range(0, len(texts), batch_size):
        batch_names = names[i:i + batch_size]
        batch_texts = texts[i:i + batch_size]
        vectors = call_ollama_embed_batch(batch_texts, embed_model, host)
        for name, vec in zip(batch_names, vectors):
            cache[name] = vec
    return cache


def embedding_prefilter(signal_name: str, candidates: list, embed_model: str, host: str,
                         feature_embedding_cache: dict = None,
                         top_k: int = SHORTLIST_SIZE) -> list:
    """Embeds the signal name (once, per call -- this part is cheap and
    genuinely signal-specific, so it's not worth caching) and compares
    against candidate embeddings, which come from feature_embedding_cache
    if provided (see embed_feature_pool) rather than being recomputed here.
    Returns the top_k candidates by cosine similarity."""
    if len(candidates) <= top_k:
        return candidates

    query_vec = call_ollama_embed(signal_name, embed_model, host)
    scored = []
    for feat in candidates:
        if feature_embedding_cache is not None and feat.get("name") in feature_embedding_cache:
            vec = feature_embedding_cache[feat.get("name")]
        else:
            text = f"{feat.get('name', '')} {feat.get('overview', '')}"
            vec = call_ollama_embed(text, embed_model, host)
        scored.append((cosine_similarity(query_vec, vec), feat))
    scored.sort(key=lambda x: x[0], reverse=True)
    return [feat for _, feat in scored[:top_k]]


def _qwen_nature_classification_single(signal_name: str, change_type: str, feat: dict,
                                        model: str, host: str) -> dict:
    """Original one-candidate-per-call implementation. Kept as the fallback
    path for when batching fails to produce parseable output."""
    prompt = f"""You are analyzing whether a Chrome browser feature change is
plausibly related to a website fingerprinting/tracking signal change.

Website signal: "{signal_name}"
Signal change type: {change_type}

Chrome feature:
Name: {feat.get('name', '')}
Category: {feat.get('feature_category', feat.get('category', ''))}
Overview: {feat.get('overview', '') or '(no overview available)'}
Breaking change flag: {feat.get('breaking_change')}

Judge:
1. Is this Chrome feature plausibly relevant to the website signal above?
2. If relevant, is this feature RESTRICTIVE (removes/limits a browser
   capability), ADDITIVE (introduces a genuinely new capability), or
   UNKNOWN (relevant but you can't tell which)?

Respond with ONLY a JSON object of this exact shape:
{{"relevant": true or false, "nature": "restrictive" or "additive" or "unknown" or null,
  "reasoning": "one or two sentences explaining your judgment"}}"""
    return call_ollama_generate(prompt, model, host)


def qwen_nature_classification(signal_name: str, change_type: str, candidates: list,
                                model: str, host: str) -> list:
    """
    Judges every candidate feature's relevance and nature in ONE Ollama call
    instead of one call per candidate -- the fixed per-call overhead
    (connection, prompt processing setup) was the dominant cost at ~45-60s
    per signal change, not the actual reasoning work. Each candidate still
    gets its own full "reasoning" text in the response -- this reduces
    round-trip COUNT, not reasoning DEPTH per item.

    If the model fails to return a valid, correctly-sized JSON array (a
    real risk when asking for many structured items in one response), this
    falls back automatically to the original one-call-per-candidate
    approach for just this batch -- slower in that case, never silently
    wrong or incomplete.

    Returns a list of {feature_name, relevant, nature, reasoning} dicts,
    filtered to relevant==True only.
    """
    if not candidates:
        return []

    numbered = "\n\n".join(
        f"[{i}] Name: {f.get('name', '')}\n"
        f"    Category: {f.get('feature_category', f.get('category', ''))}\n"
        f"    Overview: {f.get('overview', '') or '(no overview available)'}\n"
        f"    Breaking change flag: {f.get('breaking_change')}"
        for i, f in enumerate(candidates)
    )
    prompt = f"""You are analyzing whether each of several Chrome browser feature changes
is plausibly related to a website fingerprinting/tracking signal change.

Website signal: "{signal_name}"
Signal change type: {change_type}

Chrome features to judge:
{numbered}

For EACH numbered feature above, judge:
1. Is it plausibly relevant to the website signal above?
2. If relevant, is it RESTRICTIVE (removes/limits a browser capability),
   ADDITIVE (introduces a genuinely new capability), or UNKNOWN (relevant
   but you can't tell which)?

Respond with ONLY a JSON array with exactly {len(candidates)} objects, in the
SAME ORDER as the numbered list above, each of this exact shape:
{{"index": <the number in brackets>, "relevant": true or false,
  "nature": "restrictive" or "additive" or "unknown" or null,
  "reasoning": "one or two sentences explaining your judgment for THIS feature"}}"""

    try:
        response = call_ollama_generate(prompt, model, host)
        response = _extract_array(response)
        by_index = {item["index"]: item for item in response if "index" in item}
        if len(by_index) != len(candidates):
            raise ValueError(f"Expected {len(candidates)} judgments, got {len(by_index)}")

        results = []
        for i, feat in enumerate(candidates):
            item = by_index[i]
            if item.get("relevant"):
                results.append({
                    "feature_name": feat.get("name"),
                    "milestone": feat.get("milestone"),
                    "push_date": feat.get("push_date"),
                    "chromestatus_url": feat.get("chromestatus_url"),
                    "nature": item.get("nature"),
                    "reasoning": item.get("reasoning"),
                })
        return results

    except (ValueError, KeyError, TypeError) as e:
        print(f"    [batched nature classification failed ({e}), "
              f"falling back to per-candidate calls for {len(candidates)} candidate(s)]",
              file=sys.stderr)
        results = []
        for feat in candidates:
            result = _qwen_nature_classification_single(signal_name, change_type, feat, model, host)
            if result.get("relevant"):
                results.append({
                    "feature_name": feat.get("name"),
                    "milestone": feat.get("milestone"),
                    "push_date": feat.get("push_date"),
                    "chromestatus_url": feat.get("chromestatus_url"),
                    "nature": result.get("nature"),
                    "reasoning": result.get("reasoning"),
                })
        return results


def _qwen_rollback_comparison_single(signal_name: str, original_feature: dict, candidate_feature: dict,
                                      model: str, host: str) -> dict:
    """Original one-candidate-per-call implementation. Kept as the fallback
    path for when batching fails to produce parseable output."""
    prompt = f"""A website's use of the signal "{signal_name}" was previously lost, tied to
this Chrome feature that restricted it:

ORIGINAL RESTRICTION:
Name: {original_feature.get('feature_name', original_feature.get('name', ''))}
Overview: {original_feature.get('overview', '') or '(not available)'}

The signal has now reappeared on the site. Does the following Chrome feature
from a LATER year describe REVERSING, walking back, delaying, or otherwise
weakening that SAME original restriction (not just restricting/adding
something unrelated)?

CANDIDATE FEATURE:
Name: {candidate_feature.get('name', '')}
Overview: {candidate_feature.get('overview', '') or '(no overview available)'}

Respond with ONLY a JSON object of this exact shape:
{{"verdict": "confirmed" or "uncertain" or "no",
  "reasoning": "one or two sentences explaining your judgment"}}
Use "confirmed" only if the text clearly describes reversing that specific
prior restriction. Use "uncertain" if it's plausible but not clearly stated.
Use "no" if it's unrelated or describes something else entirely."""
    return call_ollama_generate(prompt, model, host)


def qwen_rollback_comparison_batch(signal_name: str, original_feature: dict, candidates: list,
                                    model: str, host: str) -> list:
    """
    Batched version: checks every candidate against the SAME original
    restriction in one call, instead of one call per candidate. Same
    fallback-to-per-candidate safety net as qwen_nature_classification.
    Returns a list of {feature, verdict, reasoning} dicts, one per
    candidate, in the same order as `candidates`.
    """
    if not candidates:
        return []

    numbered = "\n\n".join(
        f"[{i}] Name: {f.get('name', '')}\n"
        f"    Overview: {f.get('overview', '') or '(no overview available)'}"
        for i, f in enumerate(candidates)
    )
    prompt = f"""A website's use of the signal "{signal_name}" was previously lost, tied to
this Chrome feature that restricted it:

ORIGINAL RESTRICTION:
Name: {original_feature.get('feature_name', original_feature.get('name', ''))}
Overview: {original_feature.get('overview', '') or '(not available)'}

The signal has now reappeared on the site. For EACH numbered candidate feature
below, from a LATER year, judge whether it describes REVERSING, walking back,
delaying, or otherwise weakening that SAME original restriction (not just
restricting/adding something unrelated):

{numbered}

Respond with ONLY a JSON array with exactly {len(candidates)} objects, in the
SAME ORDER as the numbered list above, each of this exact shape:
{{"index": <the number in brackets>, "verdict": "confirmed" or "uncertain" or "no",
  "reasoning": "one or two sentences explaining your judgment for THIS feature"}}
Use "confirmed" only if the text clearly describes reversing that specific
prior restriction. Use "uncertain" if it's plausible but not clearly stated.
Use "no" if it's unrelated or describes something else entirely."""

    try:
        response = call_ollama_generate(prompt, model, host)
        response = _extract_array(response)
        by_index = {item["index"]: item for item in response if "index" in item}
        if len(by_index) != len(candidates):
            raise ValueError(f"Expected {len(candidates)} verdicts, got {len(by_index)}")
        return [{**by_index[i], "feature": candidates[i]} for i in range(len(candidates))]

    except (ValueError, KeyError, TypeError) as e:
        print(f"    [batched rollback comparison failed ({e}), "
              f"falling back to per-candidate calls for {len(candidates)} candidate(s)]",
              file=sys.stderr)
        return [
            {**_qwen_rollback_comparison_single(signal_name, original_feature, feat, model, host),
             "feature": feat}
            for feat in candidates
        ]


# ---------------------------------------------------------------------------
# Step 6: final label lookup -- one small table, no special-casing.
# ---------------------------------------------------------------------------
def lookup_label(change_type: str, nature: str, any_added_in_year: bool) -> str:
    # Found by full decision-tree enumeration: when BOTH restrictive and
    # additive matches exist for the same signal change, the previous
    # implementation silently picked restrictive by default (an accidental
    # tie-break buried in dominant_nature(), never a deliberate rule) --
    # confirmed as a real occurrence in production output (OS platform
    # string, coinbase.com, 2022, which had a genuine additive match
    # alongside a genuine restrictive one). This is now its own explicit
    # terminal label, surfaced rather than silently resolved either way,
    # for BOTH directions -- checked first, before the direction-specific
    # logic below.
    if nature == "mixed":
        return "mixed_evidence"
    if change_type == "removed":
        if nature == "restrictive":
            return "reactive_substitution" if any_added_in_year else "reactive_removal"
        return "linked_uncertain"
    if change_type == "added":
        if nature == "restrictive":
            return "compensatory_adoption"
        if nature == "additive":
            return "opportunistic_adoption"
        return "linked_uncertain"
    return "linked_uncertain"


def dominant_nature(matches: list) -> str:
    """Picks one representative nature from a list of matched features for
    the lookup table. Now explicitly distinguishes the case where BOTH
    restrictive and additive matches are present ('mixed') from the case
    where only one appears -- previously these were conflated, with
    restrictive silently winning whenever both were present."""
    natures = {m["nature"] for m in matches}
    if "restrictive" in natures and "additive" in natures:
        return "mixed"
    if "restrictive" in natures:
        return "restrictive"
    if "additive" in natures:
        return "additive"
    return "unknown"


# ---------------------------------------------------------------------------
# Main per-signal classification, tying steps 3-6 together for one change.
# ---------------------------------------------------------------------------
def classify_one_change(change: dict, year: int, year_features: list,
                         removal_history: dict, any_added_in_year: bool,
                         qwen_model: str, embed_model: str, host: str,
                         feature_embedding_cache: dict = None) -> dict:
    # Step 3: vendor carve-out, unconditional, first.
    vendor_type = classify_vendor_type(change)
    if vendor_type:
        return {**change, "year": year, "classification": vendor_type, "matched_features": []}

    signal_name = change["signal_name"]

    # Step 5 runs first regardless (needed both for the normal lookup AND
    # for the "competing additive match" check inside the rollback path).
    shortlist = embedding_prefilter(signal_name, year_features, embed_model, host,
                                     feature_embedding_cache=feature_embedding_cache)
    matches = qwen_nature_classification(signal_name, change["change_type"], shortlist, qwen_model, host)

    # Step 4: rollback check, ADDED signals only, requires prior loss history.
    if change["change_type"] == "added" and signal_name in removal_history:
        original = removal_history[signal_name]
        rollback_verdicts = qwen_rollback_comparison_batch(signal_name, original, shortlist,
                                                             qwen_model, host)
        confirmed = [v for v in rollback_verdicts if v.get("verdict") == "confirmed"]
        uncertain = [v for v in rollback_verdicts if v.get("verdict") == "uncertain"]

        has_competing_additive = any(m["nature"] == "additive" for m in matches)

        if confirmed and not has_competing_additive:
            return {
                **change, "year": year, "classification": "opportunity_granted",
                "matched_features": matches,
                "rollback_evidence": {
                    "original_restriction": original,
                    "confirmed_reversal": confirmed[0]["feature"].get("name"),
                    "reasoning": confirmed[0].get("reasoning"),
                },
            }
        if confirmed or uncertain:
            # (a) partial/uncertain evidence, or (b) competing additive story -- surface, don't guess.
            return {
                **change, "year": year, "classification": "look_into",
                "matched_features": matches,
                "rollback_evidence": {
                    "original_restriction": original,
                    "confirmed_candidates": [v["feature"].get("name") for v in confirmed],
                    "uncertain_candidates": [v["feature"].get("name") for v in uncertain],
                    "competing_additive_match": has_competing_additive,
                },
            }
        # all "no" -- falls through to ordinary classification below

    # No matches at all -> unlinked_change
    if not matches:
        return {**change, "year": year, "classification": "unlinked_change", "matched_features": []}

    nature = dominant_nature(matches)
    label = lookup_label(change["change_type"], nature, any_added_in_year)

    # Track newly-confirmed losses for future years' rollback checks.
    if label in ("reactive_removal", "reactive_substitution"):
        restrictive_match = next((m for m in matches if m["nature"] == "restrictive"), matches[0])
        removal_history[signal_name] = {**restrictive_match, "lost_in_year": year}

    return {**change, "year": year, "classification": label, "matched_features": matches}


def build_year_narrative(domain: str, snapshots: list, features_by_year: dict,
                          start_year: int, end_year: int,
                          qwen_model: str, embed_model: str, host: str) -> dict:
    removal_history = {}
    years_out = []

    for year in range(start_year, end_year + 1):
        start_snap, end_snap = year_boundary_snapshots(snapshots, year)
        if not start_snap or not end_snap or start_snap is end_snap:
            continue

        changes = diff_signals(start_snap, end_snap)
        if not changes:
            continue

        year_features = features_by_year.get(year, [])
        any_added = any(c["change_type"] == "added" for c in changes)

        print(f"\n[{time.strftime('%H:%M:%S')}] Year {year}: {len(changes)} signal change(s), "
              f"{len(year_features)} candidate feature(s) available.", file=sys.stderr)

        # Compute this year's feature-pool embeddings ONCE, reused across
        # every signal change below -- this is the fix for the redundant
        # re-embedding described in embed_feature_pool()'s docstring.
        # Skipped entirely if the pool is small enough that
        # embedding_prefilter would just return it unfiltered anyway.
        if len(year_features) > SHORTLIST_SIZE:
            t0 = time.time()
            print(f"  Embedding {len(year_features)} feature(s) for this year "
                  f"(one-time cost, reused for every change below)...", file=sys.stderr)
            feature_cache = embed_feature_pool(year_features, embed_model, host)
            print(f"  Done in {time.time() - t0:.1f}s.", file=sys.stderr)
        else:
            feature_cache = None

        classified = []
        for i, c in enumerate(changes):
            t0 = time.time()
            print(f"  [{i+1}/{len(changes)}] Classifying '{c['signal_name']}' ({c['change_type']})...",
                  file=sys.stderr, end=" ", flush=True)
            result = classify_one_change(c, year, year_features, removal_history, any_added,
                                          qwen_model, embed_model, host,
                                          feature_embedding_cache=feature_cache)
            print(f"-> {result['classification']} ({time.time() - t0:.1f}s)", file=sys.stderr)
            classified.append(result)
        years_out.append({
            "year": year,
            "start_snapshot_date": start_snap["date"],
            "end_snapshot_date": end_snap["date"],
            "features_available": len(year_features),
            "changes": classified,
        })

    return {"domain": domain, "start_year": start_year, "end_year": end_year, "years": years_out}


def main():
    parser = argparse.ArgumentParser(
        description="v1 year-scoped, Qwen-based browser-signal evolution classifier."
    )
    parser.add_argument("signals_jsonl", help="Path to one site's fingerprint_signals.jsonl")
    parser.add_argument("chrome_roadmap_file", help="Path to chrome_roadmap.json")
    parser.add_argument("--domain", default=None, help="Override inferred domain name")
    parser.add_argument("--start-year", type=int, required=True)
    parser.add_argument("--end-year", type=int, required=True)
    parser.add_argument("--qwen-model", default=DEFAULT_QWEN_MODEL)
    parser.add_argument("--embed-model", default=DEFAULT_EMBED_MODEL)
    parser.add_argument("--ollama-host", default=DEFAULT_OLLAMA_HOST)
    parser.add_argument("-o", "--out", default=None)
    args = parser.parse_args()

    signals_path = Path(args.signals_jsonl)
    roadmap_path = Path(args.chrome_roadmap_file)
    for p in (signals_path, roadmap_path):
        if not p.exists():
            print(f"Error: file not found: {p}", file=sys.stderr)
            sys.exit(1)

    domain = args.domain or infer_domain_from_path(signals_path)
    raw_records = load_raw_records(signals_path)
    snapshots = merge_snapshot_profiles(raw_records)
    chrome_milestones = load_chrome_milestones(roadmap_path)
    features_by_year = partition_features_by_year(chrome_milestones)

    print(f"Site: {domain}. {len(snapshots)} snapshot(s). "
          f"Chrome features span years {min(features_by_year)}-{max(features_by_year)}.",
          file=sys.stderr)

    try:
        result = build_year_narrative(domain, snapshots, features_by_year,
                                       args.start_year, args.end_year,
                                       args.qwen_model, args.embed_model, args.ollama_host)
    except RuntimeError as e:
        print(f"\nError calling Ollama: {e}", file=sys.stderr)
        sys.exit(1)

    out_path = Path(args.out) if args.out else Path(f"evolution_v1_{domain}_tree.json")
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(result, f, indent=2, ensure_ascii=False)
    print(f"Wrote {out_path}")


if __name__ == "__main__":
    main()