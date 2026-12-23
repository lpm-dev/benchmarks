#!/usr/bin/env node

/**
 * Resolve exact pinned versions and Linux arm64 download URLs for all
 * benchmarked package managers, and optionally detect version drift
 * against a previous LATEST_VERSIONS.json snapshot.
 */

import fs from 'node:fs';
import path from 'node:path';

const GH_TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      out.help = true;
      continue;
    }
    const map = {
      '--output': 'output',
      '--previous': 'previous',
      '--lpm-nightly-tag': 'lpmNightlyTag',
      '--lpm-stable-tag': 'lpmStableTag',
      '--lpm-scratch-asset': 'lpmScratchAsset',
      '--github-output': 'githubOutput',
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

async function fetchJson(url, { github = false } = {}) {
  const headers = {
    'user-agent': 'lpm-dev-benchmarks/1.0',
    accept: github ? 'application/vnd.github+json' : 'application/json',
  };
  if (github && GH_TOKEN) {
    headers.authorization = `Bearer ${GH_TOKEN}`;
  }
  const res = await fetch(url, { headers });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`HTTP ${res.status} for ${url}: ${body.slice(0, 300)}`);
  }
  return res.json();
}

function pickAsset(release, matcher, label) {
  const asset = (release.assets ?? []).find((a) =>
    typeof matcher === 'function' ? matcher(a.name) : a.name === matcher,
  );
  if (!asset) {
    const names = (release.assets ?? []).map((a) => a.name).join(', ');
    throw new Error(`No matching asset for ${label} in ${release.tag_name} (available: ${names})`);
  }
  return {
    name: asset.name,
    url: asset.browser_download_url,
    size: asset.size,
  };
}

async function resolveGitHubRelease(repo, { tag = null, predicate = null, latestEndpoint = true } = {}) {
  if (tag) {
    return fetchJson(`https://api.github.com/repos/${repo}/releases/tags/${encodeURIComponent(tag)}`, {
      github: true,
    });
  }
  if (latestEndpoint && !predicate) {
    return fetchJson(`https://api.github.com/repos/${repo}/releases/latest`, { github: true });
  }
  const releases = await fetchJson(`https://api.github.com/repos/${repo}/releases?per_page=30`, {
    github: true,
  });
  const matched = releases.find((r) => !r.draft && (!predicate || predicate(r)));
  if (!matched) {
    throw new Error(`No matching release found in ${repo}`);
  }
  return matched;
}

async function resolveNpmDistTag(pkg, distTag = 'latest') {
  const data = await fetchJson(`https://registry.npmjs.org/-/package/${encodeURIComponent(pkg)}/dist-tags`);
  const version = data[distTag];
  if (!version) {
    throw new Error(`npm dist-tag "${distTag}" missing for ${pkg} (available: ${Object.keys(data).join(', ')})`);
  }
  return version;
}

async function resolveAll({ lpmNightlyTag = null, lpmStableTag = null, lpmScratchAsset = null } = {}) {
  let lpmScratchSpec = null;
  if (lpmScratchAsset) {
    const trimmed = lpmScratchAsset.trim();
    const colonIdx = trimmed.indexOf(':');
    const tag = colonIdx === -1 ? 'bench-exp' : trimmed.slice(0, colonIdx);
    const assetName = colonIdx === -1 ? trimmed : trimmed.slice(colonIdx + 1);
    if (!tag || !assetName || /[^\w.-]/.test(tag) || /[^\w.-]/.test(assetName)) {
      throw new Error(`Invalid --lpm-scratch-asset "${lpmScratchAsset}" (expected "<asset>" or "<tag>:<asset>")`);
    }
    lpmScratchSpec = { repo: 'lpm-dev/benchmarks', tag, assetName };
  }

  const [
    lpmNightlyRel,
    lpmStableRel,
    bunRel,
    pnpmLatestVer,
    pnpm13Ver,
    npmVer,
    nubRel,
    denoRel,
    vltVer,
    upmVer,
    yarnRel,
    aubeRel,
  ] = await Promise.all([
    lpmScratchSpec
      ? resolveGitHubRelease(lpmScratchSpec.repo, { tag: lpmScratchSpec.tag })
      : resolveGitHubRelease('lpm-dev/rust-client', {
          tag: lpmNightlyTag || null,
          latestEndpoint: false,
          predicate: (r) => r.prerelease && r.tag_name.includes('nightly'),
        }),
    resolveGitHubRelease('lpm-dev/rust-client', {
      tag: lpmStableTag || null,
      latestEndpoint: true,
    }),
    resolveGitHubRelease('oven-sh/bun', { latestEndpoint: true }),
    resolveNpmDistTag('pnpm', 'latest'),
    resolveNpmDistTag('pnpm', 'next-13').catch(() => resolveNpmDistTag('pnpm', 'latest-13')),
    resolveNpmDistTag('npm', 'latest'),
    resolveGitHubRelease('nubjs/nub', { latestEndpoint: true }),
    resolveGitHubRelease('denoland/deno', { latestEndpoint: true }),
    resolveNpmDistTag('vlt', 'latest'),
    resolveNpmDistTag('upm', 'latest'),
    resolveGitHubRelease('yarnpkg/zpm', {
      latestEndpoint: false,
      predicate: (r) => r.tag_name.startsWith('v6.'),
    }),
    resolveGitHubRelease('aubepkg/aube', { latestEndpoint: true }),
  ]);

  // Prefer standalone native GitHub release tarballs for pnpm 12 & pnpm 13
  const [pnpmRel, pnpm13Rel] = await Promise.all([
    resolveGitHubRelease('pnpm/pnpm', { tag: `v${pnpmLatestVer}` }).catch(() => null),
    resolveGitHubRelease('pnpm/pnpm', { tag: `v${pnpm13Ver}` }).catch(() => null),
  ]);

  const lpmNightlyAsset = lpmScratchSpec
    ? pickAsset(lpmNightlyRel, lpmScratchSpec.assetName, `lpm (scratch ${lpmScratchSpec.tag}:${lpmScratchSpec.assetName})`)
    : pickAsset(lpmNightlyRel, 'lpm-linux-arm64', 'lpm (nightly)');
  const lpmStableAsset = pickAsset(lpmStableRel, 'lpm-linux-arm64', 'lpm-stable');
  const bunAsset = pickAsset(bunRel, 'bun-linux-aarch64.zip', 'bun');
  const nubAsset = pickAsset(nubRel, 'nub-linux-arm64.tar.gz', 'nub');
  const denoAsset = pickAsset(denoRel, 'deno-aarch64-unknown-linux-gnu.zip', 'deno');
  const yarnAsset = pickAsset(yarnRel, 'yarn-aarch64-unknown-linux-musl.zip', 'yarn');
  const aubeAsset = pickAsset(
    aubeRel,
    (name) => name.endsWith('aarch64-unknown-linux-gnu.tar.gz'),
    'aube',
  );

  const pnpmAsset = pnpmRel
    ? (pnpmRel.assets ?? []).find((a) => a.name === 'pnpm-linux-arm64.tar.gz')
    : null;
  const pnpm13Asset = pnpm13Rel
    ? (pnpm13Rel.assets ?? []).find((a) => a.name === 'pnpm-linux-arm64.tar.gz')
    : null;

  return {
    resolved_at: new Date().toISOString(),
    arch: 'linux-arm64',
    managers: {
      lpm: {
        source: 'github-release',
        repo: lpmScratchSpec ? lpmScratchSpec.repo : 'lpm-dev/rust-client',
        channel: lpmScratchSpec ? 'scratch' : 'nightly',
        version: lpmScratchSpec ? `${lpmScratchSpec.tag}/${lpmScratchSpec.assetName}` : lpmNightlyRel.tag_name,
        published_at: lpmNightlyRel.published_at,
        asset: lpmNightlyAsset,
      },
      'lpm-stable': {
        source: 'github-release',
        repo: 'lpm-dev/rust-client',
        channel: 'stable',
        version: lpmStableRel.tag_name,
        published_at: lpmStableRel.published_at,
        asset: lpmStableAsset,
      },
      bun: {
        source: 'github-release',
        repo: 'oven-sh/bun',
        version: bunRel.tag_name,
        published_at: bunRel.published_at,
        asset: bunAsset,
      },
      pnpm: pnpmAsset
        ? {
            source: 'github-release',
            repo: 'pnpm/pnpm',
            version: pnpmLatestVer,
            published_at: pnpmRel.published_at,
            asset: {
              name: pnpmAsset.name,
              url: pnpmAsset.browser_download_url,
              size: pnpmAsset.size,
            },
          }
        : {
            source: 'npm',
            package: 'pnpm',
            version: pnpmLatestVer,
          },
      pnpm13: pnpm13Asset
        ? {
            source: 'github-release',
            repo: 'pnpm/pnpm',
            version: pnpm13Ver,
            virtual_store_type: 'global',
            published_at: pnpm13Rel.published_at,
            asset: {
              name: pnpm13Asset.name,
              url: pnpm13Asset.browser_download_url,
              size: pnpm13Asset.size,
            },
          }
        : {
            source: 'npm',
            package: 'pnpm',
            version: pnpm13Ver,
            virtual_store_type: 'global',
          },
      npm: {
        source: 'npm',
        package: 'npm',
        version: npmVer,
      },
      nub: {
        source: 'github-release',
        repo: 'nubjs/nub',
        version: nubRel.tag_name,
        published_at: nubRel.published_at,
        asset: nubAsset,
      },
      deno: {
        source: 'github-release',
        repo: 'denoland/deno',
        version: denoRel.tag_name,
        published_at: denoRel.published_at,
        asset: denoAsset,
      },
      vlt: {
        source: 'npm',
        package: 'vlt',
        version: vltVer,
      },
      upm: {
        source: 'npm',
        package: 'upm',
        version: upmVer,
      },
      yarn: {
        source: 'github-release',
        repo: 'yarnpkg/zpm',
        version: yarnRel.tag_name,
        published_at: yarnRel.published_at,
        asset: yarnAsset,
      },
      aube: {
        source: 'github-release',
        repo: 'aubepkg/aube',
        version: aubeRel.tag_name,
        trust_policy: 'off',
        published_at: aubeRel.published_at,
        asset: aubeAsset,
      },
    },
  };
}

function diffVersions(prev, curr) {
  if (!prev?.managers) {
    return { has_changes: true, changed_managers: Object.keys(curr.managers), reason: 'no previous baseline' };
  }
  const changed = [];
  for (const [name, info] of Object.entries(curr.managers)) {
    const prevVer = prev.managers?.[name]?.version;
    if (prevVer !== info.version) {
      changed.push(`${name}: ${prevVer ?? 'none'} -> ${info.version}`);
    }
  }
  return {
    has_changes: changed.length > 0,
    changed_managers: changed,
    reason: changed.length > 0 ? changed.join(', ') : 'no manager version changes',
  };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    console.log(
      'Usage: node scripts/resolve-versions.mjs [--output versions.json] [--previous LATEST_VERSIONS.json] [--lpm-nightly-tag TAG] [--lpm-stable-tag TAG] [--github-output PATH]',
    );
    return;
  }

  const resolved = await resolveAll({
    lpmNightlyTag: args.lpmNightlyTag || null,
    lpmStableTag: args.lpmStableTag || null,
    lpmScratchAsset: args.lpmScratchAsset || null,
  });

  let previous = null;
  if (args.previous && fs.existsSync(args.previous)) {
    try {
      previous = JSON.parse(fs.readFileSync(args.previous, 'utf8'));
    } catch {
      previous = null;
    }
  }

  const diff = diffVersions(previous, resolved);
  resolved.diff_from_previous = diff;

  if (args.output) {
    fs.mkdirSync(path.dirname(path.resolve(args.output)), { recursive: true });
    fs.writeFileSync(args.output, `${JSON.stringify(resolved, null, 2)}\n`);
  }

  if (args.githubOutput) {
    const lines = [
      `has_changes=${diff.has_changes}`,
      `change_summary=${diff.reason.replaceAll('\n', ' ')}`,
      `lpm_nightly_version=${resolved.managers.lpm.version}`,
      `lpm_stable_version=${resolved.managers['lpm-stable'].version}`,
    ];
    fs.appendFileSync(args.githubOutput, `${lines.join('\n')}\n`);
  }

  console.log('Resolved manager versions (linux-arm64):');
  for (const [name, info] of Object.entries(resolved.managers)) {
    console.log(`  - ${name.padEnd(11)} ${info.version} (${info.source})`);
  }
  console.log(`Change detection: has_changes=${diff.has_changes} (${diff.reason})`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
