#!/usr/bin/env python3
"""
generate_report_v1.py

Takes one or more detect_evolution_v1.py output files (evolution_v1_<domain>_tree.json)
and generates a single self-contained HTML dashboard: a page per domain, each
showing the classification-by-year line chart and a full sortable,
filterable table of every signal change -- including the fuller evidence
v1 carries per row (LLM reasoning per matched feature, and rollback_evidence
for opportunity_granted / look_into cases) that the milestone-based version
didn't have.

Usage:
    python generate_report_v1.py evolution_v1_coinbase.com.json evolution_v1_chase.com_tree.json -o report.html
    python generate_report_v1.py --dir . -o report.html    # auto-discovers evolution_v1_*.json in a folder

Requires: no third-party Python packages. The generated HTML loads Chart.js
from cdnjs.cloudflare.com and Google Fonts -- both need internet access when
you OPEN the report; nothing is needed at generation time beyond stdlib.
"""

import argparse
import json
import sys
from pathlib import Path

CLASSIFICATION_COLORS = {
    "unlinked_change": "#888780",
    "linked_uncertain": "#378ADD",
    "look_into": "#E0C341",
    "reactive_removal": "#D85A30",
    "reactive_substitution": "#B03A2E",
    "opportunistic_adoption": "#1D9E75",
    "compensatory_adoption": "#EF9F27",
    "opportunity_granted": "#C2438C",
    "mixed_evidence": "#22A6B3",
    "tracker_script": "#7F77DD",
    "fingerprint_vendor_script": "#8A5A44",
}
DEFAULT_COLOR = "#4A4F5C"

# Matches analyze_stability.py's CATEGORY_COLORS exactly, so a signal's
# category reads the same color whether you're looking at the standalone
# matplotlib chart or this dashboard.
SIGNAL_CATEGORY_COLORS = {
    "fingerprint_property": "#378ADD",
    "tracking": "#1D9E75",
    "fingerprinting_vendor": "#D85A30",
}


def load_file(path: Path):
    """Loads one JSON file and classifies it as an evolution output
    ('years' key), a stability output ('signals' + 'domain' keys, from
    analyze_stability.py), or neither -- by content, not filename, same
    pattern used throughout this project. Returns (kind, data) where kind
    is 'evolution', 'stability', or None."""
    with open(path, encoding="utf-8") as f:
        data = json.load(f)
    if "years" in data:
        return "evolution", data
    if "signals" in data and "domain" in data:
        return "stability", data
    print(f"Warning: '{path}' doesn't look like a detect_evolution_v1.py or "
          f"analyze_stability.py output -- skipping.", file=sys.stderr)
    return None, None


def build_rows(data: dict) -> list:
    """Flattens years/changes into one row per signal change, for the table.
    Unlike the milestone-based version, v1's unit is the calendar year, and
    Each change carries richer evidence (full reasoning per matched feature,
    plus rollback_evidence for opportunity_granted/look_into cases)."""
    rows = []
    for y in data.get("years", []):
        year = y.get("year")
        for c in y.get("changes", []):
            matched = c.get("matched_features", [])
            rows.append({
                "year": year,
                "start_snapshot_date": y.get("start_snapshot_date"),
                "end_snapshot_date": y.get("end_snapshot_date"),
                "change_type": c.get("change_type"),
                "category": c.get("category"),
                "signal_name": c.get("signal_name"),
                "classification": c.get("classification"),
                "matched_features": [m.get("feature_name") for m in matched],
                "matched_reasoning": [
                    f"{m.get('feature_name')}: {m.get('reasoning', '')}" for m in matched
                ],
                "rollback_evidence": c.get("rollback_evidence"),
            })
    return rows


def build_chart_series(data: dict) -> dict:
    """Classification counts by YEAR (v1's actual unit), for Chart.js."""
    from collections import defaultdict
    counts = defaultdict(lambda: defaultdict(int))
    for y in data.get("years", []):
        year = y.get("year")
        if year is None:
            continue
        for c in y.get("changes", []):
            counts[year][c["classification"]] += 1

    years = sorted(counts)
    classifications = sorted({cls for v in counts.values() for cls in v})
    datasets = []
    for cls in classifications:
        datasets.append({
            "label": cls,
            "data": [counts[yr].get(cls, 0) for yr in years],
            "color": CLASSIFICATION_COLORS.get(cls, DEFAULT_COLOR),
        })
    return {"years": years, "datasets": datasets}


def build_stability_data(data: dict) -> dict:
    """Reshapes analyze_stability.py's output into a scatter-plot-ready
    points list plus flat table rows, for the domain's Stability sub-tab.
    Signals with a null score (degenerate date range, no snapshots in
    range) are kept in the table but excluded from the scatter, same as
    the standalone matplotlib version does."""
    points, rows = [], []
    for s in data.get("signals", []):
        ws = s.get("website_persistence", {}) or {}
        bs = s.get("browser_stability", {}) or {}
        if ws.get("score") is not None and bs.get("score") is not None:
            points.append({
                "signal_name": s["signal_name"],
                "category": s["category"],
                "x": bs["score"],
                "y": ws["score"],
            })
        rows.append({
            "signal_name": s["signal_name"],
            "category": s["category"],
            "website_score": ws.get("score"),
            "website_longest_run_days": ws.get("longest_run_days"),
            "browser_score": bs.get("score"),
            "browser_longest_gap_days": bs.get("longest_gap_days"),
            "browser_touch_count": bs.get("touch_count"),
        })
    return {
        "start_date": data.get("start_date"),
        "end_date": data.get("end_date"),
        "points": points,
        "rows": rows,
    }


def build_unlinked_matrix(report: dict) -> dict:
    """
    Cross-site view: for every signal that appears as unlinked_change in ANY
    domain, tallies how many times it's unlinked in EACH domain (matched by
    signal name only, ignoring change_type -- an added and a removed
    instance of the same signal both count). Rows are sorted by how many
    distinct domains the signal appears unlinked in (descending), then by
    total occurrences -- so the most widely-shared unlinked signals surface
    first.
    """
    from collections import defaultdict
    domains = sorted(report.keys())
    counts = defaultdict(lambda: defaultdict(int))  # signal_name -> domain -> count

    for domain, d in report.items():
        for row in d["rows"]:
            if row["classification"] == "unlinked_change":
                counts[row["signal_name"]][domain] += 1

    rows = []
    for signal_name, by_domain in counts.items():
        domain_count = len(by_domain)
        total_count = sum(by_domain.values())
        rows.append({
            "signal_name": signal_name,
            "counts": dict(by_domain),
            "domain_count": domain_count,
            "total_count": total_count,
        })
    rows.sort(key=lambda r: (r["domain_count"], r["total_count"]), reverse=True)

    return {"domains": domains, "rows": rows}


HTML_TEMPLATE = r"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Signal Evolution Console</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<script src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js"></script>
<style>
  :root {
    --bg: #10131A;
    --panel: #1A1E27;
    --border: #2B303C;
    --text: #E7E9EE;
    --text-muted: #8B90A0;
    --accent: #2FE6C2;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    background: var(--bg);
    color: var(--text);
    font-family: 'IBM Plex Sans', sans-serif;
    display: flex;
    min-height: 100vh;
  }
  .rail {
    width: 240px;
    flex-shrink: 0;
    background: var(--panel);
    border-right: 1px solid var(--border);
    padding: 24px 0;
    display: flex;
    flex-direction: column;
  }
  .rail-title {
    font-size: 13px;
    color: var(--text-muted);
    padding: 0 20px 16px;
    letter-spacing: 0.02em;
  }
  .rail-title strong { color: var(--text); font-weight: 600; }
  .domain-list { list-style: none; margin: 0; padding: 0; }
  .rail-divider { height: 1px; background: var(--border); margin: 12px 20px; list-style: none; }
  table.heatmap { border-collapse: collapse; font-size: 13px; width: 100%; }
  table.heatmap th, table.heatmap td { padding: 6px 10px; border-bottom: 1px solid rgba(43,48,60,0.6); }
  th.heatmap-label, td.heatmap-label { text-align: left; font-family: 'IBM Plex Mono', monospace; white-space: nowrap; }
  th.heatmap-num, td.heatmap-num { text-align: center; color: var(--text-muted); font-family: 'IBM Plex Mono', monospace; white-space: nowrap; }
  th.heatmap-domain { text-align: center; color: var(--text-muted); font-weight: 500; writing-mode: vertical-rl; transform: rotate(180deg); padding: 8px 6px; white-space: nowrap; }
  td.heatmap-cell { text-align: center; font-family: 'IBM Plex Mono', monospace; color: var(--text); min-width: 36px; }
  .chart-panel p { line-height: 1.6; }
  .schema-h2 { font-size: 15px; font-weight: 600; margin: 24px 0 8px; color: var(--accent); }
  .schema-h2:first-of-type { margin-top: 4px; }
  code {
    background: rgba(47,230,194,0.08);
    color: var(--accent);
    font-family: 'IBM Plex Mono', monospace;
    font-size: 12px;
    padding: 1px 5px;
    border-radius: 3px;
  }
  table.schema-table { border-collapse: collapse; width: 100%; margin: 10px 0 4px; font-size: 13px; }
  table.schema-table th, table.schema-table td {
    border: 1px solid var(--border);
    padding: 10px 12px;
    text-align: left;
    vertical-align: top;
    line-height: 1.5;
  }
  table.schema-table th { color: var(--text-muted); font-weight: 500; font-size: 12px; }
  .schema-none { color: var(--text-muted); font-style: italic; }
  .schema-examples, .chart-panel ol { padding-left: 20px; line-height: 2; }
  .domain-item button {
    width: 100%;
    text-align: left;
    background: none;
    border: none;
    border-left: 2px solid transparent;
    color: var(--text-muted);
    font-family: 'IBM Plex Mono', monospace;
    font-size: 14px;
    padding: 10px 20px;
    cursor: pointer;
    transition: color 0.15s, border-color 0.15s, background 0.15s;
  }
  .domain-item button:hover { color: var(--text); background: rgba(47,230,194,0.05); }
  .domain-item button.active {
    color: var(--accent);
    border-left-color: var(--accent);
    background: rgba(47,230,194,0.08);
  }
  main { flex: 1; padding: 32px 40px; max-width: 1200px; }
  h1 { font-size: 20px; font-weight: 600; margin: 0 0 4px; }
  .subtitle { color: var(--text-muted); font-size: 14px; margin: 0 0 28px; }
  .stats-row { display: flex; gap: 12px; margin-bottom: 28px; flex-wrap: wrap; }
  .subtab-bar { display: flex; gap: 4px; border-bottom: 1px solid var(--border); margin: 4px 0 24px; }
  .subtab-btn {
    background: none;
    border: none;
    border-bottom: 2px solid transparent;
    color: var(--text-muted);
    font-family: 'IBM Plex Mono', monospace;
    font-size: 13px;
    padding: 8px 16px;
    cursor: pointer;
    transition: color 0.15s, border-color 0.15s;
  }
  .subtab-btn:hover { color: var(--text); }
  .subtab-btn.active { color: var(--accent); border-bottom-color: var(--accent); }
  .stat {
    background: var(--panel);
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 12px 16px;
    min-width: 120px;
  }
  .stat-count { font-family: 'IBM Plex Mono', monospace; font-size: 22px; font-weight: 600; }
  .stat-label { font-size: 12px; color: var(--text-muted); margin-top: 2px; }
  .chart-panel {
    background: var(--panel);
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 20px;
    margin-bottom: 28px;
  }
  .chart-panel canvas { max-height: 340px; }
  .table-controls { display: flex; gap: 10px; margin-bottom: 12px; align-items: center; }
  .table-controls input, .table-controls select {
    background: var(--panel);
    border: 1px solid var(--border);
    color: var(--text);
    font-family: 'IBM Plex Mono', monospace;
    font-size: 13px;
    padding: 7px 10px;
    border-radius: 4px;
  }
  .table-controls input { flex: 1; }
  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  thead th {
    text-align: left;
    padding: 8px 10px;
    color: var(--text-muted);
    font-weight: 500;
    border-bottom: 1px solid var(--border);
    cursor: pointer;
    user-select: none;
    white-space: nowrap;
  }
  thead th:hover { color: var(--text); }
  thead th.sorted::after { content: " \25BE"; color: var(--accent); }
  tbody td {
    padding: 8px 10px;
    border-bottom: 1px solid rgba(43,48,60,0.6);
    font-family: 'IBM Plex Mono', monospace;
    vertical-align: top;
  }
  tbody tr:hover { background: rgba(47,230,194,0.04); }
  .badge {
    display: inline-block;
    padding: 2px 8px;
    border-radius: 3px;
    font-size: 12px;
    font-family: 'IBM Plex Mono', monospace;
    white-space: nowrap;
  }
  .matched-list { color: var(--text-muted); font-size: 12px; }
  .change-added { color: #1D9E75; }
  .change-removed { color: #D85A30; }
  .empty { color: var(--text-muted); padding: 40px; text-align: center; }
</style>
</head>
<body>

<nav class="rail">
  <div class="rail-title"><strong>Signal Evolution</strong><br>console</div>
  <ul class="domain-list" id="domain-list"></ul>
</nav>

<main>
  <div id="content"></div>
</main>

<script id="report-data" type="application/json">__REPORT_DATA__</script>
<script>
const REPORT = JSON.parse(document.getElementById('report-data').textContent);
const domains = Object.keys(REPORT.domains);
let currentView = domains[0];  // either a domain name, or 'cross-site'/'about'
let currentSubTab = 'evolution';  // 'evolution' or 'stability' -- only meaningful when currentView is a domain
let currentChart = null;
let currentStabilityChart = null;
let sortState = { col: 'from_date', dir: 1 };
let stabilitySortState = { col: 'website_score', dir: -1 };
let filterText = '';
let filterClass = '';

function renderNav() {
  const list = document.getElementById('domain-list');
  list.innerHTML = domains.map(d => `
    <li class="domain-item">
      <button class="${d === currentView ? 'active' : ''}" onclick="selectView('${d}')">${d}</button>
    </li>`).join('') + `
    <li class="rail-divider"></li>
    <li class="domain-item">
      <button class="${currentView === 'cross-site' ? 'active' : ''}" onclick="selectView('cross-site')">Cross-site: common unlinked</button>
    </li>
    <li class="domain-item">
      <button class="${currentView === 'about' ? 'active' : ''}" onclick="selectView('about')">About: classification schema</button>
    </li>`;
}

function selectView(v) {
  currentView = v;
  currentSubTab = 'evolution';
  filterText = '';
  filterClass = '';
  renderNav();
  if (v === 'cross-site') renderCrossSite();
  else if (v === 'about') renderAbout();
  else renderContent();
}

function selectSubTab(tab) {
  currentSubTab = tab;
  filterText = '';
  filterClass = '';
  renderContent();
}

function renderContent() {
  document.getElementById('content').innerHTML = `
    <h1>${currentView}</h1>
    <div class="subtab-bar">
      <button class="subtab-btn ${currentSubTab === 'evolution' ? 'active' : ''}" onclick="selectSubTab('evolution')">Evolution</button>
      <button class="subtab-btn ${currentSubTab === 'stability' ? 'active' : ''}" onclick="selectSubTab('stability')">Stability</button>
    </div>
    <div id="subtab-content"></div>
  `;
  if (currentSubTab === 'stability') renderStabilitySubview();
  else renderEvolutionSubview();
}

function renderEvolutionSubview() {
  const data = REPORT.domains[currentView];
  const rows = data.rows;
  const totals = {};
  rows.forEach(r => { totals[r.classification] = (totals[r.classification] || 0) + 1; });

  const classOptions = Object.keys(totals).sort();

  document.getElementById('subtab-content').innerHTML = `
    <p class="subtitle">${data.start_year} to ${data.end_year} &middot; ${rows.length} signal change(s)</p>
    <div class="stats-row" id="stats-row"></div>
    <div class="chart-panel"><canvas id="chart"></canvas></div>
    <div class="table-controls">
      <input type="text" id="filter-text" placeholder="Filter by signal, category, feature..." oninput="onFilterText(this.value)">
      <select id="filter-class" onchange="onFilterClass(this.value)">
        <option value="">All classifications</option>
        ${classOptions.map(c => `<option value="${c}">${c}</option>`).join('')}
      </select>
    </div>
    <table>
      <thead><tr id="table-head"></tr></thead>
      <tbody id="table-body"></tbody>
    </table>
  `;

  const statsRow = document.getElementById('stats-row');
  statsRow.innerHTML = Object.entries(totals).sort((a,b) => b[1]-a[1]).map(([cls, n]) => `
    <div class="stat">
      <div class="stat-count" style="color:${colorFor(cls)}">${n}</div>
      <div class="stat-label">${cls}</div>
    </div>`).join('');

  renderChartSafe(data.chart);
  renderTable();
}

function renderStabilitySubview() {
  const stability = REPORT.stability[currentView];
  const container = document.getElementById('subtab-content');

  if (!stability) {
    container.innerHTML = `<p class="empty">No stability data loaded for ${currentView}. Run
      analyze_stability.py against this domain's fingerprint_signals.jsonl and include its
      output file alongside the evolution file to see this view.</p>`;
    return;
  }

  container.innerHTML = `
    <p class="subtitle">${stability.start_date} to ${stability.end_date} &middot;
      ${stability.points.length} signal(s) with computable scores
      (${stability.rows.length - stability.points.length} excluded: no snapshots in range)</p>
    <div class="chart-panel"><canvas id="stability-chart"></canvas></div>
    <table>
      <thead><tr id="stability-table-head"></tr></thead>
      <tbody id="stability-table-body"></tbody>
    </table>
  `;

  renderStabilityChartSafe(stability);
  renderStabilityTable(stability.rows);
}

function renderChartSafe(chart) {
  try {
    if (typeof Chart === 'undefined') throw new Error('Chart.js failed to load (check internet connection / ad-blocker)');
    renderChart(chart);
  } catch (err) {
    document.querySelector('.chart-panel').innerHTML =
      `<p class="empty">Chart unavailable: ${err.message}. The table below is unaffected.</p>`;
    console.error(err);
  }
}

function colorFor(cls) {
  const ds = REPORT.domains[currentView].chart.datasets.find(d => d.label === cls);
  return ds ? ds.color : '#4A4F5C';
}

// Mirrors SIGNAL_CATEGORY_COLORS in the Python generator, and matches
// analyze_stability.py's standalone matplotlib chart exactly.
const SIGNAL_CATEGORY_COLORS = {
  fingerprint_property: '#378ADD',
  tracking: '#1D9E75',
  fingerprinting_vendor: '#D85A30',
};

function renderStabilityChartSafe(stability) {
  try {
    if (typeof Chart === 'undefined') throw new Error('Chart.js failed to load (check internet connection / ad-blocker)');
    renderStabilityChart(stability);
  } catch (err) {
    document.querySelector('#subtab-content .chart-panel').innerHTML =
      `<p class="empty">Chart unavailable: ${err.message}. The table below is unaffected.</p>`;
    console.error(err);
  }
}

function renderStabilityChart(stability) {
  const ctx = document.getElementById('stability-chart').getContext('2d');
  if (currentStabilityChart) currentStabilityChart.destroy();

  const categories = [...new Set(stability.points.map(p => p.category))].sort();
  const datasets = categories.map(cat => ({
    type: 'scatter',
    label: cat,
    data: stability.points.filter(p => p.category === cat).map(p => ({ x: p.x, y: p.y, signal_name: p.signal_name })),
    backgroundColor: SIGNAL_CATEGORY_COLORS[cat] || '#4A4F5C',
    borderColor: '#10131A',
    pointRadius: 6,
    pointHoverRadius: 8,
  }));

  // Thin dashed quadrant-divider lines at 0.5, matching the standalone
  // matplotlib chart's reference lines -- drawn as 'line' type datasets
  // mixed into the same scatter chart (Chart.js supports per-dataset type
  // override within one chart instance).
  datasets.push({
    type: 'line', label: '_hline', data: [{x: 0, y: 0.5}, {x: 1, y: 0.5}],
    borderColor: '#8B90A0', borderWidth: 1, borderDash: [4, 4], pointRadius: 0, showLine: true,
  });
  datasets.push({
    type: 'line', label: '_vline', data: [{x: 0.5, y: 0}, {x: 0.5, y: 1}],
    borderColor: '#8B90A0', borderWidth: 1, borderDash: [4, 4], pointRadius: 0, showLine: true,
  });

  currentStabilityChart = new Chart(ctx, {
    type: 'scatter',
    data: { datasets },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      aspectRatio: 1.6,
      scales: {
        x: { title: { display: true, text: 'Browser stability (1.0 = Chrome never touched this signal)', color: '#8B90A0' },
             min: 0, max: 1, ticks: { color: '#8B90A0' }, grid: { color: '#2B303C' } },
        y: { title: { display: true, text: 'Website persistence (1.0 = present the whole period)', color: '#8B90A0' },
             min: 0, max: 1, ticks: { color: '#8B90A0' }, grid: { color: '#2B303C' } },
      },
      plugins: {
        legend: {
          labels: {
            color: '#E7E9EE', font: { family: 'IBM Plex Mono', size: 11 },
            filter: item => !item.text.startsWith('_'),  // hide the reference-line entries
          },
        },
        tooltip: {
          callbacks: {
            label: ctx => `${ctx.raw.signal_name || ''}: (${ctx.parsed.x.toFixed(2)}, ${ctx.parsed.y.toFixed(2)})`,
          },
        },
      },
    },
  });
}

function renderCrossSite() {
  const { domains: siteDomains, rows } = REPORT.cross_site;
  const maxCount = Math.max(1, ...rows.map(r => r.total_count));

  document.getElementById('content').innerHTML = `
    <h1>Cross-site: common unlinked signals</h1>
    <p class="subtitle">${rows.length} distinct signal(s), matched by name only, across ${siteDomains.length} domain(s) &middot; sorted by how many domains share them</p>
    <table class="heatmap">
      <thead>
        <tr>
          <th class="heatmap-label">Signal</th>
          <th class="heatmap-num">Domains</th>
          ${siteDomains.map(d => `<th class="heatmap-domain">${d}</th>`).join('')}
        </tr>
      </thead>
      <tbody>
        ${rows.map(r => `
          <tr>
            <td class="heatmap-label">${r.signal_name}</td>
            <td class="heatmap-num">${r.domain_count}/${siteDomains.length}</td>
            ${siteDomains.map(d => {
              const n = r.counts[d] || 0;
              const alpha = n === 0 ? 0 : 0.15 + 0.7 * (n / maxCount);
              return `<td class="heatmap-cell" style="background: rgba(47,230,194,${alpha})">${n || ''}</td>`;
            }).join('')}
          </tr>`).join('')}
      </tbody>
    </table>
  `;
}

// Mirrors CLASSIFICATION_COLORS in the Python generator -- kept as a
// standalone constant here since this page renders independent of any
// single domain's chart data, and every label should be shown with its
// correct color even if the loaded domains don't happen to contain an
// example of every classification.
const SCHEMA_COLORS = {
  unlinked_change: '#888780',
  linked_uncertain: '#378ADD',
  look_into: '#E0C341',
  reactive_removal: '#D85A30',
  reactive_substitution: '#B03A2E',
  opportunistic_adoption: '#1D9E75',
  compensatory_adoption: '#EF9F27',
  opportunity_granted: '#C2438C',
  mixed_evidence: '#22A6B3',
  tracker_script: '#7F77DD',
  fingerprint_vendor_script: '#8A5A44',
};

function badge(cls) {
  return `<span class="badge" style="background:${SCHEMA_COLORS[cls]}22; color:${SCHEMA_COLORS[cls]}">${cls}</span>`;
}

function renderAbout() {
  document.getElementById('content').innerHTML = `
    <h1>Classification schema (v1)</h1>
    <p class="subtitle">How each signal change gets labeled -- year-scoped, LLM-based (Qwen via Ollama)</p>

    <div class="chart-panel">
      <p>For each calendar YEAR, the pipeline gathers every real Chrome feature that shipped
      that year, diffs the site's signal profile at the year's start vs end, and judges each
      changed signal against that year's Chrome features -- looking further back across the
      site's own history for one specific, higher-bar case: a browser restriction being reversed.</p>

      <h2 class="schema-h2">Step 1: is this a vendor script, or a real browser signal?</h2>
      <p>${badge('tracker_script')} &mdash; a named analytics/ad-tech/tag-manager vendor
      (<code>mixpanel</code>, <code>google-analytics.com</code>, <code>hotjar.com</code>, etc.).</p>
      <p>${badge('fingerprint_vendor_script')} &mdash; a named bot-detection/device-fingerprinting
      vendor (<code>FingerprintJS</code>, <code>Akamai Bot Manager</code>, <code>DataDome</code>, etc.),
      kept separate since it's a different phenomenon than general tracking.</p>
      <p>Both are classified unconditionally, first, regardless of anything else -- vendor
      presence/absence is at least as often explained by ordinary vendor churn as by any
      browser change, so no browser-driven story is attempted for either. Everything else goes
      through the logic below.</p>

      <h2 class="schema-h2">Step 2: for ADDED signals only &mdash; is this a confirmed rollback?</h2>
      <p>This is treated as the single most important, and hardest-won, classification the
      system can produce &mdash; a browser reversing a prior restriction, with the site picking
      the signal back up specifically because of that reversal is strong evidence of active,
      intentional fingerprinting, not incidental behavior. Because that's a strong claim, it
      requires <strong>both</strong> of two independent lines of evidence, not just one:</p>
      <ol>
        <li>Does this exact signal have prior loss history on this exact site (a previous
        ${badge('reactive_removal')} or ${badge('reactive_substitution')})? If not, rollback
        isn't possible for this signal -- skip straight to Step 3.</li>
        <li>If it does: Qwen is shown the ORIGINAL restriction's text and each candidate
        feature's text from the current year, side by side, and asked specifically whether the
        candidate reverses <em>that same</em> restriction -- not just "sounds like a rollback"
        in isolation.</li>
      </ol>
      <table class="schema-table">
        <thead><tr><th>Evidence found</th><th>Result</th></tr></thead>
        <tbody>
          <tr>
            <td>Confirmed reversal, and no competing additive story</td>
            <td>${badge('opportunity_granted')} &mdash; the site resumed a signal specifically
            because the browser reopened a door it had previously closed</td>
          </tr>
          <tr>
            <td>Confirmed reversal, but a strong additive match ALSO exists (competing stories) &mdash;
            or the verdict is uncertain rather than clearly confirmed</td>
            <td>${badge('look_into')} &mdash; partial or conflicting evidence, surfaced for a
            person to review rather than guessed at automatically</td>
          </tr>
          <tr>
            <td>No rollback evidence at all (or no prior loss history)</td>
            <td class="schema-none">falls through cleanly to Step 3</td>
          </tr>
        </tbody>
      </table>

      <h2 class="schema-h2">Step 3: general nature classification (everything not resolved above)</h2>
      <p>Qwen judges each remaining candidate feature as <strong>restrictive</strong> (removes/limits
      a capability), <strong>additive</strong> (introduces something new), or <strong>unknown</strong>
      &mdash; with required reasoning per candidate, so every match stays auditable the same way
      keyword matches were in the earlier version of this pipeline.</p>
      <table class="schema-table">
        <thead>
          <tr><th></th><th>Feature is restrictive</th><th>Feature is additive</th><th>Can't tell which</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>Signal removed</td>
            <td>${badge('reactive_removal')} &mdash; site stopped doing it because Chrome shut the door</td>
            <td class="schema-none">(no clean story)</td>
            <td>${badge('linked_uncertain')}</td>
          </tr>
          <tr>
            <td>Signal added</td>
            <td>${badge('compensatory_adoption')} &mdash; site substituted something else after Chrome
            took the original capability away for good</td>
            <td>${badge('opportunistic_adoption')} &mdash; site started using something new Chrome
            just made available</td>
            <td>${badge('linked_uncertain')}</td>
          </tr>
        </tbody>
      </table>
      <p>If a signal was removed <em>and</em> something else got added in that same year, that
      upgrades ${badge('reactive_removal')} to ${badge('reactive_substitution')} &mdash; it looks
      less like "the site just stopped" and more like "the site swapped one thing for another."</p>
      <p>One case is checked <em>before</em> the table above, for either direction: if the
      candidate features include BOTH a restrictive match AND an additive match for the same
      signal change &mdash; genuinely competing evidence, not just an ambiguous "unknown"
      &mdash; that's ${badge('mixed_evidence')}, surfaced explicitly rather than silently
      resolved by picking one side. This was found as a real gap during a full decision-tree
      audit: <code>OS platform string</code> added on coinbase.com in 2022 matched both
      <code>Sec-CH-UA-WoW64 Client Hint</code> (additive) and <code>User-Agent Reduction Phase 5</code>
      (restrictive) &mdash; the earlier version of this pipeline silently defaulted to the
      restrictive side without ever treating this as its own state.</p>
      <p>No matched feature at all, for either direction &rarr; ${badge('unlinked_change')}.</p>

      <h2 class="schema-h2">Quick real examples</h2>
      <ul class="schema-examples">
        <li>A signal lost in 2020 to a real Chrome restriction reappears in 2023, and Qwen
        confirms a 2023 feature explicitly reverses that same restriction, with no competing
        story &rarr; ${badge('opportunity_granted')}</li>
        <li>Same setup, but Qwen's verdict is "uncertain," or a genuinely additive feature is
        ALSO plausible that year &rarr; ${badge('look_into')}</li>
        <li>Chrome shrank the User-Agent string &rarr; a site started using Client Hints
        instead &rarr; ${badge('compensatory_adoption')}</li>
        <li>A site's fingerprinting script started using a brand-new Privacy Sandbox
        API &rarr; ${badge('opportunistic_adoption')}</li>
        <li>OS platform string added, matching both a restrictive UA-reduction feature AND an
        additive Client Hint feature in the same year, genuinely competing evidence &rarr;
        ${badge('mixed_evidence')}</li>
        <li><code>mixpanel</code> disappears then comes back two years later &rarr;
        ${badge('tracker_script')}, no browser-driven story attempted at all</li>
        <li>A signal changes but nothing in that year's Chrome features looks
        related &rarr; ${badge('unlinked_change')}</li>
      </ul>
    </div>
  `;
}


function renderChart(chart) {
  const ctx = document.getElementById('chart').getContext('2d');
  if (currentChart) currentChart.destroy();
  currentChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: chart.years,
      datasets: chart.datasets.map(ds => ({
        label: ds.label,
        data: ds.data,
        borderColor: ds.color,
        backgroundColor: ds.color,
        tension: 0.15,
        pointRadius: 4,
      })),
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      aspectRatio: 3,
      scales: {
        x: { title: { display: true, text: 'Year', color: '#8B90A0' },
             ticks: { color: '#8B90A0' }, grid: { color: '#2B303C' } },
        y: { title: { display: true, text: 'Signal changes', color: '#8B90A0' },
             ticks: { color: '#8B90A0', precision: 0 }, grid: { color: '#2B303C' } },
      },
      plugins: { legend: { labels: { color: '#E7E9EE', font: { family: 'IBM Plex Mono', size: 11 } } } },
    },
  });
}

const COLUMNS = [
  ['year', 'Year'], ['change_type', 'Change'], ['category', 'Category'],
  ['signal_name', 'Signal'], ['classification', 'Classification'],
  ['matched_features', 'Matched Features'], ['rollback_evidence', 'Rollback Evidence'],
];

function renderTable() {
  const head = document.getElementById('table-head');
  head.innerHTML = COLUMNS.map(([key, label]) =>
    `<th class="${sortState.col === key ? 'sorted' : ''}" onclick="onSort('${key}')">${label}</th>`
  ).join('');

  let rows = REPORT.domains[currentView].rows.slice();

  if (filterClass) rows = rows.filter(r => r.classification === filterClass);
  if (filterText) {
    const q = filterText.toLowerCase();
    rows = rows.filter(r =>
      (r.signal_name || '').toLowerCase().includes(q) ||
      (r.category || '').toLowerCase().includes(q) ||
      (r.classification || '').toLowerCase().includes(q) ||
      (r.matched_features || []).join(' ').toLowerCase().includes(q) ||
      (r.matched_reasoning || []).join(' ').toLowerCase().includes(q)
    );
  }

  rows.sort((a, b) => {
    let av = a[sortState.col], bv = b[sortState.col];
    if (Array.isArray(av)) av = av.length;
    if (Array.isArray(bv)) bv = bv.length;
    if (sortState.col === 'year') {
      av = av === null || av === undefined ? -Infinity : Number(av);
      bv = bv === null || bv === undefined ? -Infinity : Number(bv);
    } else {
      if (av === null || av === undefined) av = '';
      if (bv === null || bv === undefined) bv = '';
    }
    if (av < bv) return -1 * sortState.dir;
    if (av > bv) return 1 * sortState.dir;
    return 0;
  });

  const body = document.getElementById('table-body');
  if (rows.length === 0) {
    body.innerHTML = `<tr><td colspan="${COLUMNS.length}" class="empty">No rows match this filter.</td></tr>`;
    return;
  }
  body.innerHTML = rows.map(r => `
    <tr>
      <td>${r.year ?? ''}</td>
      <td class="change-${r.change_type}">${r.change_type || ''}</td>
      <td>${r.category || ''}</td>
      <td>${r.signal_name || ''}</td>
      <td><span class="badge" style="background:${colorFor(r.classification)}22; color:${colorFor(r.classification)}">${r.classification}</span></td>
      <td class="matched-list">${(r.matched_reasoning || []).join('<br>') || '\u2014'}</td>
      <td class="matched-list">${formatRollback(r.rollback_evidence)}</td>
    </tr>`).join('');
}

function formatRollback(evidence) {
  if (!evidence) return '\u2014';
  const original = evidence.original_restriction || {};
  const parts = [];
  if (original.feature_name) {
    parts.push(`Lost via "${original.feature_name}" (${original.lost_in_year ?? '?'})`);
  }
  if (evidence.confirmed_reversal) {
    parts.push(`Confirmed reversal: "${evidence.confirmed_reversal}"`);
  }
  if (evidence.confirmed_candidates && evidence.confirmed_candidates.length) {
    parts.push(`Confirmed candidate(s): ${evidence.confirmed_candidates.join(', ')}`);
  }
  if (evidence.uncertain_candidates && evidence.uncertain_candidates.length) {
    parts.push(`Uncertain candidate(s): ${evidence.uncertain_candidates.join(', ')}`);
  }
  if (evidence.competing_additive_match) {
    parts.push(`Competing additive match found`);
  }
  if (evidence.reasoning) {
    parts.push(evidence.reasoning);
  }
  return parts.join('<br>') || '\u2014';
}

function onSort(col) {
  if (sortState.col === col) sortState.dir *= -1;
  else { sortState.col = col; sortState.dir = 1; }
  renderTable();
}
function onFilterText(v) { filterText = v; renderTable(); }
function onFilterClass(v) { filterClass = v; renderTable(); }

const STABILITY_COLUMNS = [
  ['signal_name', 'Signal'], ['category', 'Category'],
  ['website_score', 'Website Persistence'], ['website_longest_run_days', 'Longest Run (days)'],
  ['browser_score', 'Browser Stability'], ['browser_longest_gap_days', 'Longest Gap (days)'],
  ['browser_touch_count', 'Chrome Touches'],
];

function renderStabilityTable(rows) {
  const head = document.getElementById('stability-table-head');
  head.innerHTML = STABILITY_COLUMNS.map(([key, label]) =>
    `<th class="${stabilitySortState.col === key ? 'sorted' : ''}" onclick="onStabilitySort('${key}')">${label}</th>`
  ).join('');

  const sorted = rows.slice().sort((a, b) => {
    let av = a[stabilitySortState.col], bv = b[stabilitySortState.col];
    if (av === null || av === undefined) av = -Infinity;
    if (bv === null || bv === undefined) bv = -Infinity;
    if (av < bv) return -1 * stabilitySortState.dir;
    if (av > bv) return 1 * stabilitySortState.dir;
    return 0;
  });

  const body = document.getElementById('stability-table-body');
  if (sorted.length === 0) {
    body.innerHTML = `<tr><td colspan="${STABILITY_COLUMNS.length}" class="empty">No signals found.</td></tr>`;
    return;
  }
  body.innerHTML = sorted.map(r => `
    <tr>
      <td>${r.signal_name || ''}</td>
      <td><span class="badge" style="background:${(SIGNAL_CATEGORY_COLORS[r.category]||'#4A4F5C')}22; color:${SIGNAL_CATEGORY_COLORS[r.category]||'#4A4F5C'}">${r.category || ''}</span></td>
      <td>${r.website_score ?? '\u2014'}</td>
      <td>${r.website_longest_run_days ?? '\u2014'}</td>
      <td>${r.browser_score ?? '\u2014'}</td>
      <td>${r.browser_longest_gap_days ?? '\u2014'}</td>
      <td>${r.browser_touch_count ?? '\u2014'}</td>
    </tr>`).join('');
}

function onStabilitySort(col) {
  if (stabilitySortState.col === col) stabilitySortState.dir *= -1;
  else { stabilitySortState.col = col; stabilitySortState.dir = -1; }
  renderStabilityTable(REPORT.stability[currentView].rows);
}

renderNav();
renderContent();
</script>
</body>
</html>
"""


def main():
    parser = argparse.ArgumentParser(
        description="Generate a multi-domain HTML dashboard from chrome_signal_evolution.py outputs."
    )
    parser.add_argument("files", nargs="*", help="Path(s) to evolution_<domain>_tree.json files")
    parser.add_argument("--dir", default=None,
                         help="Directory to auto-discover evolution_*.json files in "
                              "(used instead of / in addition to explicit file paths)")
    parser.add_argument("-o", "--out", default="report.html",
                         help="Output HTML path (default: report.html)")
    args = parser.parse_args()

    paths = [Path(f) for f in args.files]
    if args.dir:
        dir_path = Path(args.dir)
        if not dir_path.is_dir():
            print(f"Error: '{args.dir}' is not a directory.", file=sys.stderr)
            sys.exit(1)
        found = sorted(dir_path.glob("*.json"))
        print(f"Scanning '{args.dir}': found {len(found)} .json file(s).", file=sys.stderr)
        paths += found

    if not paths:
        print("Error: no input files given. Pass file paths and/or --dir.", file=sys.stderr)
        sys.exit(1)

    report = {}
    stability_report = {}
    domain_sources = {}
    for path in paths:
        if not path.exists():
            print(f"Warning: file not found, skipping: {path}", file=sys.stderr)
            continue
        kind, data = load_file(path)
        if kind is None:
            continue
        domain = data.get("domain", path.stem)

        if kind == "evolution":
            if domain in report:
                print(f"  Note: '{domain}' evolution data already loaded from "
                      f"{domain_sources.get(('evolution', domain))} -- overwriting with "
                      f"{path} (using the later file).", file=sys.stderr)
            domain_sources[("evolution", domain)] = path
            report[domain] = {
                "start_year": data.get("start_year"),
                "end_year": data.get("end_year"),
                "rows": build_rows(data),
                "chart": build_chart_series(data),
            }
            print(f"  Loaded {domain} (evolution) from {path}: "
                  f"{len(report[domain]['rows'])} row(s)", file=sys.stderr)

        elif kind == "stability":
            if domain in stability_report:
                print(f"  Note: '{domain}' stability data already loaded from "
                      f"{domain_sources.get(('stability', domain))} -- overwriting with "
                      f"{path} (using the later file).", file=sys.stderr)
            domain_sources[("stability", domain)] = path
            stability_report[domain] = build_stability_data(data)
            print(f"  Loaded {domain} (stability) from {path}: "
                  f"{len(stability_report[domain]['rows'])} signal(s)", file=sys.stderr)

    if not report:
        print("Error: no valid evolution files loaded.", file=sys.stderr)
        sys.exit(1)

    cross_site = build_unlinked_matrix(report)
    print(f"\nCross-site: {len(cross_site['rows'])} distinct unlinked signal(s) "
          f"across {len(cross_site['domains'])} domain(s).", file=sys.stderr)
    if stability_report:
        missing_stability = set(report) - set(stability_report)
        if missing_stability:
            print(f"  Note: no stability data for: {', '.join(sorted(missing_stability))} "
                  f"-- their Stability sub-tab will show a message instead of a chart.",
                  file=sys.stderr)

    payload = {"domains": report, "cross_site": cross_site, "stability": stability_report}
    html = HTML_TEMPLATE.replace("__REPORT_DATA__", json.dumps(payload))
    with open(args.out, "w", encoding="utf-8") as f:
        f.write(html)

    print(f"Wrote {args.out} ({len(report)} domain(s))")


if __name__ == "__main__":
    main()