#!/usr/bin/env node

/**
 * Execute a single (fixture, policy) benchmark cell in CI or locally.
 * Runs a network preflight probe, invokes harness/run-install-bench.mjs on
 * native ext4, and stages compact outputs separately from heavy rows/logs.
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));

const ALL_MANAGERS = [
  'lpm',
  'lpm-stable',
  'bun',
  'pnpm',
  'pnpm13',
  'npm',
  'nub',
  'deno',
  'vlt',
  'upm',
  'yarn',
  'aube',
];

const MRA_MANAGERS = ALL_MANAGERS.filter((m) => m !== 'vlt');

const POLICY_CONFIG = {
  default: { managers: ALL_MANAGERS, extraArgs: [] },
  'mra-1d': {
    managers: MRA_MANAGERS,
    extraArgs: ['--min-release-age', '1d', '--lpm-release-age-policy', 'strict'],
  },
  'mra-3d': {
    managers: MRA_MANAGERS,
    extraArgs: ['--min-release-age', '3d', '--lpm-release-age-policy', 'strict'],
  },
  'mra-7d': {
    managers: MRA_MANAGERS,
    extraArgs: ['--min-release-age', '7d', '--lpm-release-age-policy', 'strict'],
  },
};

const FIXTURE_CONFIG = {
  't3-install': { extraArgs: [] },
  'peer-heavy-storybook': { extraArgs: [] },
  'create-t3-turbo': { extraArgs: ['--lpm-no-engine-strict'] },
};

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--allow-loaded') {
      out.allowLoaded = true;
      continue;
    }
    const map = {
      '--fixture': 'fixture',
      '--policy': 'policy',
      '--manager-bins': 'managerBins',
      '--samples': 'samples',
      '--timing-samples': 'timingSamples',
      '--timeout-ms': 'timeoutMs',
      '--compact-out': 'compactOut',
      '--full-out': 'fullOut',
      '--work-dir': 'workDir',
      '--managers': 'managers',
      '--scenarios': 'scenarios',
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

function runNetworkProbe() {
  const urls = [
    'https://registry.npmjs.org/next/-/next-16.1.0.tgz',
    'https://registry.npmjs.org/drizzle-orm/-/drizzle-orm-0.41.0.tgz',
  ];
  const results = [];
  for (const url of urls) {
    const res = spawnSync(
      'curl',
      ['-fsSL', '-o', '/dev/null', '-w', '%{http_code}\t%{size_download}\t%{time_total}\t%{speed_download}', url],
      { encoding: 'utf8', timeout: 60_000 },
    );
    const [httpCode, sizeBytes, timeTotalS, speedBps] = (res.stdout ?? '').trim().split('\t');
    results.push({
      url,
      ok: res.status === 0,
      http_code: Number(httpCode) || 0,
      size_bytes: Number(sizeBytes) || 0,
      time_total_s: Number(timeTotalS) || null,
      speed_mbps: Number(speedBps) ? Number(((Number(speedBps) * 8) / 1_000_000).toFixed(1)) : null,
    });
  }
  return {
    probed_at: new Date().toISOString(),
    hostname: os.hostname(),
    platform: `${process.platform}-${process.arch}`,
    cpu: os.cpus()[0]?.model ?? 'unknown',
    cpus: os.cpus().length,
    total_memory_bytes: os.totalmem(),
    probes: results,
  };
}

function copyIfExists(src, dst) {
  if (!fs.existsSync(src)) return false;
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
  return true;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const fixture = args.fixture;
  const policy = args.policy;
  if (!FIXTURE_CONFIG[fixture]) {
    throw new Error(`Unsupported fixture: ${fixture} (expected: ${Object.keys(FIXTURE_CONFIG).join(', ')})`);
  }
  if (!POLICY_CONFIG[policy]) {
    throw new Error(`Unsupported policy: ${policy} (expected: ${Object.keys(POLICY_CONFIG).join(', ')})`);
  }
  if (!args.managerBins) {
    throw new Error('--manager-bins is required');
  }

  const cellId = `${fixture}-${policy}`;
  const bins = JSON.parse(fs.readFileSync(path.resolve(args.managerBins), 'utf8'));
  const lpmBin = bins.lpm;
  const lpmStableBin = bins['lpm-stable'];
  if (!lpmBin) throw new Error('manager-bins.json missing "lpm"');

  const fullOut = path.resolve(args.fullOut ?? path.join(os.tmpdir(), 'bench-full', cellId));
  const compactOut = path.resolve(args.compactOut ?? path.join(os.tmpdir(), 'bench-compact', cellId));
  const workDir = path.resolve(args.workDir ?? path.join(os.tmpdir(), 'bench-work', cellId));
  fs.rmSync(fullOut, { recursive: true, force: true });
  fs.rmSync(compactOut, { recursive: true, force: true });
  fs.rmSync(workDir, { recursive: true, force: true });

  const preflight = runNetworkProbe();
  console.log(
    `[preflight] ${cellId}: ` +
      preflight.probes.map((p) => `${path.basename(p.url)}=${p.http_code} (${p.speed_mbps ?? '?'} Mbps)`).join(' | '),
  );

  const managers = args.managers ?? POLICY_CONFIG[policy].managers.join(',');
  const samples = args.samples ?? '5';
  const timingSamples = args.timingSamples ?? '3';
  const timeoutMs = args.timeoutMs ?? '300000';
  const scenarios = args.scenarios ?? 'all';

  const harnessPath = path.join(REPO_ROOT, 'harness', 'run-install-bench.mjs');
  const fixtureDir = path.join(REPO_ROOT, 'fixtures', fixture);

  const harnessArgs = [
    harnessPath,
    '--samples',
    String(samples),
    '--timing-samples',
    String(timingSamples),
    '--managers',
    managers,
    '--manager-bins',
    path.resolve(args.managerBins),
    '--lpm-bin',
    lpmBin,
    ...(lpmStableBin ? ['--lpm-stable-bin', lpmStableBin] : []),
    '--lpm-firewall',
    'off',
    '--aube-trust-policy',
    'off',
    '--scenarios',
    scenarios,
    '--fixture',
    fixtureDir,
    '--output',
    fullOut,
    '--work-dir',
    workDir,
    '--timeout-ms',
    String(timeoutMs),
    ...(args.allowLoaded ? ['--allow-loaded'] : []),
    ...FIXTURE_CONFIG[fixture].extraArgs,
    ...POLICY_CONFIG[policy].extraArgs,
  ];

  console.log(`[run-cell] START ${cellId} (samples=${samples}, managers=${managers})`);
  const started = Date.now();
  const res = spawnSync(process.execPath, harnessArgs, { stdio: 'inherit' });
  const elapsedMin = ((Date.now() - started) / 60_000).toFixed(1);
  console.log(`[run-cell] DONE ${cellId} exit=${res.status ?? res.signal} (${elapsedMin} min)`);

  // Clean up ephemeral work directory immediately to free disk space
  fs.rmSync(workDir, { recursive: true, force: true });

  const summaryPath = path.join(fullOut, 'summary.json');
  if (!fs.existsSync(summaryPath)) {
    console.error(`[run-cell] FATAL: ${summaryPath} was not generated (exit=${res.status ?? res.signal})`);
    process.exit(res.status || 1);
  }

  // Stage compact outputs for git / report aggregation (exclude heavy rows.json & artifacts/)
  fs.mkdirSync(compactOut, { recursive: true });
  for (const file of ['summary.json', 'summary.md', 'plan.json', 'timing-summary.json']) {
    copyIfExists(path.join(fullOut, file), path.join(compactOut, file));
  }
  const cellMeta = {
    cell_id: cellId,
    fixture,
    policy,
    harness_exit_code: res.status,
    elapsed_minutes: Number(elapsedMin),
    preflight,
  };
  fs.writeFileSync(path.join(compactOut, 'cell-meta.json'), `${JSON.stringify(cellMeta, null, 2)}\n`);
  fs.writeFileSync(path.join(fullOut, 'cell-meta.json'), `${JSON.stringify(cellMeta, null, 2)}\n`);
  console.log(`[run-cell] Staged compact outputs in ${compactOut}`);
}

main();
