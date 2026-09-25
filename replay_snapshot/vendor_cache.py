"""
vendor_cache.py -- a small, curated set of common runtime libraries a page
might expect to already be on it (a module loader, a base library), matched
against *observed error messages* from a probe load rather than injected
blanket-style into every job. Deliberately NOT "install everything that
might possibly be needed" -- see the conversation this came out of for why
that's both infeasible (unbounded set of possible libraries) and a fidelity
risk (injecting a library the real page never had can change which code
path an archived script takes).

Populate the cache yourself, once, with real package installs -- this
module never calls npm and never touches the network:
    npm install --prefix vendor_cache requirejs jquery
(any subset of CANDIDATE_LIBRARIES' npm_package values; a candidate whose
package isn't installed is simply never matched, with a clear log line
saying so.)

These are today's npm-published versions, not necessarily what the
archived page originally served -- see "Backfill from Wayback" as the
higher-fidelity alternative if that distinction matters for your analysis.
"""
import re
from pathlib import Path

# error_patterns: substrings matched case-sensitively against page/console
# error text. entry_file: path to the built/bundled file *within* the npm
# package, relative to vendor_cache/node_modules/<npm_package>/.
CANDIDATE_LIBRARIES = {
    "requirejs": {
        "error_patterns": ["require is not defined", "requirejs is not defined",
                            "define is not defined"],
        "npm_package": "requirejs",
        "entry_file": "require.js",
    },
    "jquery": {
        "error_patterns": ["jQuery is not defined", "$ is not defined",
                            "jquery is not defined"],
        "npm_package": "jquery",
        "entry_file": "dist/jquery.min.js",
    },
    "lodash": {
        "error_patterns": ["_ is not defined", "lodash is not defined"],
        "npm_package": "lodash",
        "entry_file": "lodash.min.js",
    },
}


def find_local_entry(name: str, vendor_cache_dir: Path):
    """Path to a candidate's built file if it's actually installed in the
    cache, else None."""
    spec = CANDIDATE_LIBRARIES.get(name)
    if spec is None:
        return None
    p = Path(vendor_cache_dir) / "node_modules" / spec["npm_package"] / spec["entry_file"]
    return p if p.is_file() else None


def match_candidates(error_messages: list, vendor_cache_dir: Path):
    """Given a list of error/console-error strings from a probe load,
    returns (matched_paths, matched_names, unavailable_names):
      matched_paths   -- local files to inject, ready to use
      matched_names   -- candidate names whose error pattern was seen AND
                         which are actually installed in the cache
      unavailable_names -- candidate names whose error pattern was seen but
                         which aren't installed (so nothing could be done
                         about it automatically -- surfaced so it's visible
                         rather than silently skipped)
    """
    text = "\n".join(error_messages)
    matched_paths, matched_names, unavailable_names = [], [], []
    for name, spec in CANDIDATE_LIBRARIES.items():
        if any(pat in text for pat in spec["error_patterns"]):
            local = find_local_entry(name, vendor_cache_dir)
            if local is not None:
                matched_paths.append(str(local))
                matched_names.append(name)
            else:
                unavailable_names.append(name)
    return matched_paths, matched_names, unavailable_names
