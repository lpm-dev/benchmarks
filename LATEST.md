# LPM Package Manager Benchmarks — 2026-12-23-0326-manual-single

Generated at `2026-12-23T04:09:25.930Z` · Mode: **manual-single** · Runner: `ubuntu-24.04-arm` (Linux arm64, ext4) · [Workflow run](https://github.com/lpm-dev/benchmarks/actions/runs/51237509633)

- Completed cells: **1**
- LPM Nightly: `v0.91.0-nightly.20261222.318.d0036cb` · LPM Stable: `v0.90.0`
- Managers: **12** on `default` (`lpm`, `lpm-stable`, `bun`, `pnpm`, `pnpm13` [global virtual store], `npm`, `nub`, `deno`, `vlt`, `upm`, `yarn`, `aube` [`trustPolicy=off`]); **11 MRA-capable** on `1d`/`3d`/`7d` (`vlt` marked `N/A`).

## Head-to-Head Summary (Product Defaults)

### T3 App (25 direct deps)

| State | LPM nightly (ms / vs prev) | LPM stable (ms) | Bun (ms) | pnpm 12 (ms) | pnpm 13 global (ms) | Aube (ms) | Nightly / Bun | Nightly / pnpm13 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install | 1,519 | 1,419 | 1,021 | 1,997 | 1,980.5 | 4,669.5 | 1.49× | 0.77× |
| Fresh / warm | 79 | 79.5 | 120 | 265 | 199.5 | 324 | 0.66× | 0.40× |
| Stale cache (2h) | 259 | 653 | 416 | 257.5 | 195.5 | Unsup. | 0.62× | 1.32× |
| Expired meta | 297 | 584 | 327.5 | 377.5 | 383.5 | Unsup. | 0.91× | 0.77× |
| CI cold | 1,011.5 | 1,027.5 | 772.5 | 1,654 | 1,454 | 934.5 | 1.31× | 0.70× |
| CI warm | 58 | 59.5 | 99.5 | 179 | 71.5 | 125 | 0.58× | 0.81× |
| Installed / cache gone | 6 | 6 | 9 | 14 | 920.5 | 7.5 | 0.67× | 0.01× |
| Up to date | 6 | 6 | 9 | 14 | 76 | 7.5 | 0.67× | 0.08× |

---

## Environment & Network Preflight

- Host: `linux-arm64`, kernel `7.0.0-1020-azure`, CPU `unknown`, RAM 15,941.4 MiB, filesystem `ext4`
- Node: `v26.15.0` · Samples per cell: **2** (+ 3 LPM timing diagnostics)

| Cell | Elapsed (min) | next-16.1.0.tgz (Mbps) | drizzle-orm-0.41.0.tgz (Mbps) |
| --- | ---: | ---: | ---: |
| t3-install-default | 42 | 1235.7 | 114.3 |

---

## T3 App (25 direct deps)

### Product defaults (no --min-release-age)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 1,519 | 79 | 259 | 297 | 1,011.5 | 58 | 6 | 6 |
| LPM (stable) | 1,419 | 79.5 | 653 | 584 | 1,027.5 | 59.5 | 6 | 6 |
| Bun | 1,021 | 120 | 416 | 327.5 | 772.5 | 99.5 | 9 | 9 |
| pnpm 12 | 1,997 | 265 | 257.5 | 377.5 | 1,654 | 179 | 14 | 14 |
| pnpm 13 (global) | 1,980.5 | 199.5 | 195.5 | 383.5 | 1,454 | 71.5 | 920.5 | 76 |
| npm | 19,873 | 9,676.5 | 12,310.5 | 12,320 | 8,886 | 7,118 | 1,136.5 | 731.5 |
| Nub | 5,760 | 1,754.5 | Unsupported | Unsupported | 1,830.5 | 180.5 | 19 | 20.5 |
| Deno | 3,436.5 | 299.5 | Unsupported | Unsupported | 1,984 | 170.5 | 15.5 | 16 |
| vlt | 6,654.5 | 659.5 | Unsupported | Unsupported | 2,306.5 | 548 | 259 | 260 |
| UPM | 5,267.5 | 317 | Unsupported | Unsupported | 4,319 | 211 | 38.5 | 39 |
| Yarn 6 | 4,030 | 936.5 | Unsupported | Unsupported | 1,762 | 391 | 1,640 | 9 |
| Aube | 4,669.5 | 324 | Unsupported | Unsupported | 934.5 | 125 | 7.5 | 7.5 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 94.4 | 42.3 | 50.9 | 50.5 | 76.5 | 31.7 | 14.4 | 14.4 |
| LPM (stable) | 114.2 | 53.3 | 62.8 | 61.3 | 91.6 | 40.6 | 16 | 16 |
| Bun | 180.9 | 61.2 | 74.1 | 74.4 | 88.2 | 20.7 | 19.5 | 18.9 |
| pnpm 12 | 724.7 | 441.5 | 444.1 | 459.4 | 661.8 | 163.9 | 37.6 | 37.7 |
| pnpm 13 (global) | 766.8 | 487.4 | 440.4 | 461.6 | 711.3 | 157.9 | 345.5 | 170.9 |
| npm | 489.6 | 842.4 | 845.5 | 841.2 | 442.8 | 747.7 | 187 | 157.3 |
| Nub | 823.6 | 601 | Unsupported | Unsupported | 844.7 | 140.7 | 34.9 | 37.4 |
| Deno | 750.6 | 225.5 | Unsupported | Unsupported | 506.2 | 31.4 | 26.4 | 26.3 |
| vlt | 954.5 | 147.1 | Unsupported | Unsupported | 655 | 118 | 96.7 | 97.1 |
| UPM | 801.7 | 136.3 | Unsupported | Unsupported | 562.9 | 110.2 | 51.4 | 51.3 |
| Yarn 6 | 1,029.3 | 471.4 | Unsupported | Unsupported | 667.8 | 247.6 | 663.2 | 15.8 |
| Aube | 900 | 553 | Unsupported | Unsupported | 360.7 | 102.1 | 23 | 24.7 |

**Median `node_modules` entries (lstat, symlinks not followed)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 40 | 40 | 40 | 40 | 40 | 40 | 40 | 40 |
| LPM (stable) | 40 | 40 | 40 | 40 | 40 | 40 | 40 | 40 |
| Bun | 20,159 | 20,159 | 20,159 | 20,159 | 20,159 | 20,159 | 20,159 | 20,159 |
| pnpm 12 | 20,710 | 20,710 | 20,710 | 20,710 | 20,710 | 20,710 | 20,710 | 20,710 |
| pnpm 13 (global) | 132 | 132 | 132 | 132 | 132 | 132 | 132 | 132 |
| npm | 20,192 | 20,192 | 20,192 | 20,192 | 20,156 | 20,156 | 20,157 | 20,157 |
| Nub | 20,651 | 20,651 | Unsupported | Unsupported | 20,651 | 20,651 | 20,651 | 20,651 |
| Deno | 20,799 | 20,799 | Unsupported | Unsupported | 20,799 | 20,799 | 20,799 | 20,799 |
| vlt | 20,674 | 20,674 | Unsupported | Unsupported | 20,674 | 20,674 | 20,674 | 20,674 |
| UPM | 21,863 | 21,863 | Unsupported | Unsupported | 21,863 | 21,863 | 21,863 | 21,863 |
| Yarn 6 | 20,303 | 20,303 | Unsupported | Unsupported | 20,303 | 20,303 | 20,303 | 20,303 |
| Aube | 20,808 | 20,808 | Unsupported | Unsupported | 20,618 | 20,618 | 20,808 | 20,808 |

_Artifacts: [summary.md](suites/2026-12-23-0326-manual-single/runs/t3-install-default/summary.md) · [summary.json](suites/2026-12-23-0326-manual-single/runs/t3-install-default/summary.json) · [plan.json](suites/2026-12-23-0326-manual-single/runs/t3-install-default/plan.json)_

---

## Tool Versions & Fixture Fingerprints

| Manager | Pinned release | Reported `--version` | Binary SHA-256 |
| --- | --- | --- | --- |
| LPM (nightly) | `v0.91.0-nightly.20261222.318.d0036cb` | lpm 0.91.0-nightly.20261222.318.d0036cb | `9561a70a8f961737…` |
| LPM (stable) | `v0.90.0` | lpm 0.90.0 | `bde7f187994d84b5…` |
| Bun | `bun-v1.5.0` | 1.5.0 | `7f88e16aa5cf5a68…` |
| pnpm 12 | `12.30.1` | 12.30.1 | `4b4d3a99be88789f…` |
| pnpm 13 (global) | `13.0.0-alpha.0` | 13.0.0-alpha.0 | `50f5500681ec5f09…` |
| npm | `12.2.3` | 12.2.3 | `8e5f6f3429f8cdbe…` |
| Nub | `v0.11.7` | v0.11.7 | `a5e010d27902a4ee…` |
| Deno | `v2.9.10` | deno 2.9.10 (stable, release, aarch64-unknown-linux-gnu) | `a72e11920836981a…` |
| vlt | `1.10.1` | 1.10.1 | `d7af940e3d1cb87f…` |
| UPM | `1.5.1` | 1.5.1 | `99f34e8e9ef7cde2…` |
| Yarn 6 | `v6.0.0-rc.25` | 6.0.0-rc.25 | `2721bdc55d46879c…` |
| Aube | `v2.13.0` | 2.13.0 linux-arm64 (2026-12-20) | `7b32fe235e7ba220…` |

- **t3-install**: `package.json` SHA-256 `fa994042232e39e73fd1c4436c5e90974b47c4656e9c4a742c3988c6097b9871`, tree SHA-256 `f6b4bd260297c11344d1938eb94dab64d8e00528a509fdb274a3313666943a99`

### Credential scan

Scanned 7 files: **0 token matches** (must be 0).

