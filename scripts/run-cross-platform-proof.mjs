#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

function parseArgs(argv) {
  const opts = {
    fixtures: ['t3-install', 'peer-heavy-storybook', 'create-t3-turbo'],
    samples: 3,
    variants: [],
    fixturesRoot: path.resolve('fixtures'),
    jsonOut: null,
    summaryOut: null,
    label: `${process.platform}-${process.arch}`,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    const next = () => {
      i += 1;
      if (i >= argv.length) throw new Error(`Missing value for ${a}`);
      return argv[i];
    };
    if (a === '--fixtures') {
      opts.fixtures = next().split(',').map((s) => s.trim()).filter(Boolean);
    } else if (a === '--samples') {
      opts.samples = Number(next());
    } else if (a === '--variant') {
      // Format: name|kind|binPath|k1=v1,k2=v2
      const parts = next().split('|');
      const [name, kind, bin, envStr = ''] = parts;
      const extraEnv = {};
      for (const kv of envStr.split(',').filter(Boolean)) {
        const eq = kv.indexOf('=');
        if (eq > 0) extraEnv[kv.slice(0, eq)] = kv.slice(eq + 1);
      }
      opts.variants.push({ name, kind, bin: path.resolve(bin), extraEnv });
    } else if (a === '--fixtures-root') {
      opts.fixturesRoot = path.resolve(next());
    } else if (a === '--json-out') {
      opts.jsonOut = path.resolve(next());
    } else if (a === '--summary-out') {
      opts.summaryOut = path.resolve(next());
    } else if (a === '--label') {
      opts.label = next();
    } else {
      throw new Error(`Unknown arg: ${a}`);
    }
  }
  if (opts.variants.length === 0) throw new Error('At least one --variant is required');
  return opts;
}

function rm(p) {
  fs.rmSync(p, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
}

function cleanNodeModules(dir) {
  rm(path.join(dir, 'node_modules'));
  for (const sub of ['apps', 'packages', 'tooling']) {
    const p = path.join(dir, sub);
    if (fs.existsSync(p)) {
      for (const e of fs.readdirSync(p)) {
        rm(path.join(p, e, 'node_modules'));
      }
    }
  }
}

function sleepMs(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

function median(values) {
  if (values.length === 0) return null;
  const s = [...values].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
}

function runCmd(bin, args, cwd, env) {
  const t0 = process.hrtime.bigint();
  const res = spawnSync(bin, args, {
    cwd,
    env,
    encoding: 'utf8',
    maxBuffer: 32 * 1024 * 1024,
  });
  const wallMs = Number(process.hrtime.bigint() - t0) / 1e6;
  return {
    ok: res.status === 0,
    status: res.status,
    wallMs,
    stderr: (res.stderr || '').slice(-1000),
    stdout: (res.stdout || '').slice(-500),
  };
}

function baseLpmEnv(lpmHome, extraEnv) {
  return {
    ...process.env,
    LPM_HOME: lpmHome,
    LPM_NO_UPDATE_CHECK: '1',
    LPM_DISABLE_TELEMETRY: '1',
    LPM_NPM_FIREWALL: 'off',
    LPM_SOCKET_FIREWALL: 'false',
    NO_COLOR: '1',
    ...extraEnv,
  };
}

function baseBunEnv(bunCache, extraEnv) {
  return {
    ...process.env,
    BUN_INSTALL_CACHE_DIR: bunCache,
    NO_COLOR: '1',
    ...extraEnv,
  };
}

function prepFixture(workDir, fixturesRoot, fixture, lpmSeedBin, bunSeedBin) {
  const dst = path.join(workDir, 'fixtures', fixture);
  fs.cpSync(path.join(fixturesRoot, fixture), dst, { recursive: true });
  for (const lf of ['package-lock.json', 'pnpm-lock.yaml', 'yarn.lock', 'bun.lock', 'bun.lockb', 'lpm.lock', 'lpm.lockb']) {
    rm(path.join(dst, lf));
  }
  cleanNodeModules(dst);
  const rootPkgPath = path.join(dst, 'package.json');
  const rootPkg = JSON.parse(fs.readFileSync(rootPkgPath, 'utf8'));
  if (rootPkg.scripts?.postinstall) {
    delete rootPkg.scripts.postinstall;
    fs.writeFileSync(rootPkgPath, `${JSON.stringify(rootPkg, null, 2)}\n`);
  }

  const lpmDir = path.join(workDir, 'prep-lpm', fixture);
  fs.cpSync(dst, lpmDir, { recursive: true });
  const seedHome = path.join(workDir, 'seed-lpm-home', fixture);
  fs.mkdirSync(seedHome, { recursive: true });
  const r1 = runCmd(
    lpmSeedBin,
    ['install', '--policy=deny', '--no-security-summary', '--no-skills'],
    lpmDir,
    baseLpmEnv(seedHome, {}),
  );
  if (!r1.ok) {
    throw new Error(`Failed seeding lpm.lock for ${fixture} (status=${r1.status}):\n${r1.stderr}`);
  }
  cleanNodeModules(lpmDir);
  rm(seedHome);

  let bunDir = null;
  if (bunSeedBin) {
    bunDir = path.join(workDir, 'prep-bun', fixture);
    fs.cpSync(dst, bunDir, { recursive: true });
    const seedBunCache = path.join(workDir, 'seed-bun-cache', fixture);
    fs.mkdirSync(seedBunCache, { recursive: true });
    const r2 = runCmd(
      bunSeedBin,
      ['install', '--ignore-scripts'],
      bunDir,
      baseBunEnv(seedBunCache, {}),
    );
    if (!r2.ok) {
      throw new Error(`Failed seeding bun.lock for ${fixture} (status=${r2.status}):\n${r2.stderr}`);
    }
    cleanNodeModules(bunDir);
    rm(seedBunCache);
  }
  return { lpmDir, bunDir };
}

function fmtMs(v) {
  return v == null ? 'FAIL' : `${Math.round(v).toLocaleString('en-US')} ms`;
}

function fmtDelta(val, base) {
  if (val == null || base == null || base === 0) return 'n/a';
  const pct = ((val - base) / base) * 100;
  const sign = pct > 0 ? '+' : '';
  return `${sign}${pct.toFixed(1)}%`;
}

const opts = parseArgs(process.argv.slice(2));
const workDir = fs.mkdtempSync(path.join(os.tmpdir(), 'lpm-xplat-proof-'));
const lpmSeed = opts.variants.find((v) => v.kind === 'lpm');
const bunSeed = opts.variants.find((v) => v.kind === 'bun');
if (!lpmSeed) throw new Error('Need at least one lpm variant');

const report = {
  label: opts.label,
  platform: process.platform,
  arch: process.arch,
  cpus: os.cpus().length,
  samples: opts.samples,
  variants: opts.variants.map((v) => ({ name: v.name, kind: v.kind, extraEnv: v.extraEnv })),
  fixtures: {},
};

try {
  for (const fixture of opts.fixtures) {
    console.log(`\n=== Preparing ${fixture} ===`);
    const { lpmDir, bunDir } = prepFixture(
      workDir,
      opts.fixturesRoot,
      fixture,
      lpmSeed.bin,
      bunSeed?.bin ?? null,
    );

    const perVariant = {};
    for (const v of opts.variants) {
      perVariant[v.name] = { ciCold: [], firstWarm: [], settledWarm: [], failures: [] };
    }

    for (let round = 0; round < opts.samples; round += 1) {
      for (const v of opts.variants) {
        const tag = `[${fixture} r${round + 1}/${opts.samples} ${v.name}]`;
        const storeDir = path.join(workDir, `store-${fixture}-${round}-${v.name.replace(/[^a-zA-Z0-9_-]/g, '_')}`);
        fs.mkdirSync(storeDir, { recursive: true });
        const runDir = v.kind === 'bun' ? bunDir : lpmDir;
        cleanNodeModules(runDir);
        const args = v.kind === 'bun'
          ? ['install', '--frozen-lockfile', '--ignore-scripts']
          : ['install', '--frozen-lockfile', '--policy=deny', '--no-security-summary', '--no-skills'];
        const env = v.kind === 'bun' ? baseBunEnv(storeDir, v.extraEnv) : baseLpmEnv(storeDir, v.extraEnv);

        const cold = runCmd(v.bin, args, runDir, env);
        if (!cold.ok) {
          console.log(`${tag} ci-cold FAILED (${cold.status}): ${cold.stderr}`);
          perVariant[v.name].failures.push({ round, state: 'ci-cold', status: cold.status, stderr: cold.stderr });
          rm(storeDir);
          continue;
        }
        perVariant[v.name].ciCold.push(cold.wallMs);

        // Wait >2s so warm-link-index.bin racily-clean window settles before first-warm populates the index.
        sleepMs(2300);
        cleanNodeModules(runDir);
        const w1 = runCmd(v.bin, args, runDir, env);
        if (!w1.ok) {
          console.log(`${tag} first-warm FAILED (${w1.status}): ${w1.stderr}`);
          perVariant[v.name].failures.push({ round, state: 'first-warm', status: w1.status, stderr: w1.stderr });
          rm(storeDir);
          continue;
        }
        perVariant[v.name].firstWarm.push(w1.wallMs);

        cleanNodeModules(runDir);
        const w2 = runCmd(v.bin, args, runDir, env);
        if (!w2.ok) {
          console.log(`${tag} settled-warm FAILED (${w2.status}): ${w2.stderr}`);
          perVariant[v.name].failures.push({ round, state: 'settled-warm', status: w2.status, stderr: w2.stderr });
          rm(storeDir);
          continue;
        }
        perVariant[v.name].settledWarm.push(w2.wallMs);
        console.log(`${tag} cold=${Math.round(cold.wallMs)}ms first-warm=${Math.round(w1.wallMs)}ms settled-warm=${Math.round(w2.wallMs)}ms`);
        rm(storeDir);
      }
    }

    report.fixtures[fixture] = {};
    for (const v of opts.variants) {
      const s = perVariant[v.name];
      report.fixtures[fixture][v.name] = {
        ciColdMedianMs: median(s.ciCold),
        firstWarmMedianMs: median(s.firstWarm),
        settledWarmMedianMs: median(s.settledWarm),
        ciColdSamplesMs: s.ciCold.map((x) => Math.round(x)),
        firstWarmSamplesMs: s.firstWarm.map((x) => Math.round(x)),
        settledWarmSamplesMs: s.settledWarm.map((x) => Math.round(x)),
        passed: s.settledWarm.length,
        total: opts.samples,
        failures: s.failures,
      };
    }
  }

  const md = [];
  md.push(`## Cross-Platform Wave B/C Proof — \`${opts.label}\` (${os.cpus().length} vCPU, n=${opts.samples})`);
  md.push('');
  const primary = opts.variants[0].name;
  for (const fixture of opts.fixtures) {
    md.push(`### \`${fixture}\``);
    md.push('');
    md.push(`| Variant | Pass | \`ci-cold\` | vs \`${primary}\` | \`first-warm\` | \`settled-warm\` |`);
    md.push('|---|---:|---:|---:|---:|---:|');
    const baseRow = report.fixtures[fixture][primary];
    for (const v of opts.variants) {
      const r = report.fixtures[fixture][v.name];
      const delta = v.name === primary ? 'baseline' : fmtDelta(baseRow.ciColdMedianMs, r.ciColdMedianMs);
      md.push(
        `| **${v.name}** | ${r.passed}/${r.total} | ${fmtMs(r.ciColdMedianMs)} | ${delta} | ${fmtMs(r.firstWarmMedianMs)} | ${fmtMs(r.settledWarmMedianMs)} |`,
      );
    }
    md.push('');
  }
  const mdText = `${md.join('\n')}\n`;
  console.log(`\n${mdText}`);
  if (opts.jsonOut) {
    fs.mkdirSync(path.dirname(opts.jsonOut), { recursive: true });
    fs.writeFileSync(opts.jsonOut, `${JSON.stringify(report, null, 2)}\n`);
  }
  if (opts.summaryOut) {
    fs.appendFileSync(opts.summaryOut, mdText);
  }
} finally {
  rm(workDir);
}
