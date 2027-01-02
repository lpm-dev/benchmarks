#!/usr/bin/env node

/**
 * Aggregate compact per-cell benchmark artifacts into:
 * - suites/<run-id>/REPORT.md
 * - suites/<run-id>/summary.json
 * - suites/<run-id>/versions.json
 * - suites/<run-id>/runs/<cell>/{summary.json,summary.md,plan.json,cell-meta.json}
 * - history/timeseries.jsonl (append-only)
 * - LATEST.md + LATEST_VERSIONS.json + README.md (index of suites)
 * - Optional GitHub Actions step summary (--step-summary) with >15% regression flags
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));

const FIXTURES = [
  { id: 't3-install', label: 'T3 App (25 direct deps)' },
  { id: 'peer-heavy-storybook', label: 'Peer-Heavy Storybook + Radix (62 direct deps)' },
  { id: 'create-t3-turbo', label: 'Monorepo create-t3-turbo (14 workspace packages + catalogs)' },
];

const MODES = [
  { id: 'default', label: 'Product defaults (no --min-release-age)' },
  { id: 'mra-1d', label: 'min-release-age 1d (strict)' },
  { id: 'mra-3d', label: 'min-release-age 3d (strict)' },
  { id: 'mra-7d', label: 'min-release-age 7d (strict)' },
];

const ALL_MANAGERS = [
  { id: 'lpm', label: 'LPM (nightly)' },
  { id: 'lpm-hoisted', label: 'LPM (hoisted)', optIn: true },
  { id: 'lpm-global', label: 'LPM (global)', optIn: true },
  { id: 'lpm-stable', label: 'LPM (stable)' },
  { id: 'bun', label: 'Bun' },
  { id: 'pnpm', label: 'pnpm 12' },
  { id: 'pnpm13', label: 'pnpm 13 (global)' },
  { id: 'npm', label: 'npm' },
  { id: 'nub', label: 'Nub' },
  { id: 'deno', label: 'Deno' },
  { id: 'vlt', label: 'vlt' },
  { id: 'upm', label: 'UPM' },
  { id: 'yarn', label: 'Yarn 6' },
  { id: 'aube', label: 'Aube' },
];

const STATE_COLUMNS = [
  { id: 'first-install', label: 'First install' },
  { id: 'fresh-checkout-warm-cache', label: 'Fresh / warm' },
  { id: 'stale-cache-warm', label: 'Stale cache (2h)' },
  { id: 'expired-metadata-warm', label: 'Expired meta' },
  { id: 'ci-cold-cache', label: 'CI cold' },
  { id: 'ci-warm-cache', label: 'CI warm' },
  { id: 'installed-cache-gone', label: 'Installed / cache gone' },
  { id: 'up-to-date', label: 'Up to date' },
];

const REGRESSION_PCT_THRESHOLD = 15;
const REGRESSION_MIN_WALL_DELTA_MS = 25;
const REGRESSION_MIN_RSS_DELTA_MIB = 5;

const SECRET_PATTERNS = [
  /\bgh[opsu]_[A-Za-z0-9]{20,}\b/,
  /\bgithub_pat_[A-Za-z0-9_]{20,}\b/,
  /\blpm_[A-Za-z0-9_-]{20,}\b/,
];

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    const map = {
      '--input': 'input',
      '--versions': 'versions',
      '--results-dir': 'resultsDir',
      '--run-id': 'runId',
      '--run-kind': 'runKind',
      '--workflow-url': 'workflowUrl',
      '--step-summary': 'stepSummary',
    };
    const key = map[arg];
    if (!key || argv[i + 1] === undefined) {
      throw new Error(`Unknown or incomplete argument: ${arg}`);
    }
    out[key] = argv[i + 1];
    i += 1;
  }
  return out;
}

function readJsonIfExists(filePath) {
  if (!filePath || !fs.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return null;
  }
}

function fmtNum(n, decimals = 1) {
  if (!Number.isFinite(n)) return 'n/a';
  const rounded = Number(n.toFixed(decimals));
  return rounded.toLocaleString('en-US', {
    minimumFractionDigits: Number.isInteger(rounded) ? 0 : 1,
    maximumFractionDigits: decimals,
  });
}

function fmtMiB(bytes) {
  if (!Number.isFinite(bytes)) return 'n/a';
  return fmtNum(bytes / 1024 / 1024, 1);
}

function fmtInt(n) {
  if (!Number.isFinite(n)) return 'n/a';
  return Math.round(n).toLocaleString('en-US');
}

function fmtPctChange(oldVal, newVal) {
  if (!Number.isFinite(oldVal) || !Number.isFinite(newVal) || oldVal === 0) return 'n/a';
  const pct = ((newVal - oldVal) / oldVal) * 100;
  const sign = pct > 0 ? '+' : '';
  return `${sign}${pct.toFixed(1)}%`;
}

function medianOf(values) {
  const sorted = values.filter(Number.isFinite).sort((a, b) => a - b);
  if (!sorted.length) return null;
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

function discoverCells(inputDir) {
  const cells = new Map();
  if (!fs.existsSync(inputDir)) return cells;

  const inspectDir = (dir) => {
    const summaryPath = path.join(dir, 'summary.json');
    const planPath = path.join(dir, 'plan.json');
    if (fs.existsSync(summaryPath) && fs.existsSync(planPath)) {
      const meta = readJsonIfExists(path.join(dir, 'cell-meta.json'));
      const baseName = path.basename(dir).replace(/^compact-/, '');
      const cellId = meta?.cell_id ?? baseName;
      const summary = readJsonIfExists(summaryPath);
      const plan = readJsonIfExists(planPath);
      const timingSummary = readJsonIfExists(path.join(dir, 'timing-summary.json'));
      if (summary && plan) {
        cells.set(cellId, {
          cellId,
          dir,
          plan,
          summary,
          timingSummary,
          meta,
          byScenario: new Map(summary.map((s) => [s.scenario, s])),
        });
      }
      return;
    }
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      if (ent.isDirectory()) inspectDir(path.join(dir, ent.name));
    }
  };

  inspectDir(inputDir);
  return cells;
}

function readTimeseries(timeseriesPath) {
  if (!fs.existsSync(timeseriesPath)) return [];
  const rows = [];
  for (const line of fs.readFileSync(timeseriesPath, 'utf8').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    try {
      rows.push(JSON.parse(trimmed));
    } catch {
      // Ignore malformed line
    }
  }
  return rows;
}

function loadPreviousSuite(resultsDir, currentRunId) {
  const suitesDir = path.join(resultsDir, 'suites');
  if (!fs.existsSync(suitesDir)) return null;
  const entries = fs
    .readdirSync(suitesDir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && e.name !== currentRunId)
    .map((e) => e.name)
    .sort()
    .reverse();

  for (const runId of entries) {
    const suiteSummary = readJsonIfExists(path.join(suitesDir, runId, 'summary.json'));
    if (suiteSummary?.cells && Object.keys(suiteSummary.cells).length > 0) {
      return { runId, data: suiteSummary };
    }
  }
  return null;
}

function rollingBaselineFor(historyRows, fixtureId, policyId, scenarioId, managerId, limit = 5) {
  const matching = historyRows.filter(
    (r) =>
      r.fixture === fixtureId &&
      r.policy === policyId &&
      r.scenario === scenarioId &&
      r.manager === managerId &&
      r.successful_samples > 0,
  );
  // Keep latest entry per run_id, take last `limit` runs
  const byRun = new Map();
  for (const row of matching) {
    byRun.set(row.run_id, row);
  }
  const recent = [...byRun.values()].slice(-limit);
  if (recent.length === 0) return null;
  return {
    runs: recent.length,
    wall_ms: medianOf(recent.map((r) => r.wall_ms_median)),
    rss_bytes: medianOf(recent.map((r) => r.rss_bytes_median)),
  };
}

function formatMetricCell(run, scenarioId, managerId, metricKind, isMraMode) {
  const s = run.byScenario.get(scenarioId);
  if (!s) return '—';
  const m = s.managers?.[managerId];
  if (!m) {
    return isMraMode ? 'N/A (no flag)' : '—';
  }
  const attempts = run.plan.samples ?? 5;
  if (!m.successful_samples) {
    return (m.unsupported_samples ?? 0) > 0 ? 'Unsupported' : 'Blocked';
  }
  const suffix = m.successful_samples < attempts ? ` (${m.successful_samples}/${attempts})` : '';
  if (metricKind === 'wall') return `${fmtNum(m.wall_ms?.median, 1)}${suffix}`;
  if (metricKind === 'rss') return `${fmtMiB(m.max_rss_bytes?.median)}${suffix}`;
  if (metricKind === 'entries') return `${fmtInt(m.node_modules_entries?.median)}${suffix}`;
  return 'n/a';
}

function managersForRun(run) {
  const present = new Set(run?.plan?.managers ?? []);
  return ALL_MANAGERS.filter((mgr) => !mgr.optIn || present.has(mgr.id));
}

function renderMatrixTable(run, metricKind, isMraMode) {
  const header = ['Manager', ...STATE_COLUMNS.map((c) => c.label)];
  const sep = ['---', ...STATE_COLUMNS.map(() => '---:')];
  const lines = [`| ${header.join(' | ')} |`, `| ${sep.join(' | ')} |`];
  for (const mgr of managersForRun(run)) {
    const cells = STATE_COLUMNS.map((c) => formatMetricCell(run, c.id, mgr.id, metricKind, isMraMode));
    lines.push(`| ${mgr.label} | ${cells.join(' | ')} |`);
  }
  return lines.join('\n');
}

function renderMraOverviewTable(cells, fixtureId) {
  const runs = Object.fromEntries(MODES.map((m) => [m.id, cells.get(`${fixtureId}-${m.id}`)]));
  const completedCount = Object.values(runs).filter(Boolean).length;
  if (completedCount <= 1) return '';
  const present = new Set(Object.values(runs).flatMap((r) => r?.plan?.managers ?? []));
  const lines = [
    '| Manager | Default (ms / MiB) | 1d strict (ms / MiB) | 3d strict (ms / MiB) | 7d strict (ms / MiB) |',
    '| --- | ---: | ---: | ---: | ---: |',
  ];
  for (const mgr of ALL_MANAGERS.filter((m) => !m.optIn || present.has(m.id))) {
    const rowCells = MODES.map((mode) => {
      const r = runs[mode.id];
      if (!r) return '—';
      const s = r.byScenario.get('first-install');
      const m = s?.managers?.[mgr.id];
      if (!m) return mode.id === 'default' ? '—' : 'N/A (no flag)';
      if (!m.successful_samples) return 'Blocked';
      return `${fmtNum(m.wall_ms?.median, 1)} ms / ${fmtMiB(m.max_rss_bytes?.median)} MiB`;
    });
    lines.push(`| ${mgr.label} | ${rowCells.join(' | ')} |`);
  }
  return lines.join('\n');
}

function detectRegressions(cells, prevSuite, historyRows) {
  const alerts = [];
  for (const fixture of FIXTURES) {
    for (const mode of MODES) {
      const cellId = `${fixture.id}-${mode.id}`;
      const run = cells.get(cellId);
      if (!run) continue;
      const prevCell = prevSuite?.data?.cells?.[cellId];

      for (const col of STATE_COLUMNS) {
        const sc = run.byScenario.get(col.id);
        const curLpm = sc?.managers?.lpm;
        if (!curLpm?.successful_samples) continue;

        const curWall = curLpm.wall_ms?.median;
        const curRss = curLpm.max_rss_bytes?.median;
        const prevLpm = prevCell?.scenarios?.[col.id]?.managers?.lpm;
        const rolling = rollingBaselineFor(historyRows, fixture.id, mode.id, col.id, 'lpm', 5);

        const check = (metric, curVal, refVal, refLabel, minAbsDelta, unitFmt) => {
          if (!Number.isFinite(curVal) || !Number.isFinite(refVal) || refVal <= 0) return;
          const pct = ((curVal - refVal) / refVal) * 100;
          const absDelta = curVal - refVal;
          if (pct > REGRESSION_PCT_THRESHOLD && absDelta >= minAbsDelta) {
            alerts.push({
              fixture: fixture.id,
              fixture_label: fixture.label,
              policy: mode.id,
              scenario: col.id,
              scenario_label: col.label,
              metric,
              baseline: refLabel,
              previous_value: refVal,
              current_value: curVal,
              pct_change: Number(pct.toFixed(1)),
              formatted: `${unitFmt(refVal)} → ${unitFmt(curVal)} (+${pct.toFixed(1)}%)`,
            });
          }
        };

        if (prevLpm) {
          check('wall_ms', curWall, prevLpm.wall_ms_median, `prev (${prevSuite.runId})`, REGRESSION_MIN_WALL_DELTA_MS, (v) => `${fmtNum(v, 1)} ms`);
          check('rss_mib', curRss / 1048576, prevLpm.rss_bytes_median / 1048576, `prev (${prevSuite.runId})`, REGRESSION_MIN_RSS_DELTA_MIB, (v) => `${fmtNum(v, 1)} MiB`);
        }
        if (rolling && rolling.runs >= 2) {
          check('wall_ms', curWall, rolling.wall_ms, `rolling ${rolling.runs}-run median`, REGRESSION_MIN_WALL_DELTA_MS, (v) => `${fmtNum(v, 1)} ms`);
          check('rss_mib', curRss / 1048576, rolling.rss_bytes / 1048576, `rolling ${rolling.runs}-run median`, REGRESSION_MIN_RSS_DELTA_MIB, (v) => `${fmtNum(v, 1)} MiB`);
        }
      }
    }
  }
  return alerts;
}

function buildCompactSuiteSummary({ runId, runKind, generatedAt, versions, cells, regressions, workflowUrl }) {
  const compactCells = {};
  for (const [cellId, run] of cells.entries()) {
    const scenarios = {};
    for (const s of run.summary) {
      const managers = {};
      for (const [mgrId, m] of Object.entries(s.managers ?? {})) {
        managers[mgrId] = {
          successful_samples: m.successful_samples ?? 0,
          unsupported_samples: m.unsupported_samples ?? 0,
          wall_ms_median: m.wall_ms?.median ?? null,
          wall_ms_p95: m.wall_ms?.p95 ?? null,
          rss_bytes_median: m.max_rss_bytes?.median ?? null,
          rss_bytes_p95: m.max_rss_bytes?.p95 ?? null,
          node_modules_entries_median: m.node_modules_entries?.median ?? null,
        };
      }
      scenarios[s.scenario] = { managers };
    }
    compactCells[cellId] = {
      fixture: run.meta?.fixture ?? cellId.replace(/-(default|mra-\d+d)$/, ''),
      policy: run.meta?.policy ?? (cellId.match(/(default|mra-\d+d)$/)?.[1] ?? 'default'),
      samples: run.plan.samples,
      elapsed_minutes: run.meta?.elapsed_minutes ?? null,
      platform: run.plan.platform,
      os_release: run.plan.os_release,
      cpu: run.plan.cpu,
      work_filesystem: run.plan.work_filesystem,
      node: run.plan.node,
      preflight: run.meta?.preflight ?? null,
      scenarios,
    };
  }

  return {
    run_id: runId,
    run_kind: runKind,
    generated_at: generatedAt,
    workflow_url: workflowUrl || null,
    completed_cells: cells.size,
    versions: versions?.managers
      ? Object.fromEntries(Object.entries(versions.managers).map(([k, v]) => [k, v.version]))
      : {},
    regression_count: regressions.length,
    regressions,
    cells: compactCells,
  };
}

function buildTimeseriesEntries(compactSuite) {
  const entries = [];
  for (const [cellId, cell] of Object.entries(compactSuite.cells)) {
    for (const [scenarioId, sc] of Object.entries(cell.scenarios)) {
      for (const [mgrId, m] of Object.entries(sc.managers)) {
        entries.push({
          run_id: compactSuite.run_id,
          run_kind: compactSuite.run_kind,
          generated_at: compactSuite.generated_at,
          cell_id: cellId,
          fixture: cell.fixture,
          policy: cell.policy,
          scenario: scenarioId,
          manager: mgrId,
          manager_version: compactSuite.versions[mgrId] ?? null,
          lpm_nightly_version: compactSuite.versions.lpm ?? null,
          lpm_stable_version: compactSuite.versions['lpm-stable'] ?? null,
          samples: cell.samples,
          successful_samples: m.successful_samples,
          unsupported_samples: m.unsupported_samples,
          wall_ms_median: m.wall_ms_median,
          wall_ms_p95: m.wall_ms_p95,
          rss_bytes_median: m.rss_bytes_median,
          rss_bytes_p95: m.rss_bytes_p95,
          node_modules_entries_median: m.node_modules_entries_median,
          cpu: cell.cpu ?? null,
        });
      }
    }
  }
  return entries;
}

function runCredentialScan(targetDir) {
  let filesScanned = 0;
  const matchedFiles = [];
  const walk = (dir) => {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      if (ent.isSymbolicLink()) continue;
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) {
        walk(full);
      } else if (ent.isFile()) {
        filesScanned += 1;
        try {
          const text = fs.readFileSync(full, 'utf8');
          if (SECRET_PATTERNS.some((re) => re.test(text))) {
            matchedFiles.push(path.relative(targetDir, full));
          }
        } catch {
          // Skip binary/unreadable
        }
      }
    }
  };
  walk(targetDir);
  return {
    scanned_at: new Date().toISOString(),
    files_scanned: filesScanned,
    matches: matchedFiles.length,
    matched_files: matchedFiles,
  };
}

function renderExecutiveSummary({ runId, runKind, generatedAt, cells, prevSuite, historyRows, regressions, versions, workflowUrl }) {
  const out = [];
  out.push(`# LPM Package Manager Benchmarks — ${runId}`);
  out.push('');
  out.push(`Generated at \`${generatedAt}\` · Mode: **${runKind}** · Runner: \`ubuntu-24.04-arm\` (Linux arm64, ext4)` + (workflowUrl ? ` · [Workflow run](${workflowUrl})` : ''));
  out.push('');

  const lpmNightly = versions?.managers?.lpm?.version ?? 'unknown';
  const lpmStable = versions?.managers?.['lpm-stable']?.version ?? 'unknown';
  out.push(`- Completed cells: **${cells.size}**`);
  out.push(`- LPM Nightly: \`${lpmNightly}\` · LPM Stable: \`${lpmStable}\``);
  out.push(`- Managers: **12** on \`default\` (\`lpm\`, \`lpm-stable\`, \`bun\`, \`pnpm\`, \`pnpm13\` [global virtual store], \`npm\`, \`nub\`, \`deno\`, \`vlt\`, \`upm\`, \`yarn\`, \`aube\` [\`trustPolicy=off\`]); **11 MRA-capable** on \`1d\`/\`3d\`/\`7d\` (\`vlt\` marked \`N/A\`).`);
  out.push('');

  if (regressions.length > 0) {
    out.push(`> [!WARNING]`);
    out.push(`> **${regressions.length} potential LPM Nightly regression(s) >${REGRESSION_PCT_THRESHOLD}% detected:**`);
    out.push('');
    out.push('| Fixture | Policy | State | Metric | Baseline | Change |');
    out.push('| --- | --- | --- | --- | --- | ---: |');
    for (const r of regressions) {
      out.push(`| ${r.fixture} | ${r.policy} | ${r.scenario_label} | ${r.metric} | ${r.baseline} | **${r.formatted}** |`);
    }
    out.push('');
  } else if (prevSuite) {
    out.push(`> No LPM Nightly regressions >${REGRESSION_PCT_THRESHOLD}% vs. previous run (\`${prevSuite.runId}\`) or rolling median.`);
    out.push('');
  }

  out.push('## Head-to-Head Summary (Product Defaults)');
  out.push('');
  for (const fixture of FIXTURES) {
    const run = cells.get(`${fixture.id}-default`);
    if (!run) continue;
    const prevCell = prevSuite?.data?.cells?.[`${fixture.id}-default`];
    const prevLabel = prevSuite ? prevSuite.runId : 'prev';

    const hasOptInLpm = (run.plan?.managers ?? []).some(
      (id) => id === 'lpm-hoisted' || id === 'lpm-global',
    );
    out.push(`### ${fixture.label}`);
    out.push('');
    if (hasOptInLpm) {
      out.push(`| State | LPM linked (ms / vs ${prevLabel}) | LPM hoisted (ms) | LPM global (ms) | Bun (ms) | pnpm 12 (ms) | Linked / Bun | Hoisted / Bun | Global / Bun |`);
      out.push('| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |');
    } else {
      out.push(`| State | LPM nightly (ms / vs ${prevLabel}) | LPM stable (ms) | Bun (ms) | pnpm 12 (ms) | pnpm 13 global (ms) | Aube (ms) | Nightly / Bun | Nightly / pnpm13 |`);
      out.push('| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |');
    }

    for (const col of STATE_COLUMNS) {
      const sc = run.byScenario.get(col.id);
      if (!sc) continue;
      const w = (id) => {
        const m = sc.managers?.[id];
        if (!m?.successful_samples) return null;
        return m.wall_ms?.median ?? null;
      };
      const fmtW = (id) => {
        const m = sc.managers?.[id];
        if (!m) return '—';
        if (!m.successful_samples) return (m.unsupported_samples ?? 0) > 0 ? 'Unsup.' : 'Blocked';
        return fmtNum(m.wall_ms?.median, 1);
      };

      const lpmW = w('lpm');
      const prevLpmW = prevCell?.scenarios?.[col.id]?.managers?.lpm?.wall_ms_median;
      const rolling = rollingBaselineFor(historyRows, fixture.id, 'default', col.id, 'lpm', 5);
      const deltaStr = Number.isFinite(prevLpmW)
        ? ` (${fmtPctChange(prevLpmW, lpmW)})`
        : rolling && Number.isFinite(rolling.wall_ms)
          ? ` (${fmtPctChange(rolling.wall_ms, lpmW)} roll)`
          : '';
      const bunW = w('bun');
      const vsBun = Number.isFinite(lpmW) && Number.isFinite(bunW) && bunW > 0 ? `${(lpmW / bunW).toFixed(2)}×` : 'n/a';
      if (hasOptInLpm) {
        const hoistedW = w('lpm-hoisted');
        const globalW = w('lpm-global');
        const hoistedVsBun = Number.isFinite(hoistedW) && Number.isFinite(bunW) && bunW > 0 ? `${(hoistedW / bunW).toFixed(2)}×` : 'n/a';
        const globalVsBun = Number.isFinite(globalW) && Number.isFinite(bunW) && bunW > 0 ? `${(globalW / bunW).toFixed(2)}×` : 'n/a';
        out.push(
          `| ${col.label} | ${fmtW('lpm')}${deltaStr} | ${fmtW('lpm-hoisted')} | ${fmtW('lpm-global')} | ${fmtW('bun')} | ${fmtW('pnpm')} | ${vsBun} | ${hoistedVsBun} | ${globalVsBun} |`,
        );
      } else {
        const pnpm13W = w('pnpm13');
        const vsPnpm13 = Number.isFinite(lpmW) && Number.isFinite(pnpm13W) && pnpm13W > 0 ? `${(lpmW / pnpm13W).toFixed(2)}×` : 'n/a';
        out.push(
          `| ${col.label} | ${fmtW('lpm')}${deltaStr} | ${fmtW('lpm-stable')} | ${fmtW('bun')} | ${fmtW('pnpm')} | ${fmtW('pnpm13')} | ${fmtW('aube')} | ${vsBun} | ${vsPnpm13} |`,
        );
      }
    }
    out.push('');
  }

  return out;
}

function renderFullReport(ctx) {
  const { cells, versions, credScan } = ctx;
  const out = renderExecutiveSummary(ctx);

  // Host & Network summary
  const firstRun = [...cells.values()][0];
  if (firstRun) {
    out.push('---');
    out.push('');
    out.push('## Environment & Network Preflight');
    out.push('');
    out.push(
      `- Host: \`${firstRun.plan.platform}\`, kernel \`${firstRun.plan.os_release}\`, CPU \`${firstRun.plan.cpu}\`, RAM ${fmtMiB(firstRun.plan.total_memory_bytes)} MiB, filesystem \`${firstRun.plan.work_filesystem ?? 'unknown'}\``,
    );
    out.push(`- Node: \`${firstRun.plan.node}\` · Samples per cell: **${firstRun.plan.samples}** (+ ${firstRun.plan.timing_samples} LPM timing diagnostics)`);
    out.push('');
    const preflightRows = [...cells.values()].filter((c) => c.meta?.preflight?.probes?.length);
    if (preflightRows.length > 0) {
      out.push('| Cell | Elapsed (min) | next-16.1.0.tgz (Mbps) | drizzle-orm-0.41.0.tgz (Mbps) |');
      out.push('| --- | ---: | ---: | ---: |');
      for (const c of preflightRows) {
        const p0 = c.meta.preflight.probes[0];
        const p1 = c.meta.preflight.probes[1];
        out.push(
          `| ${c.cellId} | ${fmtNum(c.meta.elapsed_minutes, 1)} | ${p0?.speed_mbps ?? 'n/a'} | ${p1?.speed_mbps ?? 'n/a'} |`,
        );
      }
      out.push('');
    }
  }

  // Per-fixture detailed tables
  for (const fixture of FIXTURES) {
    const hasAny = MODES.some((m) => cells.has(`${fixture.id}-${m.id}`));
    if (!hasAny) continue;

    out.push('---');
    out.push('');
    out.push(`## ${fixture.label}`);
    out.push('');

    const overview = renderMraOverviewTable(cells, fixture.id);
    if (overview) {
      out.push('### First-install cooldown comparison (default vs 1d / 3d / 7d strict)');
      out.push('');
      out.push(overview);
      out.push('');
    }

    for (const mode of MODES) {
      const cellId = `${fixture.id}-${mode.id}`;
      const run = cells.get(cellId);
      if (!run) continue;

      const isMra = mode.id !== 'default';
      out.push(`### ${mode.label}`);
      out.push('');
      out.push('**Median wall time (ms)**');
      out.push('');
      out.push(renderMatrixTable(run, 'wall', isMra));
      out.push('');
      out.push('**Median peak RSS (MiB)**');
      out.push('');
      out.push(renderMatrixTable(run, 'rss', isMra));
      out.push('');
      if (mode.id === 'default') {
        out.push('**Median `node_modules` entries (lstat, symlinks not followed)**');
        out.push('');
        out.push(renderMatrixTable(run, 'entries', false));
        out.push('');
      }
      out.push(`_Artifacts: [summary.md](runs/${cellId}/summary.md) · [summary.json](runs/${cellId}/summary.json) · [plan.json](runs/${cellId}/plan.json)_`);
      out.push('');
    }
  }

  // Tool versions & fingerprints
  out.push('---');
  out.push('');
  out.push('## Tool Versions & Fixture Fingerprints');
  out.push('');
  const infoSource =
    [...cells.values()].find((c) => c.cellId.endsWith('-default'))?.plan?.manager_info ??
    firstRun?.plan?.manager_info;
  if (infoSource) {
    out.push('| Manager | Pinned release | Reported `--version` | Binary SHA-256 |');
    out.push('| --- | --- | --- | --- |');
    for (const mgr of ALL_MANAGERS) {
      const entry = infoSource[mgr.id];
      const pinned = versions?.managers?.[mgr.id]?.version ?? '—';
      if (!entry) continue;
      const ver = String(entry.version ?? '').split('\n')[0];
      out.push(`| ${mgr.label} | \`${pinned}\` | ${ver} | \`${(entry.binary_sha256 ?? '').slice(0, 16)}…\` |`);
    }
    out.push('');
  }

  const seenFixtures = new Set();
  for (const fixture of FIXTURES) {
    const run = [...cells.values()].find((c) => c.cellId.startsWith(`${fixture.id}-`));
    if (!run || seenFixtures.has(fixture.id)) continue;
    seenFixtures.add(fixture.id);
    const fh = run.plan.fixture;
    if (!fh) continue;
    out.push(
      `- **${fixture.id}**: \`package.json\` SHA-256 \`${fh.package_json_sha256}\`, tree SHA-256 \`${fh.fixture_tree_sha256}\`` +
        (fh.workspace_packages?.length ? `, ${fh.workspace_packages.length} workspace members` : ''),
    );
  }
  out.push('');

  if (credScan) {
    out.push(`### Credential scan`);
    out.push('');
    out.push(`Scanned ${credScan.files_scanned} files: **${credScan.matches} token matches** (must be 0).`);
    out.push('');
  }

  return `${out.join('\n')}\n`;
}

function updateResultsIndex(resultsDir) {
  const suitesDir = path.join(resultsDir, 'suites');
  if (!fs.existsSync(suitesDir)) return;
  const suiteIds = fs
    .readdirSync(suitesDir, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .sort()
    .reverse();

  const lines = [
    '# LPM Benchmark Results Archive',
    '',
    'Automated Linux arm64 (`ubuntu-24.04-arm`) package manager benchmark snapshots.',
    '',
    '- Latest report: **[LATEST.md](LATEST.md)**',
    '- Latest pinned versions: **[LATEST_VERSIONS.json](LATEST_VERSIONS.json)**',
    '- Append-only timeseries: **[history/timeseries.jsonl](history/timeseries.jsonl)**',
    '',
    '## Suite History',
    '',
    '| Run ID | Mode | Cells | LPM Nightly | LPM Stable | Regressions | Report |',
    '| --- | --- | ---: | --- | --- | ---: | --- |',
  ];

  for (const id of suiteIds) {
    const s = readJsonIfExists(path.join(suitesDir, id, 'summary.json'));
    if (!s) continue;
    lines.push(
      `| \`${id}\` | ${s.run_kind ?? '—'} | ${s.completed_cells ?? 0} | \`${s.versions?.lpm ?? '—'}\` | \`${s.versions?.['lpm-stable'] ?? '—'}\` | ${s.regression_count ?? 0} | [REPORT.md](suites/${id}/REPORT.md) |`,
    );
  }
  lines.push('');
  fs.writeFileSync(path.join(resultsDir, 'README.md'), `${lines.join('\n')}\n`);
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.input || !args.resultsDir) {
    console.error(
      'Usage: node scripts/generate-report.mjs --input <cells-dir> --results-dir <results-branch-dir> [--versions versions.json] [--run-id YYYY-MM-DD-HHMM] [--run-kind weekly|daily|manual] [--workflow-url URL] [--step-summary PATH]',
    );
    process.exit(1);
  }

  const inputDir = path.resolve(args.input);
  const resultsDir = path.resolve(args.resultsDir);
  const generatedAt = new Date().toISOString();
  const runId = args.runId ?? generatedAt.slice(0, 10);
  const runKind = args.runKind ?? 'manual';
  const versions = readJsonIfExists(args.versions ? path.resolve(args.versions) : null);

  const cells = discoverCells(inputDir);
  if (cells.size === 0) {
    throw new Error(`No completed benchmark cells found under ${inputDir}`);
  }

  fs.mkdirSync(path.join(resultsDir, 'suites', runId, 'runs'), { recursive: true });
  fs.mkdirSync(path.join(resultsDir, 'history'), { recursive: true });

  const timeseriesPath = path.join(resultsDir, 'history', 'timeseries.jsonl');
  const historyRows = readTimeseries(timeseriesPath);
  const prevSuite = loadPreviousSuite(resultsDir, runId);
  const regressions = detectRegressions(cells, prevSuite, historyRows);

  // Copy compact per-cell outputs into suites/<runId>/runs/<cellId>/
  const suiteOutDir = path.join(resultsDir, 'suites', runId);
  for (const [cellId, run] of cells.entries()) {
    const dest = path.join(suiteOutDir, 'runs', cellId);
    fs.mkdirSync(dest, { recursive: true });
    for (const file of ['summary.json', 'summary.md', 'plan.json', 'timing-summary.json', 'cell-meta.json']) {
      const src = path.join(run.dir, file);
      if (fs.existsSync(src)) {
        fs.copyFileSync(src, path.join(dest, file));
      }
    }
  }

  const compactSuite = buildCompactSuiteSummary({
    runId,
    runKind,
    generatedAt,
    versions,
    cells,
    regressions,
    workflowUrl: args.workflowUrl,
  });

  fs.writeFileSync(path.join(suiteOutDir, 'summary.json'), `${JSON.stringify(compactSuite, null, 2)}\n`);
  if (versions) {
    fs.writeFileSync(path.join(suiteOutDir, 'versions.json'), `${JSON.stringify(versions, null, 2)}\n`);
    fs.writeFileSync(path.join(resultsDir, 'LATEST_VERSIONS.json'), `${JSON.stringify(versions, null, 2)}\n`);
  }

  // Credential scan before finalizing report
  const credScan = runCredentialScan(suiteOutDir);
  fs.writeFileSync(path.join(suiteOutDir, 'credential-scan.json'), `${JSON.stringify(credScan, null, 2)}\n`);
  if (credScan.matches > 0) {
    throw new Error(`Credential scan FAILED: matched ${credScan.matched_files.join(', ')}`);
  }

  const ctx = {
    runId,
    runKind,
    generatedAt,
    cells,
    prevSuite,
    historyRows,
    regressions,
    versions,
    workflowUrl: args.workflowUrl,
    credScan,
  };

  const fullReport = renderFullReport(ctx);
  fs.writeFileSync(path.join(suiteOutDir, 'REPORT.md'), fullReport);
  // Rewrite relative artifact links for LATEST.md at repo root of results branch
  const latestReport = fullReport.replaceAll('(runs/', `(suites/${runId}/runs/`);
  fs.writeFileSync(path.join(resultsDir, 'LATEST.md'), latestReport);

  // Append to timeseries.jsonl
  const newRows = buildTimeseriesEntries(compactSuite);
  fs.appendFileSync(timeseriesPath, `${newRows.map((r) => JSON.stringify(r)).join('\n')}\n`);

  updateResultsIndex(resultsDir);

  if (args.stepSummary) {
    const execSummary = renderExecutiveSummary(ctx);
    execSummary.push(`Full report committed to \`results\` branch: \`suites/${runId}/REPORT.md\` and \`LATEST.md\`.`);
    fs.appendFileSync(args.stepSummary, `${execSummary.join('\n')}\n`);
  }

  console.log(
    `Aggregated ${cells.size} cells into ${suiteOutDir} (${newRows.length} timeseries rows, ${regressions.length} regression alert(s), credential scan: 0 matches).`,
  );
}

main();
