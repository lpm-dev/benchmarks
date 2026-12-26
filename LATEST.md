# LPM Package Manager Benchmarks — 2026-12-26-daily

Generated at `2026-12-26T12:10:14.230Z` · Mode: **daily** · Runner: `ubuntu-24.04-arm` (Linux arm64, ext4) · [Workflow run](https://github.com/lpm-dev/benchmarks/actions/runs/51931399439)

- Completed cells: **3**
- LPM Nightly: `v0.91.0-nightly.20261225.321.dd2c1a7` · LPM Stable: `v0.91.0`
- Managers: **12** on `default` (`lpm`, `lpm-stable`, `bun`, `pnpm`, `pnpm13` [global virtual store], `npm`, `nub`, `deno`, `vlt`, `upm`, `yarn`, `aube` [`trustPolicy=off`]); **11 MRA-capable** on `1d`/`3d`/`7d` (`vlt` marked `N/A`).

> [!WARNING]
> **8 potential LPM Nightly regression(s) >15% detected:**

| Fixture | Policy | State | Metric | Baseline | Change |
| --- | --- | --- | --- | --- | ---: |
| t3-install | default | Stale cache (2h) | wall_ms | prev (2026-12-25-daily) | **166 ms → 201 ms (+21.1%)** |
| t3-install | default | Expired meta | wall_ms | prev (2026-12-25-daily) | **164 ms → 191 ms (+16.5%)** |
| t3-install | default | CI cold | rss_mib | prev (2026-12-25-daily) | **86.1 MiB → 102 MiB (+18.6%)** |
| t3-install | default | CI cold | rss_mib | rolling 4-run median | **79.5 MiB → 102 MiB (+28.4%)** |
| peer-heavy-storybook | default | First install | rss_mib | rolling 3-run median | **159.9 MiB → 184.3 MiB (+15.2%)** |
| peer-heavy-storybook | default | Stale cache (2h) | wall_ms | prev (2026-12-25-daily) | **313 ms → 421 ms (+34.5%)** |
| peer-heavy-storybook | default | Stale cache (2h) | wall_ms | rolling 3-run median | **313 ms → 421 ms (+34.5%)** |
| peer-heavy-storybook | default | CI cold | rss_mib | rolling 3-run median | **78.7 MiB → 103.3 MiB (+31.3%)** |

## Head-to-Head Summary (Product Defaults)

### T3 App (25 direct deps)

| State | LPM nightly (ms / vs 2026-12-25-daily) | LPM stable (ms) | Bun (ms) | pnpm 12 (ms) | pnpm 13 global (ms) | Aube (ms) | Nightly / Bun | Nightly / pnpm13 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install | 740 (+4.7%) | 738 | 875 | 1,712 | 1,755 | 3,936 | 0.85× | 0.42× |
| Fresh / warm | 50 (+42.9%) | 51 | 114 | 264 | 187 | 314 | 0.44× | 0.27× |
| Stale cache (2h) | 201 (+21.1%) | 207 | 258 | 255 | 200 | Unsup. | 0.78× | 1.00× |
| Expired meta | 191 (+16.5%) | 199 | 264 | 378 | 286 | Unsup. | 0.72× | 0.67× |
| CI cold | 623 (+13.9%) | 617 | 699 | 1,510 | 1,472 | 901 | 0.89× | 0.42× |
| CI warm | 33 (+43.5%) | 32 | 94 | 181 | 71 | 120 | 0.35× | 0.46× |
| Installed / cache gone | 7 (+40.0%) | 6 | 9 | 14 | 827 | 7 | 0.78× | 0.01× |
| Up to date | 6 (+20.0%) | 6 | 9 | 15 | 74 | 8 | 0.67× | 0.08× |

### Peer-Heavy Storybook + Radix (62 direct deps)

| State | LPM nightly (ms / vs 2026-12-25-daily) | LPM stable (ms) | Bun (ms) | pnpm 12 (ms) | pnpm 13 global (ms) | Aube (ms) | Nightly / Bun | Nightly / pnpm13 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install | 1,167 (+11.0%) | 1,148 | 959 | 2,072 | 2,161 | 2,065 | 1.22× | 0.54× |
| Fresh / warm | 146 (+11.5%) | 145 | 129 | 498 | 379 | 645 | 1.13× | 0.39× |
| Stale cache (2h) | 421 (+34.5%) | 354 | 427 | 496 | 386 | Unsup. | 0.99× | 1.09× |
| Expired meta | 324 (+2.9%) | 305 | 417 | 661 | 540 | Unsup. | 0.78× | 0.60× |
| CI cold | 650 (+9.1%) | 651 | 473 | 1,298 | 1,363 | 705 | 1.37× | 0.48× |
| CI warm | 67 (+1.5%) | 65 | 82 | 298 | 108 | 214 | 0.82× | 0.62× |
| Installed / cache gone | 7 (0.0%) | 7 | 18 | 16 | 1,586 | 10 | 0.39× | 0.00× |
| Up to date | 7 (0.0%) | 7 | 17 | 16 | 108 | 10 | 0.41× | 0.06× |

### Monorepo create-t3-turbo (14 workspace packages + catalogs)

| State | LPM nightly (ms / vs 2026-12-25-daily) | LPM stable (ms) | Bun (ms) | pnpm 12 (ms) | pnpm 13 global (ms) | Aube (ms) | Nightly / Bun | Nightly / pnpm13 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install | 3,449 (+0.2%) | 3,356 | 3,040 | 7,007 | 7,518 | 8,758 | 1.13× | 0.46× |
| Fresh / warm | 376 (-1.6%) | 370 | 825 | 1,559 | 873 | 1,714 | 0.46× | 0.43× |
| Stale cache (2h) | 770 (-7.7%) | 840 | 1,520 | 1,548 | 904 | Unsup. | 0.51× | 0.85× |
| Expired meta | 794 (+3.5%) | 823 | 1,518 | 2,645 | 2,107 | Unsup. | 0.52× | 0.38× |
| CI cold | 2,525 (-0.1%) | 2,504 | 1,990 | 3,800 | 4,198 | 2,561 | 1.27× | 0.60× |
| CI warm | 194 (-6.3%) | 197 | 714 | 1,142 | 265 | 722 | 0.27× | 0.73× |
| Installed / cache gone | 13 (-7.1%) | 13 | 31 | 19 | 3,203 | 12 | 0.42× | 0.00× |
| Up to date | 8 (-11.1%) | 8 | 31 | 18 | 245 | 13 | 0.26× | 0.03× |

---

## Environment & Network Preflight

- Host: `linux-arm64`, kernel `7.0.0-1020-azure`, CPU `unknown`, RAM 15,941.5 MiB, filesystem `ext4`
- Node: `v26.15.0` · Samples per cell: **5** (+ 3 LPM timing diagnostics)

| Cell | Elapsed (min) | next-16.1.0.tgz (Mbps) | drizzle-orm-0.41.0.tgz (Mbps) |
| --- | ---: | ---: | ---: |
| create-t3-turbo-default | 130.7 | 1296.8 | 93.6 |
| peer-heavy-storybook-default | 87.3 | 1551 | 128.1 |
| t3-install-default | 76.4 | 1640 | 127.3 |

---

## T3 App (25 direct deps)

### Product defaults (no --min-release-age)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 740 | 50 | 201 | 191 | 623 | 33 | 7 | 6 |
| LPM (stable) | 738 | 51 | 207 | 199 | 617 | 32 | 6 | 6 |
| Bun | 875 | 114 | 258 | 264 | 699 | 94 | 9 | 9 |
| pnpm 12 | 1,712 | 264 | 255 | 378 | 1,510 | 181 | 14 | 15 |
| pnpm 13 (global) | 1,755 | 187 | 200 | 286 | 1,472 | 71 | 827 | 74 |
| npm | 16,840 | 9,303 | 11,264 | 11,292 | 8,470 | 6,782 | 1,021 | 690 |
| Nub | 4,831 | 1,457 | Unsupported | Unsupported | 1,207 | 174 | 17 | 17 |
| Deno | 3,233 | 309 | Unsupported | Unsupported | 1,985 | 170 | 15 | 15 |
| vlt | 6,633 | 645 | Unsupported | Unsupported | 2,131 | 516 | 253 | 254 |
| UPM | 4,561 | 307 | Unsupported | Unsupported | 4,128 | 206 | 38 | 38 |
| Yarn 6 | 3,143 | 917 | Unsupported | Unsupported | 1,740 | 392 | 1,541 | 9 |
| Aube | 3,936 | 314 | Unsupported | Unsupported | 901 | 120 | 7 | 8 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 103.1 | 38.2 | 47.6 | 46.9 | 102 | 29 | 14.7 | 14.7 |
| LPM (stable) | 104.8 | 39.7 | 47.5 | 47.8 | 93.4 | 30.3 | 15.9 | 15.9 |
| Bun | 195.2 | 61.3 | 74.7 | 74.6 | 81.1 | 20.8 | 19.3 | 19.6 |
| pnpm 12 | 425.7 | 320.3 | 316.5 | 317.5 | 418.7 | 125.8 | 36.1 | 36.1 |
| pnpm 13 (global) | 756.8 | 491.5 | 466.2 | 485.9 | 737.7 | 152 | 366.4 | 169 |
| npm | 513.3 | 843 | 845 | 844.5 | 446.3 | 754.1 | 183.1 | 156.9 |
| Nub | 1,061.8 | 564.6 | Unsupported | Unsupported | 833.2 | 117.4 | 32.9 | 32.9 |
| Deno | 743.3 | 223.8 | Unsupported | Unsupported | 483.7 | 31.5 | 26.4 | 26.3 |
| vlt | 1,039.9 | 146.8 | Unsupported | Unsupported | 710.3 | 117.7 | 96.5 | 96.4 |
| UPM | 807.4 | 136.7 | Unsupported | Unsupported | 540.2 | 112.2 | 51.4 | 51.4 |
| Yarn 6 | 1,051.5 | 471.8 | Unsupported | Unsupported | 675.6 | 246.6 | 679.9 | 15.7 |
| Aube | 912.6 | 554.9 | Unsupported | Unsupported | 366.7 | 102 | 24.3 | 24.4 |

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

_Artifacts: [summary.md](suites/2026-12-26-daily/runs/t3-install-default/summary.md) · [summary.json](suites/2026-12-26-daily/runs/t3-install-default/summary.json) · [plan.json](suites/2026-12-26-daily/runs/t3-install-default/plan.json)_

---

## Peer-Heavy Storybook + Radix (62 direct deps)

### Product defaults (no --min-release-age)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 1,167 | 146 | 421 | 324 | 650 | 67 | 7 | 7 |
| LPM (stable) | 1,148 | 145 | 354 | 305 | 651 | 65 | 7 | 7 |
| Bun | 959 | 129 | 427 | 417 | 473 | 82 | 18 | 17 |
| pnpm 12 | 2,072 | 498 | 496 | 661 | 1,298 | 298 | 16 | 16 |
| pnpm 13 (global) | 2,161 | 379 | 386 | 540 | 1,363 | 108 | 1,586 | 108 |
| npm | 26,415 | 12,530 | 17,721 | 17,693 | 10,391 | 5,605 | 4,241 | 1,230 |
| Nub | 3,090 | 2,885 | Unsupported | Unsupported | 1,242 | 266 | 23 | 23 |
| Deno | 2,403 | 449 | Unsupported | Unsupported | 1,583 | 227 | 135 | 34 |
| vlt | 7,178 | 1,212 | Unsupported | Unsupported | 1,910 | 826 | 272 | 269 |
| UPM | 3,823 | 597 | Unsupported | Unsupported | 2,032 | 366 | 42 | 42 |
| Yarn 6 | 2,626 | 1,021 | Unsupported | Unsupported | 894 | 364 | 679 | 17 |
| Aube | 2,065 | 645 | Unsupported | Unsupported | 705 | 214 | 10 | 10 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 184.3 | 63.1 | 106.2 | 105.5 | 103.3 | 34 | 14.7 | 14.7 |
| LPM (stable) | 197.2 | 66 | 108 | 105.3 | 100.3 | 35.1 | 15.6 | 15.6 |
| Bun | 242.5 | 112.3 | 135.8 | 137.5 | 65.6 | 22.1 | 20.7 | 20.6 |
| pnpm 12 | 518.3 | 541.8 | 487.9 | 436.2 | 404.2 | 152.1 | 36 | 36 |
| pnpm 13 (global) | 976.4 | 717 | 744.5 | 641.7 | 719.2 | 176.1 | 407.6 | 203.1 |
| npm | 574.6 | 759.7 | 760.8 | 761.4 | 432.9 | 618.6 | 264.7 | 221 |
| Nub | 1,482.6 | 1,202.3 | Unsupported | Unsupported | 1,674.5 | 133.3 | 39.5 | 41.5 |
| Deno | 578.1 | 340 | Unsupported | Unsupported | 231.5 | 35.4 | 37.9 | 31.8 |
| vlt | 981.2 | 208 | Unsupported | Unsupported | 432.9 | 148.5 | 96.8 | 96.6 |
| UPM | 872.8 | 198.2 | Unsupported | Unsupported | 433.3 | 110.1 | 52.1 | 52.2 |
| Yarn 6 | 1,020.7 | 379 | Unsupported | Unsupported | 319.5 | 128.5 | 344.5 | 25.4 |
| Aube | 1,432.6 | 898.8 | Unsupported | Unsupported | 352.8 | 116 | 24.3 | 24 |

**Median `node_modules` entries (lstat, symlinks not followed)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 80 | 80 | 80 | 80 | 80 | 80 | 80 | 80 |
| LPM (stable) | 80 | 80 | 80 | 80 | 80 | 80 | 80 | 80 |
| Bun | 24,528 | 24,528 | 24,528 | 24,528 | 24,528 | 24,528 | 24,528 | 24,528 |
| pnpm 12 | 27,170 | 27,170 | 27,170 | 27,170 | 27,170 | 27,170 | 27,170 | 27,170 |
| pnpm 13 (global) | 570 | 570 | 570 | 570 | 570 | 570 | 570 | 570 |
| npm | 24,314 | 24,314 | 24,314 | 24,314 | 24,314 | 24,314 | 24,314 | 24,314 |
| Nub | 26,779 | 26,779 | Unsupported | Unsupported | 26,779 | 26,779 | 26,779 | 26,779 |
| Deno | 26,832 | 26,832 | Unsupported | Unsupported | 26,832 | 26,832 | 26,832 | 26,832 |
| vlt | 27,143 | 27,143 | Unsupported | Unsupported | 27,143 | 27,143 | 27,143 | 27,143 |
| UPM | 26,926 | 26,926 | Unsupported | Unsupported | 26,926 | 26,926 | 26,926 | 26,926 |
| Yarn 6 | 24,534 | 24,534 | Unsupported | Unsupported | 24,534 | 24,534 | 24,534 | 24,534 |
| Aube | 26,777 | 26,777 | Unsupported | Unsupported | 26,702 | 26,702 | 26,777 | 26,777 |

_Artifacts: [summary.md](suites/2026-12-26-daily/runs/peer-heavy-storybook-default/summary.md) · [summary.json](suites/2026-12-26-daily/runs/peer-heavy-storybook-default/summary.json) · [plan.json](suites/2026-12-26-daily/runs/peer-heavy-storybook-default/plan.json)_

---

## Monorepo create-t3-turbo (14 workspace packages + catalogs)

### Product defaults (no --min-release-age)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 3,449 | 376 | 770 | 794 | 2,525 | 194 | 13 | 8 |
| LPM (stable) | 3,356 | 370 | 840 | 823 | 2,504 | 197 | 13 | 8 |
| Bun | 3,040 | 825 | 1,520 | 1,518 | 1,990 | 714 | 31 | 31 |
| pnpm 12 | 7,007 | 1,559 | 1,548 | 2,645 | 3,800 | 1,142 | 19 | 18 |
| pnpm 13 (global) | 7,518 | 873 | 904 | 2,107 | 4,198 | 265 | 3,203 | 245 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 9,504 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 8,758 | 1,714 | Unsupported | Unsupported | 2,561 | 722 | 12 | 13 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 266.1 | 115.1 | 153.3 | 149.9 | 163.7 | 73.5 | 18.2 | 16.7 |
| LPM (stable) | 267.7 | 113 | 152.7 | 153.9 | 168.7 | 75.2 | 19.6 | 18.7 |
| Bun | 475.8 | 187.5 | 205.7 | 204.5 | 250.4 | 26.5 | 25.1 | 25.1 |
| pnpm 12 | 759.1 | 842 | 865.1 | 674.1 | 630.5 | 222.6 | 41.1 | 40.9 |
| pnpm 13 (global) | 1,316.4 | 1,266 | 1,136 | 1,076.7 | 1,142.4 | 306.4 | 589.9 | 325.1 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 3,496.9 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 2,546.6 | 1,689.2 | Unsupported | Unsupported | 466.8 | 173.8 | 25.4 | 25.4 |

**Median `node_modules` entries (lstat, symlinks not followed)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 344 | 344 | 344 | 344 | 344 | 344 | 344 | 344 |
| LPM (stable) | 344 | 344 | 344 | 344 | 344 | 344 | 344 | 344 |
| Bun | 87,310 | 87,311 | 87,311 | 87,308 | 87,317 | 87,306 | 87,305 | 87,315 |
| pnpm 12 | 99,503 | 99,503 | 99,503 | 99,503 | 99,503 | 99,503 | 99,503 | 99,503 |
| pnpm 13 (global) | 1,549 | 1,549 | 1,549 | 1,549 | 1,549 | 1,549 | 1,549 | 1,549 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 86,361 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 86,619 | 86,619 | Unsupported | Unsupported | 86,310 | 86,310 | 86,619 | 86,619 |

_Artifacts: [summary.md](suites/2026-12-26-daily/runs/create-t3-turbo-default/summary.md) · [summary.json](suites/2026-12-26-daily/runs/create-t3-turbo-default/summary.json) · [plan.json](suites/2026-12-26-daily/runs/create-t3-turbo-default/plan.json)_

---

## Tool Versions & Fixture Fingerprints

| Manager | Pinned release | Reported `--version` | Binary SHA-256 |
| --- | --- | --- | --- |
| LPM (nightly) | `v0.91.0-nightly.20261225.321.dd2c1a7` | lpm 0.91.0-nightly.20261225.321.dd2c1a7 | `30c9572bce850377…` |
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
| Aube | `v2.13.0` | 2.13.0 linux-arm64 (2026-12-20) | `7b32fe235e7ba220…` |

- **t3-install**: `package.json` SHA-256 `fa994042232e39e73fd1c4436c5e90974b47c4656e9c4a742c3988c6097b9871`, tree SHA-256 `f6b4bd260297c11344d1938eb94dab64d8e00528a509fdb274a3313666943a99`
- **peer-heavy-storybook**: `package.json` SHA-256 `5e8b03af750f844f72ee443169b7a427e7cb87df15904bfe478ac661877e1fa8`, tree SHA-256 `5a84cd680607aa7608e04144d1fb295f702c96e8e13cdd97d690a6f24decd365`
- **create-t3-turbo**: `package.json` SHA-256 `570e771d0a5d2a226c849049de578343f17b6091237dd817fe86a99cd412ad8d`, tree SHA-256 `0badfa22a9308afec78d347e23c3b557f1e19a0df2077c5f3c18ee3f18d5e2c7`, 13 workspace members

### Credential scan

Scanned 17 files: **0 token matches** (must be 0).

