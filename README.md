# LPM Package Manager Benchmarks

Continuous, automated package manager install benchmarks on Linux ARM64 (`ubuntu-24.04-arm`, native `ext4`).

- **Latest Report:** [LATEST.md (`results` branch)](https://github.com/lpm-dev/benchmarks/blob/results/LATEST.md)
- **Suite Archive:** [Suite Index (`results` branch)](https://github.com/lpm-dev/benchmarks/blob/results/README.md)
- **Timeseries Data:** [`history/timeseries.jsonl` (`results` branch)](https://github.com/lpm-dev/benchmarks/blob/results/history/timeseries.jsonl)

## What Is Measured

- **3 real-world fixtures:**
  1. `t3-install` — T3 App (25 direct deps)
  2. `peer-heavy-storybook` — Storybook + Radix UI (62 direct deps)
  3. `create-t3-turbo` — Monorepo (14 workspace packages + catalogs)
- **4 minimum-release-age policies:**
  - `default` (product defaults, no `--min-release-age`)
  - `mra-1d`, `mra-3d`, `mra-7d` (1-day, 3-day, 7-day cooldown; LPM uses `strict` policy for direct + transitive parity)
- **8 install states per cell** (5 scored samples each, interleaved via `shuffle-reverse-pairs-v1` on the same VM, plus 3 separate LPM `--timing` diagnostic samples):
  - `first-install`, `fresh-checkout-warm-cache`, `stale-cache-warm` (2h), `expired-metadata-warm`, `ci-cold-cache`, `ci-warm-cache`, `installed-cache-gone`, `up-to-date`
- **12 managers on `default`** (11 MRA-capable on `1d`/`3d`/`7d`; `vlt` lacks a release-age flag and is marked `N/A`):
  - `lpm` — latest nightly pre-release from [`lpm-dev/rust-client`](https://github.com/lpm-dev/rust-client/releases)
  - `lpm-stable` — latest stable release from [`lpm-dev/rust-client`](https://github.com/lpm-dev/rust-client/releases)
  - `bun`, `pnpm` (v12, project virtual store), `pnpm13` (v13, `--config.virtual-store-type=global`), `npm`, `nub`, `deno`, `vlt`, `upm`, `yarn` (v6 / zpm), `aube` (`AUBE_TRUST_POLICY=off` so fixtures aren't blocked by provenance policy)

## Schedule & Architecture

The [GitHub Actions workflow](.github/workflows/benchmark.yml) runs in 3 stages on `ubuntu-24.04-arm`:

1. **`prepare`** — Resolves exact pinned versions for all 12 managers and diffs them against `LATEST_VERSIONS.json` on the `results` branch.
2. **`benchmark`** — Fans out into parallel jobs capped at `max-parallel: 4` so other `lpm-dev` repos always keep org runner capacity (12 cells on **weekly** Sunday runs; 3 `default`-only cells on **daily** Mon–Sat runs, automatically skipped when no manager version changed; plus manual `workflow_dispatch` overrides).
3. **`aggregate`** — Downloads compact results, compares against the previous run and rolling 5-run median, flags any **>15% LPM Nightly regressions**, appends to `history/timeseries.jsonl`, publishes `REPORT.md` + `LATEST.md` to the `results` branch, and posts the summary to `$GITHUB_STEP_SUMMARY`. Heavy `rows.json` and logs stay as 90-day Actions artifacts so git history stays lean.

## Local Usage

```bash
# Run harness unit self-tests
node harness/run-install-bench.mjs --self-test

# Preview latest resolved Linux arm64 manager versions
node scripts/resolve-versions.mjs --output /tmp/versions.json
```

## Fast Experimental CI Runs (No PR / Nightly Wait)

To validate a locally built Linux arm64 `lpm` binary directly on `ubuntu-24.04-arm` without polluting the `results` branch:

```bash
# 1. Upload your locally built lpm-linux-arm64 to the rolling bench-exp pre-release
gh release upload bench-exp ./lpm-linux-arm64 --clobber -R lpm-dev/benchmarks

# 2. Run a ~5-minute 3-manager comparison across all 3 default fixtures (summary only, no results push)
gh workflow run benchmark.yml -R lpm-dev/benchmarks \
  -f mode=default-only \
  -f lpm_scratch_asset=lpm-linux-arm64 \
  -f managers=lpm,lpm-stable,bun \
  -f samples=5 \
  -f publish_results=false
```
