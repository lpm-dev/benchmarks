# LPM Package Manager Benchmarks — 2026-12-28-daily

Generated at `2026-12-28T12:54:43.410Z` · Mode: **daily** · Runner: `ubuntu-24.04-arm` (Linux arm64, ext4) · [Workflow run](https://github.com/lpm-dev/benchmarks/actions/runs/52285602968)

- Completed cells: **3**
- LPM Nightly: `v0.92.0-nightly.20261227.327.1db9551` · LPM Stable: `v0.91.0`
- Managers: **12** on `default` (`lpm`, `lpm-stable`, `bun`, `pnpm`, `pnpm13` [global virtual store], `npm`, `nub`, `deno`, `vlt`, `upm`, `yarn`, `aube` [`trustPolicy=off`]); **11 MRA-capable** on `1d`/`3d`/`7d` (`vlt` marked `N/A`).

> [!WARNING]
> **1 potential LPM Nightly regression(s) >15% detected:**

| Fixture | Policy | State | Metric | Baseline | Change |
| --- | --- | --- | --- | --- | ---: |
| t3-install | default | Stale cache (2h) | wall_ms | prev (2026-12-27-weekly) | **156 ms → 185 ms (+18.6%)** |

## Head-to-Head Summary (Product Defaults)

### T3 App (25 direct deps)

| State | LPM nightly (ms / vs 2026-12-27-weekly) | LPM stable (ms) | Bun (ms) | pnpm 12 (ms) | pnpm 13 global (ms) | Aube (ms) | Nightly / Bun | Nightly / pnpm13 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install | 777 (+6.1%) | 743 | 872 | 1,659 | 1,763 | 4,053 | 0.89× | 0.44× |
| Fresh / warm | 47 (+2.2%) | 51 | 115 | 254 | 193 | 294 | 0.41× | 0.24× |
| Stale cache (2h) | 185 (+18.6%) | 182 | 265 | 249 | 187 | Unsup. | 0.70× | 0.99× |
| Expired meta | 167 (+8.4%) | 168 | 255 | 350 | 299 | Unsup. | 0.65× | 0.56× |
| CI cold | 624 (+1.8%) | 587 | 704 | 1,464 | 1,411 | 907 | 0.89× | 0.44× |
| CI warm | 28 (0.0%) | 33 | 89 | 177 | 75 | 123 | 0.31× | 0.37× |
| Installed / cache gone | 7 (0.0%) | 7 | 9 | 16 | 815 | 7 | 0.78× | 0.01× |
| Up to date | 7 (0.0%) | 7 | 9 | 15 | 76 | 8 | 0.78× | 0.09× |

### Peer-Heavy Storybook + Radix (62 direct deps)

| State | LPM nightly (ms / vs 2026-12-27-weekly) | LPM stable (ms) | Bun (ms) | pnpm 12 (ms) | pnpm 13 global (ms) | Aube (ms) | Nightly / Bun | Nightly / pnpm13 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install | 1,193 (+4.5%) | 1,191 | 953 | 1,618 | 1,734 | 1,359 | 1.25× | 0.69× |
| Fresh / warm | 123 (-3.9%) | 139 | 130 | 464 | 337 | 448 | 0.95× | 0.36× |
| Stale cache (2h) | 304 (-17.2%) | 299 | 483 | 459 | 344 | Unsup. | 0.63× | 0.88× |
| Expired meta | 295 (+7.7%) | 292 | 451 | 653 | 511 | Unsup. | 0.65× | 0.58× |
| CI cold | 617 (-2.4%) | 634 | 464 | 1,431 | 1,503 | 674 | 1.33× | 0.41× |
| CI warm | 45 (-4.3%) | 65 | 86 | 299 | 103 | 206 | 0.52× | 0.44× |
| Installed / cache gone | 7 (-12.5%) | 7 | 17 | 16 | 1,918 | 10 | 0.41× | 0.00× |
| Up to date | 7 (-12.5%) | 7 | 17 | 15 | 104 | 10 | 0.41× | 0.07× |

### Monorepo create-t3-turbo (14 workspace packages + catalogs)

| State | LPM nightly (ms / vs 2026-12-27-weekly) | LPM stable (ms) | Bun (ms) | pnpm 12 (ms) | pnpm 13 global (ms) | Aube (ms) | Nightly / Bun | Nightly / pnpm13 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install | 2,928 (-6.7%) | 3,118 | 2,754 | 5,904 | 6,466 | 6,870 | 1.06× | 0.45× |
| Fresh / warm | 319 (-5.6%) | 337 | 796 | 1,434 | 778 | 1,344 | 0.40× | 0.41× |
| Stale cache (2h) | 799 (-9.7%) | 718 | 1,333 | 1,481 | 792 | Unsup. | 0.60× | 1.01× |
| Expired meta | 783 (-6.5%) | 669 | 1,383 | 2,301 | 1,702 | Unsup. | 0.57× | 0.46× |
| CI cold | 2,118 (-13.6%) | 2,248 | 1,833 | 3,431 | 3,587 | 2,345 | 1.16× | 0.59× |
| CI warm | 136 (-2.2%) | 181 | 689 | 1,128 | 234 | 691 | 0.20× | 0.58× |
| Installed / cache gone | 13 (+8.3%) | 13 | 30 | 18 | 2,929 | 11 | 0.43× | 0.00× |
| Up to date | 8 (0.0%) | 8 | 30 | 17 | 232 | 12 | 0.27× | 0.03× |

---

## Environment & Network Preflight

- Host: `linux-arm64`, kernel `7.0.0-1020-azure`, CPU `unknown`, RAM 15,941.5 MiB, filesystem `ext4`
- Node: `v26.15.0` · Samples per cell: **5** (+ 3 LPM timing diagnostics)

| Cell | Elapsed (min) | next-16.1.0.tgz (Mbps) | drizzle-orm-0.41.0.tgz (Mbps) |
| --- | ---: | ---: | ---: |
| create-t3-turbo-default | 68.3 | 1896.5 | 130.4 |
| peer-heavy-storybook-default | 84.3 | 1816.7 | 124.2 |
| t3-install-default | 60.3 | 1913.2 | 130.9 |

---

## T3 App (25 direct deps)

### Product defaults (no --min-release-age)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 777 | 47 | 185 | 167 | 624 | 28 | 7 | 7 |
| LPM (stable) | 743 | 51 | 182 | 168 | 587 | 33 | 7 | 7 |
| Bun | 872 | 115 | 265 | 255 | 704 | 89 | 9 | 9 |
| pnpm 12 | 1,659 | 254 | 249 | 350 | 1,464 | 177 | 16 | 15 |
| pnpm 13 (global) | 1,763 | 193 | 187 | 299 | 1,411 | 75 | 815 | 76 |
| npm | 17,541 | 9,348 | 11,331 | 11,482 | 8,437 | 6,773 | 1,050 | 731 |
| Nub | 4,813 | 996 | Unsupported | Unsupported | 1,216 | 171 | 17 | 18 |
| Deno | 3,190 | 294 | Unsupported | Unsupported | 1,938 | 166 | 15 | 16 |
| vlt | 6,872 | 635 | Unsupported | Unsupported | 2,179 | 527 | 260 | 259 |
| UPM | 4,475 | 296 | Unsupported | Unsupported | 4,160 | 203 | 39 | 39 |
| Yarn 6 | 3,197 | 901 | Unsupported | Unsupported | 1,685 | 396 | 1,566 | 9 |
| Aube | 4,053 | 294 | Unsupported | Unsupported | 907 | 123 | 7 | 8 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 102.4 | 39.1 | 47.2 | 46.7 | 83.9 | 29.4 | 15.7 | 15.7 |
| LPM (stable) | 104.2 | 39.7 | 48 | 48.1 | 90.3 | 30.3 | 15.9 | 15.9 |
| Bun | 196.6 | 61.2 | 72.8 | 73.5 | 79.1 | 20.8 | 19.6 | 19.3 |
| pnpm 12 | 426.4 | 321.5 | 320.4 | 300.9 | 437.2 | 123.8 | 36.1 | 36.1 |
| pnpm 13 (global) | 762.6 | 485.7 | 477.6 | 485.1 | 680.1 | 154 | 358.6 | 167.1 |
| npm | 498.2 | 843.5 | 844.4 | 843.7 | 449.8 | 755.5 | 180.2 | 155.5 |
| Nub | 1,177.6 | 499.6 | Unsupported | Unsupported | 849.3 | 115.3 | 33 | 32.9 |
| Deno | 745 | 223.1 | Unsupported | Unsupported | 495.9 | 31.4 | 26.4 | 26.3 |
| vlt | 969 | 147.1 | Unsupported | Unsupported | 712.7 | 118.1 | 96.9 | 96.8 |
| UPM | 786 | 135.1 | Unsupported | Unsupported | 548.5 | 113.3 | 51.4 | 51.4 |
| Yarn 6 | 1,009.2 | 470.3 | Unsupported | Unsupported | 675.1 | 247.6 | 682.5 | 15.8 |
| Aube | 737 | 428.7 | Unsupported | Unsupported | 361.1 | 101.9 | 23.7 | 22.1 |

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

_Artifacts: [summary.md](suites/2026-12-28-daily/runs/t3-install-default/summary.md) · [summary.json](suites/2026-12-28-daily/runs/t3-install-default/summary.json) · [plan.json](suites/2026-12-28-daily/runs/t3-install-default/plan.json)_

---

## Peer-Heavy Storybook + Radix (62 direct deps)

### Product defaults (no --min-release-age)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 1,193 | 123 | 304 | 295 | 617 | 45 | 7 | 7 |
| LPM (stable) | 1,191 | 139 | 299 | 292 | 634 | 65 | 7 | 7 |
| Bun | 953 | 130 | 483 | 451 | 464 | 86 | 17 | 17 |
| pnpm 12 | 1,618 | 464 | 459 | 653 | 1,431 | 299 | 16 | 15 |
| pnpm 13 (global) | 1,734 | 337 | 344 | 511 | 1,503 | 103 | 1,918 | 104 |
| npm | 26,118 | 12,280 | 18,110 | 17,950 | 10,073 | 5,440 | 4,098 | 1,155 |
| Nub | 3,858 | 1,751 | Unsupported | Unsupported | 1,203 | 260 | 23 | 23 |
| Deno | 2,520 | 426 | Unsupported | Unsupported | 1,529 | 243 | 137 | 32 |
| vlt | 6,697 | 1,144 | Unsupported | Unsupported | 1,863 | 810 | 258 | 256 |
| UPM | 3,824 | 571 | Unsupported | Unsupported | 1,998 | 343 | 40 | 39 |
| Yarn 6 | 2,604 | 981 | Unsupported | Unsupported | 975 | 345 | 726 | 17 |
| Aube | 1,359 | 448 | Unsupported | Unsupported | 674 | 206 | 10 | 10 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 172 | 63.8 | 104.4 | 104.8 | 98.3 | 34.9 | 15.5 | 15.4 |
| LPM (stable) | 187.5 | 64.3 | 104.7 | 106 | 100.1 | 35.1 | 15.6 | 15.8 |
| Bun | 249.5 | 111 | 139.2 | 138.4 | 63.6 | 22.1 | 20.7 | 20.6 |
| pnpm 12 | 554.9 | 493.1 | 462.8 | 428.7 | 449.4 | 150.3 | 36 | 36 |
| pnpm 13 (global) | 994.2 | 690.5 | 683.9 | 607.5 | 755.6 | 180.2 | 477.9 | 203.2 |
| npm | 573.3 | 762.2 | 764.3 | 762.8 | 458.8 | 625.1 | 264.9 | 219.7 |
| Nub | 2,324.4 | 1,006.2 | Unsupported | Unsupported | 1,669.1 | 131.3 | 39.5 | 41.5 |
| Deno | 524.9 | 333.8 | Unsupported | Unsupported | 213.8 | 35.5 | 37.9 | 31.9 |
| vlt | 988.2 | 209.3 | Unsupported | Unsupported | 455.2 | 149.3 | 96.8 | 97.3 |
| UPM | 886.5 | 199.7 | Unsupported | Unsupported | 412.4 | 109.7 | 52.2 | 52.2 |
| Yarn 6 | 1,028 | 383.8 | Unsupported | Unsupported | 314.2 | 124 | 339.3 | 25.5 |
| Aube | 901.8 | 560.9 | Unsupported | Unsupported | 359.3 | 113.7 | 26.1 | 26.1 |

**Median `node_modules` entries (lstat, symlinks not followed)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 80 | 80 | 80 | 80 | 80 | 80 | 80 | 80 |
| LPM (stable) | 80 | 80 | 80 | 80 | 80 | 80 | 80 | 80 |
| Bun | 24,528 | 24,528 | 24,528 | 24,528 | 24,528 | 24,528 | 24,528 | 24,528 |
| pnpm 12 | 27,230 | 27,230 | 27,230 | 27,230 | 27,230 | 27,230 | 27,230 | 27,230 |
| pnpm 13 (global) | 570 | 570 | 570 | 570 | 570 | 570 | 570 | 570 |
| npm | 24,314 | 24,314 | 24,314 | 24,314 | 24,314 | 24,314 | 24,314 | 24,314 |
| Nub | 26,839 | 26,839 | Unsupported | Unsupported | 26,839 | 26,839 | 26,839 | 26,839 |
| Deno | 26,892 | 26,892 | Unsupported | Unsupported | 26,892 | 26,892 | 26,892 | 26,892 |
| vlt | 27,143 | 27,143 | Unsupported | Unsupported | 27,143 | 27,143 | 27,143 | 27,143 |
| UPM | 26,986 | 26,986 | Unsupported | Unsupported | 26,986 | 26,986 | 26,986 | 26,986 |
| Yarn 6 | 25,015 | 25,015 | Unsupported | Unsupported | 25,015 | 25,015 | 25,015 | 25,015 |
| Aube | 26,837 | 26,837 | Unsupported | Unsupported | 26,762 | 26,762 | 26,837 | 26,837 |

_Artifacts: [summary.md](suites/2026-12-28-daily/runs/peer-heavy-storybook-default/summary.md) · [summary.json](suites/2026-12-28-daily/runs/peer-heavy-storybook-default/summary.json) · [plan.json](suites/2026-12-28-daily/runs/peer-heavy-storybook-default/plan.json)_

---

## Monorepo create-t3-turbo (14 workspace packages + catalogs)

### Product defaults (no --min-release-age)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 2,928 | 319 | 799 | 783 | 2,118 | 136 | 13 | 8 |
| LPM (stable) | 3,118 | 337 | 718 | 669 | 2,248 | 181 | 13 | 8 |
| Bun | 2,754 | 796 | 1,333 | 1,383 | 1,833 | 689 | 30 | 30 |
| pnpm 12 | 5,904 | 1,434 | 1,481 | 2,301 | 3,431 | 1,128 | 18 | 17 |
| pnpm 13 (global) | 6,466 | 778 | 792 | 1,702 | 3,587 | 234 | 2,929 | 232 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 9,378 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 6,870 | 1,344 | Unsupported | Unsupported | 2,345 | 691 | 11 | 12 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 254.4 | 117.1 | 147.5 | 148 | 135.8 | 62.2 | 18.7 | 17.9 |
| LPM (stable) | 276.6 | 113.8 | 154.4 | 152.5 | 164.4 | 74.1 | 19.6 | 18.8 |
| Bun | 427.5 | 187.2 | 205.7 | 204.1 | 266.9 | 26.5 | 24.9 | 25.1 |
| pnpm 12 | 752 | 843.5 | 851.2 | 687.1 | 630.3 | 224.6 | 40.9 | 40.9 |
| pnpm 13 (global) | 1,322.9 | 1,226.8 | 1,208.5 | 995 | 1,079.2 | 296.4 | 585 | 318.7 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 3,958.3 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 1,961.1 | 1,280.5 | Unsupported | Unsupported | 473.2 | 183.2 | 25.4 | 25.4 |

**Median `node_modules` entries (lstat, symlinks not followed)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 344 | 344 | 344 | 344 | 344 | 344 | 344 | 344 |
| LPM (stable) | 344 | 344 | 344 | 344 | 344 | 344 | 344 | 344 |
| Bun | 87,306 | 87,316 | 87,312 | 87,312 | 87,319 | 87,314 | 87,309 | 87,318 |
| pnpm 12 | 99,575 | 99,575 | 99,575 | 99,575 | 99,575 | 99,575 | 99,575 | 99,575 |
| pnpm 13 (global) | 1,549 | 1,549 | 1,549 | 1,549 | 1,549 | 1,549 | 1,549 | 1,549 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 86,433 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 86,691 | 86,691 | Unsupported | Unsupported | 86,382 | 86,382 | 86,691 | 86,691 |

_Artifacts: [summary.md](suites/2026-12-28-daily/runs/create-t3-turbo-default/summary.md) · [summary.json](suites/2026-12-28-daily/runs/create-t3-turbo-default/summary.json) · [plan.json](suites/2026-12-28-daily/runs/create-t3-turbo-default/plan.json)_

---

## Tool Versions & Fixture Fingerprints

| Manager | Pinned release | Reported `--version` | Binary SHA-256 |
| --- | --- | --- | --- |
| LPM (nightly) | `v0.92.0-nightly.20261227.327.1db9551` | lpm 0.92.0-nightly.20261227.327.1db9551 | `c28e7a1ed6778fce…` |
| LPM (stable) | `v0.91.0` | lpm 0.91.0 | `a42fe02b72dcc0ac…` |
| Bun | `bun-v1.5.0` | 1.5.0 | `7f88e16aa5cf5a68…` |
| pnpm 12 | `12.31.0` | 12.31.0 | `aa00bf6bf915f96d…` |
| pnpm 13 (global) | `13.0.0-alpha.0` | 13.0.0-alpha.0 | `50f5500681ec5f09…` |
| npm | `12.2.3` | 12.2.3 | `8e5f6f3429f8cdbe…` |
| Nub | `v0.11.9` | v0.11.9 | `2e914ecbe61449bc…` |
| Deno | `v2.9.10` | deno 2.9.10 (stable, release, aarch64-unknown-linux-gnu) | `a72e11920836981a…` |
| vlt | `1.10.1` | 1.10.1 | `d7af940e3d1cb87f…` |
| UPM | `1.5.1` | 1.5.1 | `99f34e8e9ef7cde2…` |
| Yarn 6 | `v6.0.0-rc.25` | 6.0.0-rc.25 | `2721bdc55d46879c…` |
| Aube | `v2.14.0` | 2.14.0 linux-arm64 (2026-12-27) | `8a55c458cbd12078…` |

- **t3-install**: `package.json` SHA-256 `fa994042232e39e73fd1c4436c5e90974b47c4656e9c4a742c3988c6097b9871`, tree SHA-256 `f6b4bd260297c11344d1938eb94dab64d8e00528a509fdb274a3313666943a99`
- **peer-heavy-storybook**: `package.json` SHA-256 `5e8b03af750f844f72ee443169b7a427e7cb87df15904bfe478ac661877e1fa8`, tree SHA-256 `5a84cd680607aa7608e04144d1fb295f702c96e8e13cdd97d690a6f24decd365`
- **create-t3-turbo**: `package.json` SHA-256 `570e771d0a5d2a226c849049de578343f17b6091237dd817fe86a99cd412ad8d`, tree SHA-256 `0badfa22a9308afec78d347e23c3b557f1e19a0df2077c5f3c18ee3f18d5e2c7`, 13 workspace members

### Credential scan

Scanned 17 files: **0 token matches** (must be 0).

