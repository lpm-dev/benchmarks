#!/usr/bin/env node
/**
 * Writes public/data/dashboard.json: 30 invented runs in the shape the page
 * reads (src/lib/data.ts).
 *
 * The numbers start from two test runs on the `results` branch, so the sample
 * has the same managers, magnitudes, unsupported states and failures as the
 * GitHub report. The history before the last run is made up, and so are the
 * download sizes of npm, vlt and UPM, which the runs don't record. The file is
 * marked `sample: true` and the page says so.
 */
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const RESULTS_COMMIT = '2508034c03cada27abca83a2727f5a5a40e51073';
const DAILY = '2026-12-24-daily';
const FULL = '2026-12-23-0418-manual-full';
const FIXTURES = ['t3-install', 'peer-heavy-storybook', 'create-t3-turbo'];
const POLICIES = ['default', 'mra-1d', 'mra-3d', 'mra-7d'];
const RUNS = 30;
/** Runs that measure every release-age policy; the others only `default`. */
const FULL_RUNS = new Set([3, 8, 13, 19, 24, 28]);
const LAST_DAY = Date.UTC(2026, 11, 24, 13, 48);
const PLACEHOLDER_DOWNLOAD_BYTES = { npm: 11_300_000, vlt: 9_600_000, upm: 27_400_000 };
/** The report's own thresholds (scripts/generate-report.mjs). */
const REGRESSION_PCT = 15;
const REGRESSION_MIN_MS = 25;

const show = (path) =>
  JSON.parse(
    execFileSync('git', ['show', `${RESULTS_COMMIT}:${path}`], { encoding: 'utf8', maxBuffer: 1 << 26 }),
  );

/** A deterministic random generator, so the file only changes with this script. */
function randomFrom(key) {
  let seed = 2166136261;
  for (const char of key) seed = Math.imul(seed ^ char.charCodeAt(0), 16777619);
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** One multiplier per run, ending at exactly 1. */
function history(key, manager, { noise, step, drift }) {
  const random = randomFrom(key);
  const change = 3 + Math.floor(random() * 22);
  const jump = 1 + random() * step;
  return Array.from({ length: RUNS }, (_, run) => {
    if (run === RUNS - 1) return 1;
    const wobble = 1 + (random() - 0.5) * noise;
    if (manager === 'lpm') return wobble * (1 + drift * (1 - run / (RUNS - 1)));
    if (manager === 'lpm-stable') return wobble * (1 + drift * (run < 9 ? 0.85 : run < 21 ? 0.4 : 0));
    return wobble * (run < change ? jump : 1);
  });
}

const MIB = 1024 * 1024;
const stats = ({ median, min, max }, divisor = 1) => [median, min, max].map((value) => value / divisor);
const scaled = (values, factor, digits) => values.map((value) => Number((value * factor).toFixed(digits)));

const versionInfo = show(`suites/${DAILY}/versions.json`).managers;
const managers = Object.keys(versionInfo);
const versions = Object.fromEntries(managers.map((id) => [id, versionInfo[id].version]));

const runs = Array.from({ length: RUNS }, (_, index) => {
  const day = LAST_DAY - (RUNS - 1 - index) * 86_400_000;
  const date = new Date(day).toISOString();
  // Each run measured the day before's nightly.
  const nightly = new Date(day - 86_400_000).toISOString().slice(0, 10).replaceAll('-', '');
  const lpm = versions.lpm.replace(/(?<=nightly\.)\d{8}/, nightly);
  return { id: `sample-${date.slice(0, 10)}`, date, samples: 5, versions: { ...versions, lpm }, downloadBytes: {}, results: {}, regressions: [] };
});

for (const manager of managers) {
  const bytes = versionInfo[manager].asset?.size ?? PLACEHOLDER_DOWNLOAD_BYTES[manager];
  const factors = history(`download/${manager}`, manager, { noise: 0, step: 0.06, drift: 0.04 });
  runs.forEach((run, index) => {
    run.downloadBytes[manager] = Math.round(bytes * factors[index]);
  });
}

for (const fixture of FIXTURES) {
  for (const policy of POLICIES) {
    const suite = policy === 'default' ? DAILY : FULL;
    const summary = show(`suites/${suite}/runs/${fixture}-${policy}/summary.json`);
    for (const { scenario, managers: measured } of summary) {
      for (const manager of managers) {
        const base = measured[manager];
        const key = `${fixture}/${scenario}/${manager}`;
        const wallFactors = history(`wall/${key}`, manager, { noise: 0.06, step: 0.09, drift: 0.24 });
        const rssFactors = history(`rss/${key}`, manager, { noise: 0.02, step: 0.05, drift: 0.1 });
        if (manager === 'lpm' && ['first-install', 'ci-cold-cache'].includes(scenario)) wallFactors[20] *= 1.22;

        runs.forEach((run, index) => {
          if (policy !== 'default' && !FULL_RUNS.has(index)) return;
          const cell = (((run.results[fixture] ??= {})[policy] ??= {})[scenario] ??= {});
          if (!base) cell[manager] = 'no-flag';
          else if (base.successful_samples > 0) {
            cell[manager] = {
              wallMs: scaled(stats(base.wall_ms), wallFactors[index], 0),
              rssMiB: scaled(stats(base.max_rss_bytes, MIB), rssFactors[index], 1),
              entries: base.node_modules_entries.median,
              samples: base.successful_samples,
            };
          } else cell[manager] = base.unsupported_samples > 0 ? 'unsupported' : 'failed';
        });
      }

      for (let index = 1; index < RUNS; index++) {
        const [previous, current] = [runs[index - 1], runs[index]].map(
          (run) => run.results[fixture]?.[policy]?.[scenario]?.lpm?.wallMs?.[0],
        );
        if (!previous || !current) continue;
        const pct = (current / previous - 1) * 100;
        if (pct > REGRESSION_PCT && current - previous >= REGRESSION_MIN_MS) {
          runs[index].regressions.push({ fixture, policy, scenario, metric: 'wallMs', baseline: 'previous', pct: Number(pct.toFixed(1)) });
        }
      }
    }
  }
}

const output = new URL('../public/data/dashboard.json', import.meta.url);
const dashboard = { schemaVersion: 1, sample: true, runner: 'ubuntu-24.04-arm, ext4', runs };
writeFileSync(output, `${JSON.stringify(dashboard)}\n`);
console.log(`Wrote ${runs.length} sample runs, ${runs.reduce((n, r) => n + r.regressions.length, 0)} regressions.`);
