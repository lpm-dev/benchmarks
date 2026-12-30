# LPM Package Manager Benchmarks — 2026-12-30-daily

Generated at `2026-12-30T12:16:52.675Z` · Mode: **daily** · Runner: `ubuntu-24.04-arm` (Linux arm64, ext4) · [Workflow run](https://github.com/lpm-dev/benchmarks/actions/runs/52733529195)

- Completed cells: **3**
- LPM Nightly: `v0.92.0-nightly.20261230.330.90d1e1a` · LPM Stable: `v0.91.0`
- Managers: **12** on `default` (`lpm`, `lpm-stable`, `bun`, `pnpm`, `pnpm13` [global virtual store], `npm`, `nub`, `deno`, `vlt`, `upm`, `yarn`, `aube` [`trustPolicy=off`]); **11 MRA-capable** on `1d`/`3d`/`7d` (`vlt` marked `N/A`).

> [!WARNING]
> **36 potential LPM Nightly regression(s) >15% detected:**

| Fixture | Policy | State | Metric | Baseline | Change |
| --- | --- | --- | --- | --- | ---: |
| t3-install | default | First install | rss_mib | prev (2026-12-28-daily) | **102.4 MiB → 163.4 MiB (+59.5%)** |
| t3-install | default | First install | rss_mib | rolling 5-run median | **102.4 MiB → 163.4 MiB (+59.5%)** |
| t3-install | default | Fresh / warm | wall_ms | prev (2026-12-28-daily) | **47 ms → 89 ms (+89.4%)** |
| t3-install | default | Fresh / warm | wall_ms | rolling 5-run median | **47 ms → 89 ms (+89.4%)** |
| t3-install | default | Expired meta | wall_ms | prev (2026-12-28-daily) | **167 ms → 201 ms (+20.4%)** |
| t3-install | default | Expired meta | wall_ms | rolling 5-run median | **167 ms → 201 ms (+20.4%)** |
| t3-install | default | CI cold | rss_mib | prev (2026-12-28-daily) | **83.9 MiB → 227.7 MiB (+171.3%)** |
| t3-install | default | CI cold | rss_mib | rolling 5-run median | **85.2 MiB → 227.7 MiB (+167.4%)** |
| t3-install | default | CI warm | wall_ms | prev (2026-12-28-daily) | **28 ms → 72 ms (+157.1%)** |
| t3-install | default | CI warm | wall_ms | rolling 5-run median | **28 ms → 72 ms (+157.1%)** |
| peer-heavy-storybook | default | Fresh / warm | wall_ms | prev (2026-12-28-daily) | **123 ms → 255 ms (+107.3%)** |
| peer-heavy-storybook | default | Fresh / warm | wall_ms | rolling 5-run median | **130 ms → 255 ms (+96.2%)** |
| peer-heavy-storybook | default | Stale cache (2h) | wall_ms | prev (2026-12-28-daily) | **304 ms → 406 ms (+33.6%)** |
| peer-heavy-storybook | default | Stale cache (2h) | wall_ms | rolling 5-run median | **313 ms → 406 ms (+29.7%)** |
| peer-heavy-storybook | default | Expired meta | wall_ms | prev (2026-12-28-daily) | **295 ms → 385 ms (+30.5%)** |
| peer-heavy-storybook | default | Expired meta | wall_ms | rolling 5-run median | **295 ms → 385 ms (+30.5%)** |
| peer-heavy-storybook | default | CI cold | rss_mib | prev (2026-12-28-daily) | **98.3 MiB → 113.1 MiB (+15.1%)** |
| peer-heavy-storybook | default | CI cold | rss_mib | rolling 5-run median | **97 MiB → 113.1 MiB (+16.6%)** |
| peer-heavy-storybook | default | CI warm | wall_ms | prev (2026-12-28-daily) | **45 ms → 187 ms (+315.6%)** |
| peer-heavy-storybook | default | CI warm | wall_ms | rolling 5-run median | **66 ms → 187 ms (+183.3%)** |
| create-t3-turbo | default | First install | rss_mib | prev (2026-12-28-daily) | **254.4 MiB → 301.4 MiB (+18.5%)** |
| create-t3-turbo | default | Fresh / warm | wall_ms | prev (2026-12-28-daily) | **319 ms → 1,064 ms (+233.5%)** |
| create-t3-turbo | default | Fresh / warm | wall_ms | rolling 5-run median | **376 ms → 1,064 ms (+183.0%)** |
| create-t3-turbo | default | Stale cache (2h) | wall_ms | prev (2026-12-28-daily) | **799 ms → 1,474 ms (+84.5%)** |
| create-t3-turbo | default | Stale cache (2h) | rss_mib | prev (2026-12-28-daily) | **147.5 MiB → 232.6 MiB (+57.7%)** |
| create-t3-turbo | default | Stale cache (2h) | wall_ms | rolling 5-run median | **834 ms → 1,474 ms (+76.7%)** |
| create-t3-turbo | default | Stale cache (2h) | rss_mib | rolling 5-run median | **150.4 MiB → 232.6 MiB (+54.6%)** |
| create-t3-turbo | default | Expired meta | wall_ms | prev (2026-12-28-daily) | **783 ms → 1,496 ms (+91.1%)** |
| create-t3-turbo | default | Expired meta | rss_mib | prev (2026-12-28-daily) | **148 MiB → 239.2 MiB (+61.6%)** |
| create-t3-turbo | default | Expired meta | wall_ms | rolling 5-run median | **794 ms → 1,496 ms (+88.4%)** |
| create-t3-turbo | default | Expired meta | rss_mib | rolling 5-run median | **150 MiB → 239.2 MiB (+59.5%)** |
| create-t3-turbo | default | CI cold | rss_mib | prev (2026-12-28-daily) | **135.8 MiB → 270.3 MiB (+99.0%)** |
| create-t3-turbo | default | CI cold | rss_mib | rolling 5-run median | **142.8 MiB → 270.3 MiB (+89.2%)** |
| create-t3-turbo | default | CI warm | wall_ms | prev (2026-12-28-daily) | **136 ms → 907 ms (+566.9%)** |
| create-t3-turbo | default | CI warm | rss_mib | prev (2026-12-28-daily) | **62.2 MiB → 76.8 MiB (+23.5%)** |
| create-t3-turbo | default | CI warm | wall_ms | rolling 5-run median | **194 ms → 907 ms (+367.5%)** |

## Head-to-Head Summary (Product Defaults)

### T3 App (25 direct deps)

| State | LPM nightly (ms / vs 2026-12-28-daily) | LPM stable (ms) | Bun (ms) | pnpm 12 (ms) | pnpm 13 global (ms) | Aube (ms) | Nightly / Bun | Nightly / pnpm13 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install | 702 (-9.7%) | 719 | 845 | 1,745 | 1,740 | 4,133 | 0.83× | 0.40× |
| Fresh / warm | 89 (+89.4%) | 48 | 117 | 251 | 186 | 287 | 0.76× | 0.48× |
| Stale cache (2h) | 182 (-1.6%) | 150 | 254 | 251 | 184 | Unsup. | 0.72× | 0.99× |
| Expired meta | 201 (+20.4%) | 182 | 252 | 368 | 270 | Unsup. | 0.80× | 0.74× |
| CI cold | 600 (-3.8%) | 584 | 620 | 1,543 | 1,376 | 884 | 0.97× | 0.44× |
| CI warm | 72 (+157.1%) | 32 | 84 | 179 | 71 | 115 | 0.86× | 1.01× |
| Installed / cache gone | 7 (0.0%) | 7 | 9 | 15 | 790 | 8 | 0.78× | 0.01× |
| Up to date | 7 (0.0%) | 6 | 8 | 15 | 73 | 8 | 0.88× | 0.10× |

### Peer-Heavy Storybook + Radix (62 direct deps)

| State | LPM nightly (ms / vs 2026-12-28-daily) | LPM stable (ms) | Bun (ms) | pnpm 12 (ms) | pnpm 13 global (ms) | Aube (ms) | Nightly / Bun | Nightly / pnpm13 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install | 946 (-20.7%) | 1,124 | 1,012 | 2,010 | 2,191 | 1,918 | 0.93× | 0.43× |
| Fresh / warm | 255 (+107.3%) | 146 | 128 | 498 | 384 | 630 | 1.99× | 0.66× |
| Stale cache (2h) | 406 (+33.6%) | 366 | 436 | 483 | 371 | Unsup. | 0.93× | 1.09× |
| Expired meta | 385 (+30.5%) | 291 | 406 | 662 | 552 | Unsup. | 0.95× | 0.70× |
| CI cold | 593 (-3.9%) | 643 | 470 | 1,256 | 1,290 | 701 | 1.26× | 0.46× |
| CI warm | 187 (+315.6%) | 69 | 89 | 307 | 112 | 226 | 2.10× | 1.67× |
| Installed / cache gone | 9 (+28.6%) | 7 | 20 | 17 | 1,581 | 10 | 0.45× | 0.01× |
| Up to date | 9 (+28.6%) | 7 | 19 | 17 | 119 | 11 | 0.47× | 0.08× |

### Monorepo create-t3-turbo (14 workspace packages + catalogs)

| State | LPM nightly (ms / vs 2026-12-28-daily) | LPM stable (ms) | Bun (ms) | pnpm 12 (ms) | pnpm 13 global (ms) | Aube (ms) | Nightly / Bun | Nightly / pnpm13 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install | 3,101 (+5.9%) | 3,185 | 2,912 | 6,407 | 7,036 | 7,934 | 1.06× | 0.44× |
| Fresh / warm | 1,064 (+233.5%) | 365 | 809 | 1,539 | 855 | 1,620 | 1.32× | 1.24× |
| Stale cache (2h) | 1,474 (+84.5%) | 761 | 1,376 | 1,551 | 874 | Unsup. | 1.07× | 1.69× |
| Expired meta | 1,496 (+91.1%) | 753 | 1,399 | 2,428 | 1,754 | Unsup. | 1.07× | 0.85× |
| CI cold | 2,424 (+14.4%) | 2,384 | 1,929 | 3,906 | 4,020 | 2,502 | 1.26× | 0.60× |
| CI warm | 907 (+566.9%) | 190 | 707 | 1,178 | 254 | 719 | 1.28× | 3.57× |
| Installed / cache gone | 10 (-23.1%) | 13 | 32 | 19 | 3,072 | 12 | 0.31× | 0.00× |
| Up to date | 10 (+25.0%) | 9 | 31 | 23 | 250 | 13 | 0.32× | 0.04× |

---

## Environment & Network Preflight

- Host: `linux-arm64`, kernel `7.0.0-1020-azure`, CPU `unknown`, RAM 15,941.5 MiB, filesystem `ext4`
- Node: `v26.15.0` · Samples per cell: **5** (+ 3 LPM timing diagnostics)

| Cell | Elapsed (min) | next-16.1.0.tgz (Mbps) | drizzle-orm-0.41.0.tgz (Mbps) |
| --- | ---: | ---: | ---: |
| create-t3-turbo-default | 74.8 | 1792.9 | 129.4 |
| peer-heavy-storybook-default | 90.9 | 1689.4 | 124.8 |
| t3-install-default | 59 | 1268.6 | 187.5 |

---

## T3 App (25 direct deps)

### Product defaults (no --min-release-age)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 702 | 89 | 182 | 201 | 600 | 72 | 7 | 7 |
| LPM (stable) | 719 | 48 | 150 | 182 | 584 | 32 | 7 | 6 |
| Bun | 845 | 117 | 254 | 252 | 620 | 84 | 9 | 8 |
| pnpm 12 | 1,745 | 251 | 251 | 368 | 1,543 | 179 | 15 | 15 |
| pnpm 13 (global) | 1,740 | 186 | 184 | 270 | 1,376 | 71 | 790 | 73 |
| npm | 17,095 | 9,136 | 10,837 | 10,969 | 8,250 | 6,575 | 1,002 | 664 |
| Nub | 4,650 | 968 | Unsupported | Unsupported | 1,166 | 175 | 17 | 17 |
| Deno | 3,365 | 296 | Unsupported | Unsupported | 1,472 | 172 | 15 | 15 |
| vlt | 6,679 | 613 | Unsupported | Unsupported | 2,195 | 521 | 257 | 258 |
| UPM | 3,495 | 292 | Unsupported | Unsupported | 2,534 | 206 | 38 | 38 |
| Yarn 6 | 3,297 | 893 | Unsupported | Unsupported | 1,628 | 388 | 1,449 | 9 |
| Aube | 4,133 | 287 | Unsupported | Unsupported | 884 | 115 | 8 | 8 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 163.4 | 37.1 | 46.9 | 46.4 | 227.7 | 29.5 | 15.8 | 15.8 |
| LPM (stable) | 106 | 39.4 | 47.6 | 47.5 | 89.3 | 30.3 | 15.9 | 15.9 |
| Bun | 197.5 | 61.3 | 73.9 | 73.8 | 85.7 | 20.7 | 19.6 | 19.6 |
| pnpm 12 | 447.5 | 315.8 | 311.2 | 299.3 | 395.2 | 124 | 36.1 | 36.1 |
| pnpm 13 (global) | 771.6 | 448.2 | 486.6 | 441.6 | 720.3 | 153.9 | 352.4 | 164.9 |
| npm | 517 | 844.1 | 843.9 | 844.1 | 460.1 | 753.8 | 180.8 | 155.8 |
| Nub | 1,174.1 | 497.5 | Unsupported | Unsupported | 881.4 | 121.3 | 32.9 | 32.9 |
| Deno | 765.9 | 223.1 | Unsupported | Unsupported | 517.4 | 31.3 | 26.4 | 26.4 |
| vlt | 1,071.5 | 147 | Unsupported | Unsupported | 708.2 | 118.3 | 96.8 | 97.3 |
| UPM | 796.3 | 133.8 | Unsupported | Unsupported | 543.6 | 110.6 | 51.4 | 51.4 |
| Yarn 6 | 1,051.4 | 491.9 | Unsupported | Unsupported | 682.8 | 246.6 | 671.3 | 15.8 |
| Aube | 904.6 | 563.3 | Unsupported | Unsupported | 363.3 | 103.9 | 23.8 | 24.4 |

**Median `node_modules` entries (lstat, symlinks not followed)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 20,640 | 20,640 | 20,640 | 20,640 | 20,640 | 20,640 | 20,640 | 20,640 |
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

_Artifacts: [summary.md](suites/2026-12-30-daily/runs/t3-install-default/summary.md) · [summary.json](suites/2026-12-30-daily/runs/t3-install-default/summary.json) · [plan.json](suites/2026-12-30-daily/runs/t3-install-default/plan.json)_

---

## Peer-Heavy Storybook + Radix (62 direct deps)

### Product defaults (no --min-release-age)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 946 | 255 | 406 | 385 | 593 | 187 | 9 | 9 |
| LPM (stable) | 1,124 | 146 | 366 | 291 | 643 | 69 | 7 | 7 |
| Bun | 1,012 | 128 | 436 | 406 | 470 | 89 | 20 | 19 |
| pnpm 12 | 2,010 | 498 | 483 | 662 | 1,256 | 307 | 17 | 17 |
| pnpm 13 (global) | 2,191 | 384 | 371 | 552 | 1,290 | 112 | 1,581 | 119 |
| npm | 26,737 | 13,060 | 18,388 | 18,243 | 10,731 | 5,877 | 4,214 | 1,213 |
| Nub | 3,733 | 1,626 | Unsupported | Unsupported | 1,229 | 268 | 26 | 24 |
| Deno | 2,684 | 446 | Unsupported | Unsupported | 1,596 | 229 | 140 | 34 |
| vlt | 7,102 | 1,180 | Unsupported | Unsupported | 1,924 | 825 | 272 | 262 |
| UPM | 3,581 | 579 | Unsupported | Unsupported | 2,036 | 367 | 41 | 43 |
| Yarn 6 | 2,647 | 999 | Unsupported | Unsupported | 964 | 358 | 749 | 18 |
| Aube | 1,918 | 630 | Unsupported | Unsupported | 701 | 226 | 10 | 11 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 164.9 | 46.1 | 74 | 77.1 | 113.1 | 35.4 | 15.7 | 15.7 |
| LPM (stable) | 187.1 | 64.3 | 105.6 | 104.8 | 102.2 | 35.2 | 15.6 | 15.8 |
| Bun | 245.5 | 111.5 | 133.1 | 136.2 | 61.1 | 22.1 | 20.6 | 20.6 |
| pnpm 12 | 562.1 | 478.8 | 507.1 | 422 | 393.6 | 152.1 | 35.9 | 35.9 |
| pnpm 13 (global) | 971.1 | 722.4 | 721.4 | 603.8 | 737.3 | 182 | 405.2 | 199.2 |
| npm | 558.5 | 757.3 | 731.6 | 763.8 | 451 | 613.9 | 265.2 | 220.9 |
| Nub | 2,119.2 | 1,004.1 | Unsupported | Unsupported | 1,656.4 | 129.4 | 39.5 | 41.5 |
| Deno | 584.2 | 339.8 | Unsupported | Unsupported | 198.2 | 35.5 | 37.9 | 31.8 |
| vlt | 1,012.8 | 210.3 | Unsupported | Unsupported | 433.5 | 149.8 | 97.1 | 97.1 |
| UPM | 856.8 | 205.1 | Unsupported | Unsupported | 409.6 | 112.4 | 51.9 | 52.2 |
| Yarn 6 | 1,025.3 | 378.2 | Unsupported | Unsupported | 325 | 123.4 | 323.5 | 25.6 |
| Aube | 1,464 | 896.3 | Unsupported | Unsupported | 359.4 | 119.7 | 26.1 | 23.5 |

**Median `node_modules` entries (lstat, symlinks not followed)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 26,936 | 26,936 | 26,936 | 26,936 | 26,936 | 26,936 | 26,936 | 26,936 |
| LPM (stable) | 80 | 80 | 80 | 80 | 80 | 80 | 80 | 80 |
| Bun | 24,667 | 24,667 | 24,667 | 24,667 | 24,667 | 24,667 | 24,667 | 24,667 |
| pnpm 12 | 27,375 | 27,375 | 27,375 | 27,375 | 27,375 | 27,375 | 27,375 | 27,375 |
| pnpm 13 (global) | 571 | 571 | 571 | 571 | 571 | 571 | 571 | 571 |
| npm | 24,453 | 24,453 | 24,453 | 24,453 | 24,453 | 24,453 | 24,453 | 24,453 |
| Nub | 26,984 | 26,984 | Unsupported | Unsupported | 26,984 | 26,984 | 26,984 | 26,984 |
| Deno | 27,042 | 27,042 | Unsupported | Unsupported | 27,042 | 27,042 | 27,042 | 27,042 |
| vlt | 27,288 | 27,288 | Unsupported | Unsupported | 27,288 | 27,288 | 27,288 | 27,288 |
| UPM | 27,131 | 27,131 | Unsupported | Unsupported | 27,131 | 27,131 | 27,131 | 27,131 |
| Yarn 6 | 25,160 | 25,160 | Unsupported | Unsupported | 25,160 | 25,160 | 25,160 | 25,160 |
| Aube | 26,982 | 26,982 | Unsupported | Unsupported | 26,907 | 26,907 | 26,982 | 26,982 |

_Artifacts: [summary.md](suites/2026-12-30-daily/runs/peer-heavy-storybook-default/summary.md) · [summary.json](suites/2026-12-30-daily/runs/peer-heavy-storybook-default/summary.json) · [plan.json](suites/2026-12-30-daily/runs/peer-heavy-storybook-default/plan.json)_

---

## Monorepo create-t3-turbo (14 workspace packages + catalogs)

### Product defaults (no --min-release-age)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 3,101 | 1,064 | 1,474 | 1,496 | 2,424 | 907 | 10 | 10 |
| LPM (stable) | 3,185 | 365 | 761 | 753 | 2,384 | 190 | 13 | 9 |
| Bun | 2,912 | 809 | 1,376 | 1,399 | 1,929 | 707 | 32 | 31 |
| pnpm 12 | 6,407 | 1,539 | 1,551 | 2,428 | 3,906 | 1,178 | 19 | 23 |
| pnpm 13 (global) | 7,036 | 855 | 874 | 1,754 | 4,020 | 254 | 3,072 | 250 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 9,757 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 7,934 | 1,620 | Unsupported | Unsupported | 2,502 | 719 | 12 | 13 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 301.4 | 91.4 | 232.6 | 239.2 | 270.3 | 76.8 | 17.7 | 17.7 |
| LPM (stable) | 277.4 | 113.9 | 153 | 151.1 | 162.1 | 75.7 | 19.6 | 18.7 |
| Bun | 459.2 | 187.1 | 204.8 | 205.8 | 253.1 | 26.6 | 24.9 | 25.1 |
| pnpm 12 | 778.1 | 1,034.3 | 874.9 | 711.6 | 668.9 | 222.3 | 41.1 | 43.9 |
| pnpm 13 (global) | 1,298 | 1,162.7 | 1,216.1 | 1,050.6 | 1,117.9 | 304.1 | 602 | 318.5 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 3,950.3 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 2,566.4 | 1,677.5 | Unsupported | Unsupported | 457.4 | 175.2 | 25.4 | 25.2 |

**Median `node_modules` entries (lstat, symlinks not followed)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 98,599 | 98,599 | 98,599 | 98,599 | 98,599 | 98,599 | 98,599 | 98,599 |
| LPM (stable) | 344 | 344 | 344 | 344 | 344 | 344 | 344 | 344 |
| Bun | 87,469 | 87,480 | 87,471 | 87,479 | 87,484 | 87,480 | 87,468 | 87,472 |
| pnpm 12 | 99,775 | 99,775 | 99,775 | 99,775 | 99,775 | 99,775 | 99,775 | 99,775 |
| pnpm 13 (global) | 1,551 | 1,551 | 1,551 | 1,551 | 1,551 | 1,551 | 1,551 | 1,551 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 86,608 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 86,866 | 86,866 | Unsupported | Unsupported | 86,557 | 86,557 | 86,866 | 86,866 |

_Artifacts: [summary.md](suites/2026-12-30-daily/runs/create-t3-turbo-default/summary.md) · [summary.json](suites/2026-12-30-daily/runs/create-t3-turbo-default/summary.json) · [plan.json](suites/2026-12-30-daily/runs/create-t3-turbo-default/plan.json)_

---

## Tool Versions & Fixture Fingerprints

| Manager | Pinned release | Reported `--version` | Binary SHA-256 |
| --- | --- | --- | --- |
| LPM (nightly) | `v0.92.0-nightly.20261230.330.90d1e1a` | lpm 0.92.0-nightly.20261230.330.90d1e1a | `4f2b86e140f61403…` |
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

