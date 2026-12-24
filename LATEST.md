# LPM Package Manager Benchmarks — 2026-12-24-daily

Generated at `2026-12-24T13:48:15.041Z` · Mode: **daily** · Runner: `ubuntu-24.04-arm` (Linux arm64, ext4) · [Workflow run](https://github.com/lpm-dev/benchmarks/actions/runs/51564802799)

- Completed cells: **3**
- LPM Nightly: `v0.91.0-nightly.20261223.319.541d3fa` · LPM Stable: `v0.90.0`
- Managers: **12** on `default` (`lpm`, `lpm-stable`, `bun`, `pnpm`, `pnpm13` [global virtual store], `npm`, `nub`, `deno`, `vlt`, `upm`, `yarn`, `aube` [`trustPolicy=off`]); **11 MRA-capable** on `1d`/`3d`/`7d` (`vlt` marked `N/A`).

> [!WARNING]
> **6 potential LPM Nightly regression(s) >15% detected:**

| Fixture | Policy | State | Metric | Baseline | Change |
| --- | --- | --- | --- | --- | ---: |
| create-t3-turbo | default | First install | wall_ms | prev (2026-12-23-0418-manual-full) | **3,753 ms → 4,570 ms (+21.8%)** |
| create-t3-turbo | default | Fresh / warm | wall_ms | prev (2026-12-23-0418-manual-full) | **419 ms → 654 ms (+56.1%)** |
| create-t3-turbo | default | Stale cache (2h) | wall_ms | prev (2026-12-23-0418-manual-full) | **767 ms → 1,082 ms (+41.1%)** |
| create-t3-turbo | default | Expired meta | wall_ms | prev (2026-12-23-0418-manual-full) | **819 ms → 965 ms (+17.8%)** |
| create-t3-turbo | default | CI cold | wall_ms | prev (2026-12-23-0418-manual-full) | **2,846 ms → 3,641 ms (+27.9%)** |
| create-t3-turbo | default | CI warm | wall_ms | prev (2026-12-23-0418-manual-full) | **266 ms → 474 ms (+78.2%)** |

## Head-to-Head Summary (Product Defaults)

### T3 App (25 direct deps)

| State | LPM nightly (ms / vs 2026-12-23-0418-manual-full) | LPM stable (ms) | Bun (ms) | pnpm 12 (ms) | pnpm 13 global (ms) | Aube (ms) | Nightly / Bun | Nightly / pnpm13 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install | 873 (-22.5%) | 866 | 739 | 1,596 | 1,615 | 4,058 | 1.18× | 0.54× |
| Fresh / warm | 47 (-24.2%) | 48 | 89 | 197 | 133 | 242 | 0.53× | 0.35× |
| Stale cache (2h) | 202 (-16.9%) | 341 | 224 | 191 | 134 | Unsup. | 0.90× | 1.51× |
| Expired meta | 175 (-39.0%) | 344 | 222 | 300 | 235 | Unsup. | 0.79× | 0.74× |
| CI cold | 749 (-18.4%) | 734 | 506 | 1,265 | 1,151 | 746 | 1.48× | 0.65× |
| CI warm | 34 (-24.4%) | 34 | 73 | 137 | 52 | 96 | 0.47× | 0.65× |
| Installed / cache gone | 5 (-16.7%) | 4 | 7 | 11 | 637 | 5 | 0.71× | 0.01× |
| Up to date | 5 (-16.7%) | 4 | 6 | 11 | 53 | 5 | 0.83× | 0.09× |

### Peer-Heavy Storybook + Radix (62 direct deps)

| State | LPM nightly (ms / vs 2026-12-23-0418-manual-full) | LPM stable (ms) | Bun (ms) | pnpm 12 (ms) | pnpm 13 global (ms) | Aube (ms) | Nightly / Bun | Nightly / pnpm13 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install | 1,163 (-25.1%) | 1,368 | 798 | 1,837 | 1,955 | 1,732 | 1.46× | 0.59× |
| Fresh / warm | 130 (-45.1%) | 134 | 95 | 345 | 251 | 465 | 1.37× | 0.52× |
| Stale cache (2h) | 303 (-40.0%) | 462 | 374 | 352 | 264 | Unsup. | 0.81× | 1.15× |
| Expired meta | 262 (-33.3%) | 503 | 367 | 537 | 470 | Unsup. | 0.71× | 0.56× |
| CI cold | 559 (-31.7%) | 618 | 324 | 1,054 | 1,068 | 511 | 1.73× | 0.52× |
| CI warm | 80 (-45.6%) | 82 | 65 | 206 | 74 | 164 | 1.23× | 1.08× |
| Installed / cache gone | 5 (-28.6%) | 5 | 13 | 12 | 1,169 | 8 | 0.38× | 0.00× |
| Up to date | 5 (-28.6%) | 5 | 13 | 12 | 77 | 7 | 0.38× | 0.06× |

### Monorepo create-t3-turbo (14 workspace packages + catalogs)

| State | LPM nightly (ms / vs 2026-12-23-0418-manual-full) | LPM stable (ms) | Bun (ms) | pnpm 12 (ms) | pnpm 13 global (ms) | Aube (ms) | Nightly / Bun | Nightly / pnpm13 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install | 4,570 (+21.8%) | 7,985 | 2,949 | 7,919 | 8,471 | 8,265 | 1.55× | 0.54× |
| Fresh / warm | 654 (+56.1%) | 944 | 797 | 1,506 | 831 | 1,653 | 0.82× | 0.79× |
| Stale cache (2h) | 1,082 (+41.1%) | 1,497 | 1,397 | 1,486 | 852 | Unsup. | 0.77× | 1.27× |
| Expired meta | 965 (+17.8%) | 1,454 | 1,413 | 2,406 | 1,827 | Unsup. | 0.68× | 0.53× |
| CI cold | 3,641 (+27.9%) | 6,046 | 1,954 | 3,947 | 4,081 | 2,524 | 1.86× | 0.89× |
| CI warm | 474 (+78.2%) | 656 | 704 | 1,099 | 248 | 720 | 0.67× | 1.91× |
| Installed / cache gone | 13 (+44.4%) | 13 | 31 | 19 | 3,046 | 12 | 0.42× | 0.00× |
| Up to date | 8 (+60.0%) | 8 | 30 | 18 | 250 | 11 | 0.27× | 0.03× |

---

## Environment & Network Preflight

- Host: `linux-arm64`, kernel `7.0.0-1020-azure`, CPU `unknown`, RAM 15,941.4 MiB, filesystem `ext4`
- Node: `v26.15.0` · Samples per cell: **5** (+ 3 LPM timing diagnostics)

| Cell | Elapsed (min) | next-16.1.0.tgz (Mbps) | drizzle-orm-0.41.0.tgz (Mbps) |
| --- | ---: | ---: | ---: |
| create-t3-turbo-default | 203.9 | 1666.8 | 113.3 |
| peer-heavy-storybook-default | 70.7 | 1904.2 | 139.2 |
| t3-install-default | 64.4 | 1810.7 | 112.2 |

---

## T3 App (25 direct deps)

### Product defaults (no --min-release-age)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 873 | 47 | 202 | 175 | 749 | 34 | 5 | 5 |
| LPM (stable) | 866 | 48 | 341 | 344 | 734 | 34 | 4 | 4 |
| Bun | 739 | 89 | 224 | 222 | 506 | 73 | 7 | 6 |
| pnpm 12 | 1,596 | 197 | 191 | 300 | 1,265 | 137 | 11 | 11 |
| pnpm 13 (global) | 1,615 | 133 | 134 | 235 | 1,151 | 52 | 637 | 53 |
| npm | 12,283 | 5,647 | 7,532 | 7,501 | 4,578 | 3,915 | 642 | 387 |
| Nub | 4,946 | 903 | Unsupported | Unsupported | 963 | 143 | 15 | 15 |
| Deno | 2,826 | 224 | Unsupported | Unsupported | 1,569 | 133 | 11 | 10 |
| vlt | 5,818 | 414 | Unsupported | Unsupported | 1,554 | 368 | 181 | 179 |
| UPM | 3,441 | 186 | Unsupported | Unsupported | 3,494 | 147 | 26 | 27 |
| Yarn 6 | 3,251 | 747 | Unsupported | Unsupported | 1,397 | 336 | 1,312 | 7 |
| Aube | 4,058 | 242 | Unsupported | Unsupported | 746 | 96 | 5 | 5 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 97.2 | 42.5 | 50.9 | 51 | 79.2 | 31.9 | 14.4 | 14.4 |
| LPM (stable) | 116.8 | 53.6 | 62.9 | 64.1 | 94.6 | 40.4 | 16 | 16 |
| Bun | 198.7 | 61.6 | 74.7 | 73.7 | 103.5 | 20.8 | 19.6 | 19.6 |
| pnpm 12 | 704.5 | 435.8 | 452.2 | 405.7 | 694.9 | 162.9 | 37.6 | 37.6 |
| pnpm 13 (global) | 766.2 | 488.5 | 472.5 | 451.9 | 706.5 | 154 | 354.5 | 171 |
| npm | 520.5 | 843.9 | 821.3 | 843.8 | 450.2 | 748.4 | 188.4 | 156.8 |
| Nub | 1,171.6 | 497.9 | Unsupported | Unsupported | 838 | 127.6 | 37.2 | 37.2 |
| Deno | 723.5 | 222.9 | Unsupported | Unsupported | 470.8 | 31.3 | 26.4 | 26.4 |
| vlt | 958.3 | 146.2 | Unsupported | Unsupported | 706.8 | 118 | 96.8 | 96.3 |
| UPM | 793.6 | 136.4 | Unsupported | Unsupported | 556.8 | 112.4 | 51.3 | 51.3 |
| Yarn 6 | 1,030.2 | 467.6 | Unsupported | Unsupported | 664 | 246 | 655.6 | 15.7 |
| Aube | 897.8 | 555.2 | Unsupported | Unsupported | 364.8 | 102 | 23.1 | 21 |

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
| UPM | 21,875 | 21,875 | Unsupported | Unsupported | 21,875 | 21,875 | 21,875 | 21,875 |
| Yarn 6 | 20,314 | 20,314 | Unsupported | Unsupported | 20,314 | 20,314 | 20,314 | 20,314 |
| Aube | 20,808 | 20,808 | Unsupported | Unsupported | 20,618 | 20,618 | 20,808 | 20,808 |

_Artifacts: [summary.md](suites/2026-12-24-daily/runs/t3-install-default/summary.md) · [summary.json](suites/2026-12-24-daily/runs/t3-install-default/summary.json) · [plan.json](suites/2026-12-24-daily/runs/t3-install-default/plan.json)_

---

## Peer-Heavy Storybook + Radix (62 direct deps)

### Product defaults (no --min-release-age)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 1,163 | 130 | 303 | 262 | 559 | 80 | 5 | 5 |
| LPM (stable) | 1,368 | 134 | 462 | 503 | 618 | 82 | 5 | 5 |
| Bun | 798 | 95 | 374 | 367 | 324 | 65 | 13 | 13 |
| pnpm 12 | 1,837 | 345 | 352 | 537 | 1,054 | 206 | 12 | 12 |
| pnpm 13 (global) | 1,955 | 251 | 264 | 470 | 1,068 | 74 | 1,169 | 77 |
| npm | 19,432 | 7,590 | 12,752 | 12,707 | 5,959 | 2,964 | 3,129 | 737 |
| Nub | 3,658 | 1,644 | Unsupported | Unsupported | 860 | 198 | 19 | 19 |
| Deno | 2,776 | 315 | Unsupported | Unsupported | 1,131 | 171 | 115 | 24 |
| vlt | 4,857 | 742 | Unsupported | Unsupported | 1,243 | 537 | 179 | 178 |
| UPM | 2,478 | 362 | Unsupported | Unsupported | 1,500 | 241 | 28 | 28 |
| Yarn 6 | 2,148 | 748 | Unsupported | Unsupported | 742 | 266 | 677 | 13 |
| Aube | 1,732 | 465 | Unsupported | Unsupported | 511 | 164 | 8 | 7 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 156.7 | 67.2 | 112.4 | 111.8 | 78.7 | 37.9 | 14.4 | 14.4 |
| LPM (stable) | 189.6 | 95.1 | 105.2 | 103.8 | 97.8 | 45.9 | 16 | 16 |
| Bun | 230.1 | 112.3 | 134.8 | 132.1 | 54.7 | 22.1 | 20.4 | 20.6 |
| pnpm 12 | 986.3 | 711.7 | 785.1 | 636.4 | 723.9 | 201.3 | 37.6 | 37.6 |
| pnpm 13 (global) | 1,052.6 | 730 | 774.9 | 681 | 700.5 | 174.1 | 400.9 | 201.3 |
| npm | 586.5 | 761.9 | 755.3 | 759.5 | 447.4 | 614.5 | 263.8 | 217.1 |
| Nub | 2,185.3 | 964.9 | Unsupported | Unsupported | 1,676.3 | 147.6 | 37.2 | 37.2 |
| Deno | 560.5 | 339 | Unsupported | Unsupported | 195.2 | 35.5 | 37.8 | 31.9 |
| vlt | 994.9 | 206.1 | Unsupported | Unsupported | 435.5 | 150.6 | 97.2 | 97.2 |
| UPM | 876.3 | 200.6 | Unsupported | Unsupported | 418.9 | 111.7 | 52.1 | 52.1 |
| Yarn 6 | 1,030.1 | 380.6 | Unsupported | Unsupported | 309.1 | 126.5 | 316.6 | 25.4 |
| Aube | 1,469.6 | 899.6 | Unsupported | Unsupported | 354.8 | 110 | 26.2 | 26.2 |

**Median `node_modules` entries (lstat, symlinks not followed)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 80 | 80 | 80 | 80 | 80 | 80 | 80 | 80 |
| LPM (stable) | 80 | 80 | 80 | 80 | 80 | 80 | 80 | 80 |
| Bun | 24,479 | 24,479 | 24,479 | 24,479 | 24,479 | 24,479 | 24,479 | 24,479 |
| pnpm 12 | 27,170 | 27,170 | 27,170 | 27,170 | 27,170 | 27,170 | 27,170 | 27,170 |
| pnpm 13 (global) | 570 | 570 | 570 | 570 | 570 | 570 | 570 | 570 |
| npm | 24,265 | 24,265 | 24,265 | 24,265 | 24,265 | 24,265 | 24,265 | 24,265 |
| Nub | 26,779 | 26,779 | Unsupported | Unsupported | 26,779 | 26,779 | 26,779 | 26,779 |
| Deno | 26,832 | 26,832 | Unsupported | Unsupported | 26,832 | 26,832 | 26,832 | 26,832 |
| vlt | 27,083 | 27,083 | Unsupported | Unsupported | 27,083 | 27,083 | 27,083 | 27,083 |
| UPM | 26,926 | 26,926 | Unsupported | Unsupported | 26,926 | 26,926 | 26,926 | 26,926 |
| Yarn 6 | 24,534 | 24,534 | Unsupported | Unsupported | 24,534 | 24,534 | 24,534 | 24,534 |
| Aube | 26,777 | 26,777 | Unsupported | Unsupported | 26,702 | 26,702 | 26,777 | 26,777 |

_Artifacts: [summary.md](suites/2026-12-24-daily/runs/peer-heavy-storybook-default/summary.md) · [summary.json](suites/2026-12-24-daily/runs/peer-heavy-storybook-default/summary.json) · [plan.json](suites/2026-12-24-daily/runs/peer-heavy-storybook-default/plan.json)_

---

## Monorepo create-t3-turbo (14 workspace packages + catalogs)

### Product defaults (no --min-release-age)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 4,570 | 654 | 1,082 | 965 | 3,641 | 474 | 13 | 8 |
| LPM (stable) | 7,985 | 944 | 1,497 | 1,454 | 6,046 | 656 | 13 | 8 |
| Bun | 2,949 | 797 | 1,397 | 1,413 | 1,954 | 704 | 31 | 30 |
| pnpm 12 | 7,919 | 1,506 | 1,486 | 2,406 | 3,947 | 1,099 | 19 | 18 |
| pnpm 13 (global) | 8,471 | 831 | 852 | 1,827 | 4,081 | 248 | 3,046 | 250 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 10,407 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 8,265 | 1,653 | Unsupported | Unsupported | 2,524 | 720 | 12 | 11 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 282 | 121.3 | 175.5 | 170.5 | 142.8 | 69.8 | 18.3 | 16.5 |
| LPM (stable) | 281.9 | 188.8 | 226.3 | 225.1 | 229.8 | 113.9 | 18.3 | 17.3 |
| Bun | 476.7 | 187.3 | 205.6 | 204.8 | 271 | 26.5 | 25.1 | 24.9 |
| pnpm 12 | 1,223.1 | 1,287.4 | 1,194.7 | 997 | 1,112.4 | 325.2 | 44.4 | 42.2 |
| pnpm 13 (global) | 1,342.6 | 1,277.8 | 1,195.1 | 1,089.9 | 1,127.6 | 300.4 | 590.7 | 313.7 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 3,662.5 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 2,562.8 | 1,687.8 | Unsupported | Unsupported | 471.3 | 179.8 | 25.4 | 25.5 |

**Median `node_modules` entries (lstat, symlinks not followed)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 342 | 342 | 342 | 342 | 342 | 342 | 342 | 342 |
| LPM (stable) | 406 | 406 | 406 | 406 | 403 | 403 | 406 | 406 |
| Bun | 87,244 | 87,234 | 87,240 | 87,236 | 87,245 | 87,242 | 87,239 | 87,240 |
| pnpm 12 | 99,696 | 99,696 | 99,696 | 99,696 | 99,696 | 99,696 | 99,696 | 99,696 |
| pnpm 13 (global) | 1,549 | 1,549 | 1,549 | 1,549 | 1,549 | 1,549 | 1,549 | 1,549 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 86,553 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 86,812 | 86,812 | Unsupported | Unsupported | 86,503 | 86,503 | 86,812 | 86,812 |

_Artifacts: [summary.md](suites/2026-12-24-daily/runs/create-t3-turbo-default/summary.md) · [summary.json](suites/2026-12-24-daily/runs/create-t3-turbo-default/summary.json) · [plan.json](suites/2026-12-24-daily/runs/create-t3-turbo-default/plan.json)_

---

## Tool Versions & Fixture Fingerprints

| Manager | Pinned release | Reported `--version` | Binary SHA-256 |
| --- | --- | --- | --- |
| LPM (nightly) | `v0.91.0-nightly.20261223.319.541d3fa` | lpm 0.91.0-nightly.20261223.319.541d3fa | `1bce702c3b024427…` |
| LPM (stable) | `v0.90.0` | lpm 0.90.0 | `bde7f187994d84b5…` |
| Bun | `bun-v1.5.0` | 1.5.0 | `7f88e16aa5cf5a68…` |
| pnpm 12 | `12.30.1` | 12.30.1 | `4b4d3a99be88789f…` |
| pnpm 13 (global) | `13.0.0-alpha.0` | 13.0.0-alpha.0 | `50f5500681ec5f09…` |
| npm | `12.2.3` | 12.2.3 | `8e5f6f3429f8cdbe…` |
| Nub | `v0.11.8` | v0.11.8 | `90d3b3237d18608d…` |
| Deno | `v2.9.10` | deno 2.9.10 (stable, release, aarch64-unknown-linux-gnu) | `a72e11920836981a…` |
| vlt | `1.10.1` | 1.10.1 | `d7af940e3d1cb87f…` |
| UPM | `1.5.1` | 1.5.1 | `99f34e8e9ef7cde2…` |
| Yarn 6 | `v6.0.0-rc.25` | 6.0.0-rc.25 | `2721bdc55d46879c…` |
| Aube | `v2.13.0` | 2.13.0 linux-arm64 (2026-12-20) | `7b32fe235e7ba220…` |

- **t3-install**: `package.json` SHA-256 `fa994042232e39e73fd1c4436c5e90974b47c4656e9c4a742c3988c6097b9871`, tree SHA-256 `f6b4bd260297c11344d1938eb94dab64d8e00528a509fdb274a3313666943a99`
- **peer-heavy-storybook**: `package.json` SHA-256 `5e8b03af750f844f72ee443169b7a427e7cb87df15904bfe478ac661877e1fa8`, tree SHA-256 `5a84cd680607aa7608e04144d1fb295f702c96e8e13cdd97d690a6f24decd365`
- **create-t3-turbo**: `package.json` SHA-256 `570e771d0a5d2a226c849049de578343f17b6091237dd817fe86a99cd412ad8d`, tree SHA-256 `0badfa22a9308afec78d347e23c3b557f1e19a0df2077c5f3c18ee3f18d5e2c7`, 13 workspace members

### Credential scan

Scanned 17 files: **0 token matches** (must be 0).

