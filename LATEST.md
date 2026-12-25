# LPM Package Manager Benchmarks — 2026-12-25-daily

Generated at `2026-12-25T13:33:52.098Z` · Mode: **daily** · Runner: `ubuntu-24.04-arm` (Linux arm64, ext4) · [Workflow run](https://github.com/lpm-dev/benchmarks/actions/runs/51770969475)

- Completed cells: **3**
- LPM Nightly: `v0.91.0-nightly.20261225.321.dd2c1a7` · LPM Stable: `v0.90.0`
- Managers: **12** on `default` (`lpm`, `lpm-stable`, `bun`, `pnpm`, `pnpm13` [global virtual store], `npm`, `nub`, `deno`, `vlt`, `upm`, `yarn`, `aube` [`trustPolicy=off`]); **11 MRA-capable** on `1d`/`3d`/`7d` (`vlt` marked `N/A`).

> [!WARNING]
> **7 potential LPM Nightly regression(s) >15% detected:**

| Fixture | Policy | State | Metric | Baseline | Change |
| --- | --- | --- | --- | --- | ---: |
| peer-heavy-storybook | default | First install | rss_mib | prev (2026-12-24-daily) | **156.7 MiB → 193.1 MiB (+23.2%)** |
| peer-heavy-storybook | default | First install | rss_mib | rolling 2-run median | **158.3 MiB → 193.1 MiB (+21.9%)** |
| peer-heavy-storybook | default | Expired meta | wall_ms | prev (2026-12-24-daily) | **262 ms → 315 ms (+20.2%)** |
| peer-heavy-storybook | default | CI cold | rss_mib | prev (2026-12-24-daily) | **78.7 MiB → 97 MiB (+23.3%)** |
| peer-heavy-storybook | default | CI cold | rss_mib | rolling 2-run median | **78 MiB → 97 MiB (+24.3%)** |
| create-t3-turbo | default | CI cold | rss_mib | prev (2026-12-24-daily) | **142.8 MiB → 179 MiB (+25.3%)** |
| create-t3-turbo | default | CI cold | rss_mib | rolling 2-run median | **141.2 MiB → 179 MiB (+26.8%)** |

## Head-to-Head Summary (Product Defaults)

### T3 App (25 direct deps)

| State | LPM nightly (ms / vs 2026-12-24-daily) | LPM stable (ms) | Bun (ms) | pnpm 12 (ms) | pnpm 13 global (ms) | Aube (ms) | Nightly / Bun | Nightly / pnpm13 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install | 707 (-19.0%) | 1,101 | 745 | 1,600 | 1,599 | 3,791 | 0.95× | 0.44× |
| Fresh / warm | 35 (-25.5%) | 48 | 85 | 189 | 133 | 232 | 0.41× | 0.26× |
| Stale cache (2h) | 166 (-17.8%) | 479 | 266 | 190 | 126 | Unsup. | 0.62× | 1.32× |
| Expired meta | 164 (-6.3%) | 507 | 275 | 325 | 270 | Unsup. | 0.60× | 0.61× |
| CI cold | 547 (-27.0%) | 776 | 540 | 1,429 | 1,219 | 776 | 1.01× | 0.45× |
| CI warm | 23 (-32.4%) | 33 | 71 | 133 | 49 | 95 | 0.32× | 0.47× |
| Installed / cache gone | 5 (0.0%) | 4 | 6 | 10 | 678 | 6 | 0.83× | 0.01× |
| Up to date | 5 (0.0%) | 4 | 7 | 11 | 53 | 6 | 0.71× | 0.09× |

### Peer-Heavy Storybook + Radix (62 direct deps)

| State | LPM nightly (ms / vs 2026-12-24-daily) | LPM stable (ms) | Bun (ms) | pnpm 12 (ms) | pnpm 13 global (ms) | Aube (ms) | Nightly / Bun | Nightly / pnpm13 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install | 1,051 (-9.6%) | 1,707 | 944 | 1,915 | 2,021 | 1,864 | 1.11× | 0.52× |
| Fresh / warm | 131 (+0.8%) | 216 | 122 | 455 | 354 | 576 | 1.07× | 0.37× |
| Stale cache (2h) | 313 (+3.3%) | 633 | 396 | 454 | 352 | Unsup. | 0.79× | 0.89× |
| Expired meta | 315 (+20.2%) | 589 | 436 | 602 | 511 | Unsup. | 0.72× | 0.62× |
| CI cold | 596 (+6.6%) | 834 | 452 | 1,243 | 1,322 | 663 | 1.32× | 0.45× |
| CI warm | 66 (-17.5%) | 147 | 83 | 271 | 100 | 204 | 0.80× | 0.66× |
| Installed / cache gone | 7 (+40.0%) | 7 | 17 | 15 | 1,531 | 9 | 0.41× | 0.00× |
| Up to date | 7 (+40.0%) | 7 | 16 | 15 | 102 | 10 | 0.44× | 0.07× |

### Monorepo create-t3-turbo (14 workspace packages + catalogs)

| State | LPM nightly (ms / vs 2026-12-24-daily) | LPM stable (ms) | Bun (ms) | pnpm 12 (ms) | pnpm 13 global (ms) | Aube (ms) | Nightly / Bun | Nightly / pnpm13 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install | 3,443 (-24.7%) | 8,542 | 3,008 | 7,017 | 7,449 | 8,011 | 1.14× | 0.46× |
| Fresh / warm | 382 (-41.6%) | 1,006 | 804 | 1,509 | 902 | 1,698 | 0.48× | 0.42× |
| Stale cache (2h) | 834 (-22.9%) | 1,513 | 1,377 | 1,522 | 918 | Unsup. | 0.61× | 0.91× |
| Expired meta | 767 (-20.5%) | 1,584 | 1,394 | 2,498 | 1,926 | Unsup. | 0.55× | 0.40× |
| CI cold | 2,527 (-30.6%) | 6,261 | 1,986 | 4,045 | 4,176 | 2,524 | 1.27× | 0.61× |
| CI warm | 207 (-56.3%) | 679 | 698 | 1,130 | 269 | 717 | 0.30× | 0.77× |
| Installed / cache gone | 14 (+7.7%) | 13 | 33 | 20 | 3,191 | 12 | 0.42× | 0.00× |
| Up to date | 9 (+12.5%) | 8 | 33 | 19 | 258 | 12 | 0.27× | 0.03× |

---

## Environment & Network Preflight

- Host: `linux-arm64`, kernel `7.0.0-1020-azure`, CPU `unknown`, RAM 15,941.4 MiB, filesystem `ext4`
- Node: `v26.15.0` · Samples per cell: **5** (+ 3 LPM timing diagnostics)

| Cell | Elapsed (min) | next-16.1.0.tgz (Mbps) | drizzle-orm-0.41.0.tgz (Mbps) |
| --- | ---: | ---: | ---: |
| create-t3-turbo-default | 180.8 | 1561.9 | 119 |
| peer-heavy-storybook-default | 91.3 | 1575.4 | 118.3 |
| t3-install-default | 62.7 | 1253.1 | 84.1 |

---

## T3 App (25 direct deps)

### Product defaults (no --min-release-age)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 707 | 35 | 166 | 164 | 547 | 23 | 5 | 5 |
| LPM (stable) | 1,101 | 48 | 479 | 507 | 776 | 33 | 4 | 4 |
| Bun | 745 | 85 | 266 | 275 | 540 | 71 | 6 | 7 |
| pnpm 12 | 1,600 | 189 | 190 | 325 | 1,429 | 133 | 10 | 11 |
| pnpm 13 (global) | 1,599 | 133 | 126 | 270 | 1,219 | 49 | 678 | 53 |
| npm | 12,167 | 5,571 | 7,951 | 7,925 | 4,489 | 3,818 | 719 | 429 |
| Nub | 4,104 | 954 | Unsupported | Unsupported | 1,039 | 134 | 14 | 15 |
| Deno | 3,407 | 217 | Unsupported | Unsupported | 1,929 | 132 | 11 | 10 |
| vlt | 5,269 | 405 | Unsupported | Unsupported | 1,443 | 353 | 175 | 176 |
| UPM | 6,670 | 189 | Unsupported | Unsupported | 7,207 | 139 | 25 | 25 |
| Yarn 6 | 3,066 | 739 | Unsupported | Unsupported | 1,538 | 330 | 1,390 | 7 |
| Aube | 3,791 | 232 | Unsupported | Unsupported | 776 | 95 | 6 | 6 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 100.4 | 38.6 | 47.2 | 47.3 | 86.1 | 29.2 | 14.7 | 14.7 |
| LPM (stable) | 119.7 | 53.4 | 61.7 | 61.6 | 88.5 | 40.5 | 16 | 16 |
| Bun | 192.6 | 61.8 | 72.3 | 72.6 | 91 | 20.7 | 19.4 | 19.4 |
| pnpm 12 | 725.7 | 427.2 | 454.8 | 421.8 | 669 | 162.9 | 37.6 | 37.7 |
| pnpm 13 (global) | 758.7 | 515.6 | 440.6 | 449.9 | 714.1 | 153.9 | 342.5 | 160.9 |
| npm | 513.2 | 834.9 | 809.1 | 835.7 | 459.7 | 754.7 | 180.6 | 157.7 |
| Nub | 1,096.5 | 499.8 | Unsupported | Unsupported | 797.6 | 137.5 | 35.4 | 36.5 |
| Deno | 713.7 | 223.2 | Unsupported | Unsupported | 444.4 | 31.2 | 26.4 | 26.4 |
| vlt | 1,014.6 | 146.4 | Unsupported | Unsupported | 699.3 | 118 | 97.8 | 97.1 |
| UPM | 806.2 | 132.6 | Unsupported | Unsupported | 544.2 | 111.8 | 51.5 | 51.5 |
| Yarn 6 | 1,041 | 484.8 | Unsupported | Unsupported | 660.5 | 247.4 | 656.5 | 15.7 |
| Aube | 916.2 | 555.3 | Unsupported | Unsupported | 366.7 | 100.1 | 21.5 | 26.4 |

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

_Artifacts: [summary.md](suites/2026-12-25-daily/runs/t3-install-default/summary.md) · [summary.json](suites/2026-12-25-daily/runs/t3-install-default/summary.json) · [plan.json](suites/2026-12-25-daily/runs/t3-install-default/plan.json)_

---

## Peer-Heavy Storybook + Radix (62 direct deps)

### Product defaults (no --min-release-age)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 1,051 | 131 | 313 | 315 | 596 | 66 | 7 | 7 |
| LPM (stable) | 1,707 | 216 | 633 | 589 | 834 | 147 | 7 | 7 |
| Bun | 944 | 122 | 396 | 436 | 452 | 83 | 17 | 16 |
| pnpm 12 | 1,915 | 455 | 454 | 602 | 1,243 | 271 | 15 | 15 |
| pnpm 13 (global) | 2,021 | 354 | 352 | 511 | 1,322 | 100 | 1,531 | 102 |
| npm | 25,653 | 11,899 | 16,929 | 17,005 | 9,901 | 5,387 | 4,069 | 1,132 |
| Nub | 3,961 | 1,780 | Unsupported | Unsupported | 1,147 | 258 | 24 | 23 |
| Deno | 2,654 | 414 | Unsupported | Unsupported | 1,687 | 226 | 132 | 31 |
| vlt | 6,786 | 1,110 | Unsupported | Unsupported | 1,826 | 803 | 251 | 253 |
| UPM | 3,394 | 533 | Unsupported | Unsupported | 1,957 | 342 | 39 | 40 |
| Yarn 6 | 2,520 | 962 | Unsupported | Unsupported | 930 | 346 | 737 | 17 |
| Aube | 1,864 | 576 | Unsupported | Unsupported | 663 | 204 | 9 | 10 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 193.1 | 63.6 | 105.5 | 104.5 | 97 | 34 | 14.7 | 14.7 |
| LPM (stable) | 190.7 | 96.3 | 107.8 | 107.2 | 100.1 | 46.6 | 16 | 16 |
| Bun | 236 | 112.5 | 137.6 | 137 | 62.1 | 22 | 20.7 | 20.7 |
| pnpm 12 | 936.8 | 670.2 | 708.2 | 602 | 713.9 | 201.3 | 37.5 | 37.6 |
| pnpm 13 (global) | 985.5 | 753.3 | 755.7 | 647 | 748.9 | 180 | 403.3 | 199.3 |
| npm | 589.1 | 765 | 756.7 | 757.8 | 445.3 | 621.3 | 264.1 | 222 |
| Nub | 1,994.7 | 948.9 | Unsupported | Unsupported | 1,686 | 155.5 | 37.2 | 37.2 |
| Deno | 578.8 | 339.2 | Unsupported | Unsupported | 198 | 35.3 | 37.6 | 31.8 |
| vlt | 962.6 | 211.1 | Unsupported | Unsupported | 437 | 149.9 | 96.8 | 96.8 |
| UPM | 848.5 | 201.2 | Unsupported | Unsupported | 434.9 | 110.9 | 52.1 | 52 |
| Yarn 6 | 1,011.1 | 385.6 | Unsupported | Unsupported | 322.4 | 124.7 | 326.9 | 25.4 |
| Aube | 1,468.2 | 904.2 | Unsupported | Unsupported | 346.7 | 105.9 | 26.2 | 26.2 |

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

_Artifacts: [summary.md](suites/2026-12-25-daily/runs/peer-heavy-storybook-default/summary.md) · [summary.json](suites/2026-12-25-daily/runs/peer-heavy-storybook-default/summary.json) · [plan.json](suites/2026-12-25-daily/runs/peer-heavy-storybook-default/plan.json)_

---

## Monorepo create-t3-turbo (14 workspace packages + catalogs)

### Product defaults (no --min-release-age)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 3,443 | 382 | 834 | 767 | 2,527 | 207 | 14 | 9 |
| LPM (stable) | 8,542 | 1,006 | 1,513 | 1,584 | 6,261 | 679 | 13 | 8 |
| Bun | 3,008 | 804 | 1,377 | 1,394 | 1,986 | 698 | 33 | 33 |
| pnpm 12 | 7,017 | 1,509 | 1,522 | 2,498 | 4,045 | 1,130 | 20 | 19 |
| pnpm 13 (global) | 7,449 | 902 | 918 | 1,926 | 4,176 | 269 | 3,191 | 258 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 10,352 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 8,011 | 1,698 | Unsupported | Unsupported | 2,524 | 717 | 12 | 12 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 281.3 | 112.4 | 149.4 | 158.1 | 179 | 73.4 | 18.3 | 16.7 |
| LPM (stable) | 303.9 | 188.8 | 224.8 | 221.7 | 232.6 | 112.7 | 18.3 | 17.3 |
| Bun | 427.8 | 187.2 | 206.1 | 205.2 | 280.1 | 26.5 | 25.1 | 24.9 |
| pnpm 12 | 1,238.9 | 1,167.5 | 1,223.7 | 959.5 | 1,072.8 | 325.7 | 42.2 | 42.3 |
| pnpm 13 (global) | 1,288.5 | 1,249.1 | 1,241.8 | 1,096.8 | 1,115.5 | 302.6 | 595.7 | 317 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 3,860.6 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 2,530.1 | 1,658.4 | Unsupported | Unsupported | 471.1 | 181.8 | 25.5 | 25.4 |

**Median `node_modules` entries (lstat, symlinks not followed)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 344 | 344 | 344 | 344 | 344 | 344 | 344 | 344 |
| LPM (stable) | 406 | 406 | 406 | 406 | 403 | 403 | 406 | 406 |
| Bun | 87,234 | 87,238 | 87,243 | 87,244 | 87,244 | 87,241 | 87,236 | 87,235 |
| pnpm 12 | 99,503 | 99,503 | 99,503 | 99,503 | 99,503 | 99,503 | 99,503 | 99,503 |
| pnpm 13 (global) | 1,549 | 1,549 | 1,549 | 1,549 | 1,549 | 1,549 | 1,549 | 1,549 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 86,360 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 86,619 | 86,619 | Unsupported | Unsupported | 86,310 | 86,310 | 86,619 | 86,619 |

_Artifacts: [summary.md](suites/2026-12-25-daily/runs/create-t3-turbo-default/summary.md) · [summary.json](suites/2026-12-25-daily/runs/create-t3-turbo-default/summary.json) · [plan.json](suites/2026-12-25-daily/runs/create-t3-turbo-default/plan.json)_

---

## Tool Versions & Fixture Fingerprints

| Manager | Pinned release | Reported `--version` | Binary SHA-256 |
| --- | --- | --- | --- |
| LPM (nightly) | `v0.91.0-nightly.20261225.321.dd2c1a7` | lpm 0.91.0-nightly.20261225.321.dd2c1a7 | `30c9572bce850377…` |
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

