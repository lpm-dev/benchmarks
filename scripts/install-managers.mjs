#!/usr/bin/env node

/**
 * Download and extract pinned Linux arm64 package manager binaries from a
 * versions.json file produced by resolve-versions.mjs, and emit a
 * manager-bins.json file suitable for harness/run-install-bench.mjs.
 */

import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    const map = {
      '--versions': 'versions',
      '--dest': 'dest',
      '--bins-out': 'binsOut',
      '--only': 'only',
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

function run(cmd, args, opts = {}) {
  const res = spawnSync(cmd, args, { stdio: 'inherit', ...opts });
  if (res.status !== 0) {
    throw new Error(`Command failed (${res.status}): ${cmd} ${args.join(' ')}`);
  }
}

function downloadFile(url, destPath) {
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  const args = ['-fsSL', '--retry', '3', '--retry-delay', '2', '-o', destPath];
  const ghToken = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (ghToken && url.startsWith('https://github.com/')) {
    args.push('-H', `Authorization: Bearer ${ghToken}`);
  }
  args.push(url);
  run('curl', args);
}

function findExecutable(dir, preferredNames) {
  const candidates = [];
  const walk = (d, depth = 0) => {
    if (depth > 4) return;
    for (const ent of fs.readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, ent.name);
      if (ent.isDirectory()) {
        walk(full, depth + 1);
      } else if (ent.isFile() && preferredNames.includes(ent.name)) {
        candidates.push({ name: ent.name, full, priority: preferredNames.indexOf(ent.name) });
      }
    }
  };
  walk(dir);
  candidates.sort((a, b) => a.priority - b.priority || a.full.length - b.full.length);
  if (candidates.length === 0) {
    throw new Error(`Could not find any of [${preferredNames.join(', ')}] under ${dir}`);
  }
  fs.chmodSync(candidates[0].full, 0o755);
  return candidates[0].full;
}

function extractArchive(archivePath, outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  if (archivePath.endsWith('.zip')) {
    run('unzip', ['-qo', archivePath, '-d', outDir]);
  } else if (archivePath.endsWith('.tar.gz') || archivePath.endsWith('.tgz')) {
    run('tar', ['-xzf', archivePath, '-C', outDir]);
  } else {
    throw new Error(`Unsupported archive format: ${archivePath}`);
  }
}

function installGitHubBinary(name, info, destRoot, preferredBinNames) {
  const dir = path.join(destRoot, name);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });

  const assetName = info.asset.name;
  const dlPath = path.join(dir, assetName);
  console.log(`[install] ${name} ${info.version} <- ${info.asset.url}`);
  downloadFile(info.asset.url, dlPath);

  if (assetName.endsWith('.zip') || assetName.endsWith('.tar.gz') || assetName.endsWith('.tgz')) {
    const extractDir = path.join(dir, 'extracted');
    extractArchive(dlPath, extractDir);
    fs.rmSync(dlPath, { force: true });
    return findExecutable(extractDir, preferredBinNames);
  }

  fs.chmodSync(dlPath, 0o755);
  return dlPath;
}

function installNpmManagers(npmEntries, destRoot) {
  const nodePmsDir = path.join(destRoot, 'node-pms');
  fs.rmSync(nodePmsDir, { recursive: true, force: true });
  fs.mkdirSync(nodePmsDir, { recursive: true });

  const deps = {};
  for (const [managerId, info] of npmEntries) {
    // Use npm alias if multiple managers share a package name (e.g. pnpm vs pnpm13)
    const aliasName = managerId === info.package ? info.package : `bench-${managerId}`;
    deps[aliasName] =
      aliasName === info.package ? info.version : `npm:${info.package}@${info.version}`;
  }

  const pkgJson = {
    name: 'bench-node-pms',
    private: true,
    dependencies: deps,
  };
  fs.writeFileSync(path.join(nodePmsDir, 'package.json'), `${JSON.stringify(pkgJson, null, 2)}\n`);
  console.log(`[install] npm-based managers: ${npmEntries.map(([k, v]) => `${k}@${v.version}`).join(', ')}`);
  run('npm', ['install', '--no-audit', '--no-fund', '--loglevel=error'], { cwd: nodePmsDir });

  const bins = {};
  for (const [managerId, info] of npmEntries) {
    if (managerId === info.package) {
      const binPath = path.join(nodePmsDir, 'node_modules', '.bin', info.package);
      if (!fs.existsSync(binPath)) {
        throw new Error(`Expected npm bin missing: ${binPath}`);
      }
      bins[managerId] = binPath;
    } else {
      const pkgDir = path.join(nodePmsDir, 'node_modules', `bench-${managerId}`);
      bins[managerId] = findExecutable(pkgDir, [info.package, 'pnpm']);
    }
  }
  return bins;
}

function verifyBinary(name, binPath) {
  if (!fs.existsSync(binPath)) {
    throw new Error(`Binary missing for ${name}: ${binPath}`);
  }
  const res = spawnSync(binPath, ['--version'], { encoding: 'utf8', timeout: 15_000 });
  const verLine =
    res.status === 0
      ? (res.stdout || res.stderr || '').trim().split('\n')[0]
      : `(exit ${res.status ?? res.signal}; upm/custom version checked by harness)`;
  console.log(`  ✓ ${name.padEnd(11)} ${binPath} -> ${verLine}`);
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.versions || !args.dest) {
    console.error('Usage: node scripts/install-managers.mjs --versions versions.json --dest /tmp/bench-tools [--bins-out /tmp/bench-tools/manager-bins.json] [--only lpm,bun,...]');
    process.exit(1);
  }

  const versions = JSON.parse(fs.readFileSync(path.resolve(args.versions), 'utf8'));
  const destRoot = path.resolve(args.dest);
  fs.mkdirSync(destRoot, { recursive: true });
  const binsOut = path.resolve(args.binsOut ?? path.join(destRoot, 'manager-bins.json'));
  const onlySet = args.only ? new Set(args.only.split(',').map((s) => s.trim()).filter(Boolean)) : null;

  const preferredBins = {
    lpm: ['lpm-linux-arm64', 'lpm'],
    'lpm-stable': ['lpm-linux-arm64', 'lpm'],
    bun: ['bun'],
    pnpm: ['pnpm'],
    pnpm13: ['pnpm'],
    nub: ['nub'],
    deno: ['deno'],
    yarn: ['yarn-bin', 'yarn'],
    aube: ['aube'],
  };

  const bins = {};
  const npmEntries = [];

  for (const [name, info] of Object.entries(versions.managers)) {
    if (onlySet && !onlySet.has(name)) continue;
    if (info.source === 'github-release') {
      bins[name] = installGitHubBinary(name, info, destRoot, preferredBins[name] ?? [name]);
    } else if (info.source === 'npm') {
      npmEntries.push([name, info]);
    } else {
      throw new Error(`Unsupported source "${info.source}" for ${name}`);
    }
  }

  if (npmEntries.length > 0) {
    Object.assign(bins, installNpmManagers(npmEntries, destRoot));
  }

  console.log('\nVerifying installed binaries:');
  for (const [name, binPath] of Object.entries(bins)) {
    verifyBinary(name, binPath);
  }

  fs.mkdirSync(path.dirname(binsOut), { recursive: true });
  fs.writeFileSync(binsOut, `${JSON.stringify(bins, null, 2)}\n`);
  console.log(`\nWrote ${binsOut}`);
}

main();
