# LPM Package Manager Benchmarks — 2026-12-31-daily

Generated at `2026-12-31T12:13:41.910Z` · Mode: **daily** · Runner: `ubuntu-24.04-arm` (Linux arm64, ext4) · [Workflow run](https://github.com/lpm-dev/benchmarks/actions/runs/52951746326)

- Completed cells: **3**
- LPM Nightly: `v0.92.0-nightly.20261230.330.90d1e1a` · LPM Stable: `v0.91.0`
- Managers: **12** on `default` (`lpm`, `lpm-stable`, `bun`, `pnpm`, `pnpm13` [global virtual store], `npm`, `nub`, `deno`, `vlt`, `upm`, `yarn`, `aube` [`trustPolicy=off`]); **11 MRA-capable** on `1d`/`3d`/`7d` (`vlt` marked `N/A`).

> [!WARNING]
> **16 potential LPM Nightly regression(s) >15% detected:**

| Fixture | Policy | State | Metric | Baseline | Change |
| --- | --- | --- | --- | --- | ---: |
| t3-install | default | First install | rss_mib | rolling 5-run median | **103.1 MiB → 170.7 MiB (+65.5%)** |
| t3-install | default | Fresh / warm | wall_ms | rolling 5-run median | **47 ms → 90 ms (+91.5%)** |
| t3-install | default | Expired meta | wall_ms | rolling 5-run median | **167 ms → 208 ms (+24.6%)** |
| t3-install | default | CI cold | rss_mib | rolling 5-run median | **86.1 MiB → 149.7 MiB (+74.0%)** |
| t3-install | default | CI warm | wall_ms | rolling 5-run median | **28 ms → 79 ms (+182.1%)** |
| peer-heavy-storybook | default | Fresh / warm | wall_ms | rolling 5-run median | **131 ms → 227 ms (+73.3%)** |
| peer-heavy-storybook | default | Expired meta | wall_ms | rolling 5-run median | **315 ms → 399 ms (+26.7%)** |
| peer-heavy-storybook | default | CI cold | rss_mib | rolling 5-run median | **98.3 MiB → 113.8 MiB (+15.7%)** |
| peer-heavy-storybook | default | CI warm | wall_ms | rolling 5-run median | **66 ms → 169 ms (+156.1%)** |
| create-t3-turbo | default | Fresh / warm | wall_ms | rolling 5-run median | **376 ms → 1,082 ms (+187.8%)** |
| create-t3-turbo | default | Stale cache (2h) | wall_ms | rolling 5-run median | **834 ms → 1,398 ms (+67.6%)** |
| create-t3-turbo | default | Stale cache (2h) | rss_mib | rolling 5-run median | **150.4 MiB → 242.7 MiB (+61.3%)** |
| create-t3-turbo | default | Expired meta | wall_ms | rolling 5-run median | **794 ms → 1,428 ms (+79.8%)** |
| create-t3-turbo | default | Expired meta | rss_mib | rolling 5-run median | **150 MiB → 230.6 MiB (+53.8%)** |
| create-t3-turbo | default | CI cold | rss_mib | rolling 5-run median | **163.7 MiB → 269.2 MiB (+64.4%)** |
| create-t3-turbo | default | CI warm | wall_ms | rolling 5-run median | **194 ms → 915 ms (+371.6%)** |

## Head-to-Head Summary (Product Defaults)

### T3 App (25 direct deps)

| State | LPM nightly (ms / vs 2026-12-30-daily) | LPM stable (ms) | Bun (ms) | pnpm 12 (ms) | pnpm 13 global (ms) | Aube (ms) | Nightly / Bun | Nightly / pnpm13 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install | 756 (+7.7%) | 733 | 911 | 1,823 | 1,611 | 4,711 | 0.83× | 0.47× |
| Fresh / warm | 90 (+1.1%) | 48 | 115 | 238 | 150 | 387 | 0.78× | 0.60× |
| Stale cache (2h) | 205 (+12.6%) | 197 | 263 | 251 | 150 | Unsup. | 0.78× | 1.37× |
| Expired meta | 208 (+3.5%) | 192 | 278 | 361 | 259 | Unsup. | 0.75× | 0.80× |
| CI cold | 663 (+10.5%) | 619 | 760 | 1,511 | 1,320 | 935 | 0.87× | 0.50× |
| CI warm | 79 (+9.7%) | 32 | 94 | 174 | 60 | 119 | 0.84× | 1.32× |
| Installed / cache gone | 7 (0.0%) | 6 | 9 | 15 | 792 | 8 | 0.78× | 0.01× |
| Up to date | 7 (0.0%) | 6 | 9 | 15 | 67 | 7 | 0.78× | 0.10× |

### Peer-Heavy Storybook + Radix (62 direct deps)

| State | LPM nightly (ms / vs 2026-12-30-daily) | LPM stable (ms) | Bun (ms) | pnpm 12 (ms) | pnpm 13 global (ms) | Aube (ms) | Nightly / Bun | Nightly / pnpm13 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install | 984 (+4.0%) | 1,098 | 951 | 1,477 | 1,516 | 2,135 | 1.03× | 0.65× |
| Fresh / warm | 227 (-11.0%) | 147 | 130 | 454 | 305 | 564 | 1.75× | 0.74× |
| Stale cache (2h) | 375 (-7.6%) | 317 | 427 | 454 | 323 | Unsup. | 0.88× | 1.16× |
| Expired meta | 399 (+3.6%) | 274 | 412 | 643 | 492 | Unsup. | 0.97× | 0.81× |
| CI cold | 577 (-2.7%) | 608 | 459 | 1,094 | 1,074 | 691 | 1.26× | 0.54× |
| CI warm | 169 (-9.6%) | 68 | 83 | 303 | 101 | 208 | 2.04× | 1.67× |
| Installed / cache gone | 8 (-11.1%) | 7 | 20 | 16 | 1,444 | 11 | 0.40× | 0.01× |
| Up to date | 8 (-11.1%) | 7 | 18 | 16 | 106 | 10 | 0.44× | 0.08× |

### Monorepo create-t3-turbo (14 workspace packages + catalogs)

| State | LPM nightly (ms / vs 2026-12-30-daily) | LPM stable (ms) | Bun (ms) | pnpm 12 (ms) | pnpm 13 global (ms) | Aube (ms) | Nightly / Bun | Nightly / pnpm13 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install | 3,321 (+7.1%) | 3,204 | 2,837 | 6,307 | 6,908 | 7,781 | 1.17× | 0.48× |
| Fresh / warm | 1,082 (+1.7%) | 360 | 810 | 1,595 | 764 | 1,610 | 1.34× | 1.42× |
| Stale cache (2h) | 1,398 (-5.2%) | 714 | 1,357 | 1,562 | 769 | Unsup. | 1.03× | 1.82× |
| Expired meta | 1,428 (-4.5%) | 689 | 1,359 | 2,300 | 1,586 | Unsup. | 1.05× | 0.90× |
| CI cold | 2,418 (-0.2%) | 2,361 | 1,906 | 3,654 | 3,579 | 2,392 | 1.27× | 0.68× |
| CI warm | 915 (+0.9%) | 193 | 716 | 1,164 | 221 | 729 | 1.28× | 4.14× |
| Installed / cache gone | 9 (-10.0%) | 13 | 30 | 19 | 2,773 | 11 | 0.30× | 0.00× |
| Up to date | 10 (0.0%) | 8 | 30 | 18 | 238 | 12 | 0.33× | 0.04× |

---

## Environment & Network Preflight

- Host: `linux-arm64`, kernel `7.0.0-1020-azure`, CPU `unknown`, RAM 15,941.5 MiB, filesystem `ext4`
- Node: `v26.15.0` · Samples per cell: **5** (+ 3 LPM timing diagnostics)

| Cell | Elapsed (min) | next-16.1.0.tgz (Mbps) | drizzle-orm-0.41.0.tgz (Mbps) |
| --- | ---: | ---: | ---: |
| create-t3-turbo-default | 72.8 | 1814.6 | 197 |
| peer-heavy-storybook-default | 65.9 | 1413.3 | 119.6 |
| t3-install-default | 77.7 | 1650.9 | 124.5 |

---

## T3 App (25 direct deps)

### Product defaults (no --min-release-age)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 756 | 90 | 205 | 208 | 663 | 79 | 7 | 7 |
| LPM (stable) | 733 | 48 | 197 | 192 | 619 | 32 | 6 | 6 |
| Bun | 911 | 115 | 263 | 278 | 760 | 94 | 9 | 9 |
| pnpm 12 | 1,823 | 238 | 251 | 361 | 1,511 | 174 | 15 | 15 |
| pnpm 13 (global) | 1,611 | 150 | 150 | 259 | 1,320 | 60 | 792 | 67 |
| npm | 17,570 | 9,336 | 11,315 | 11,471 | 8,465 | 6,710 | 1,024 | 689 |
| Nub | 5,266 | 1,021 | Unsupported | Unsupported | 1,241 | 176 | 18 | 18 |
| Deno | 3,362 | 298 | Unsupported | Unsupported | 1,880 | 169 | 16 | 15 |
| vlt | 6,518 | 656 | Unsupported | Unsupported | 2,317 | 523 | 259 | 259 |
| UPM | 4,549 | 285 | Unsupported | Unsupported | 4,035 | 208 | 38 | 38 |
| Yarn 6 | 2,966 | 899 | Unsupported | Unsupported | 1,698 | 394 | 1,604 | 9 |
| Aube | 4,711 | 387 | Unsupported | Unsupported | 935 | 119 | 8 | 7 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 170.7 | 37.3 | 46.3 | 46.3 | 149.7 | 29.7 | 15.8 | 15.7 |
| LPM (stable) | 103.3 | 39.2 | 47.7 | 47.6 | 100.9 | 30.3 | 15.9 | 15.9 |
| Bun | 191.9 | 61.2 | 75.6 | 72.3 | 87.4 | 20.7 | 19.4 | 19.4 |
| pnpm 12 | 433.4 | 304.4 | 318.1 | 330.7 | 429 | 125.8 | 36.1 | 36.1 |
| pnpm 13 (global) | 395 | 291.2 | 286.7 | 284.2 | 401.1 | 106.3 | 211.1 | 114 |
| npm | 498.1 | 844.3 | 843.5 | 843.6 | 440.6 | 786.1 | 180.9 | 156.3 |
| Nub | 1,117.8 | 495.7 | Unsupported | Unsupported | 847.3 | 115.2 | 33 | 35 |
| Deno | 767.5 | 223.2 | Unsupported | Unsupported | 443.9 | 31.4 | 26.4 | 26.3 |
| vlt | 988.4 | 146.9 | Unsupported | Unsupported | 601.4 | 118.3 | 96.7 | 96.6 |
| UPM | 788.1 | 134.5 | Unsupported | Unsupported | 560.1 | 112.8 | 51.5 | 51.3 |
| Yarn 6 | 1,059 | 492.6 | Unsupported | Unsupported | 661.9 | 248 | 672.2 | 15.7 |
| Aube | 894.4 | 555.4 | Unsupported | Unsupported | 359.1 | 99.7 | 24 | 24.3 |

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

_Artifacts: [summary.md](suites/2026-12-31-daily/runs/t3-install-default/summary.md) · [summary.json](suites/2026-12-31-daily/runs/t3-install-default/summary.json) · [plan.json](suites/2026-12-31-daily/runs/t3-install-default/plan.json)_

---

## Peer-Heavy Storybook + Radix (62 direct deps)

### Product defaults (no --min-release-age)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 984 | 227 | 375 | 399 | 577 | 169 | 8 | 8 |
| LPM (stable) | 1,098 | 147 | 317 | 274 | 608 | 68 | 7 | 7 |
| Bun | 951 | 130 | 427 | 412 | 459 | 83 | 20 | 18 |
| pnpm 12 | 1,477 | 454 | 454 | 643 | 1,094 | 303 | 16 | 16 |
| pnpm 13 (global) | 1,516 | 305 | 323 | 492 | 1,074 | 101 | 1,444 | 106 |
| npm | 26,431 | 12,659 | 17,645 | 18,087 | 10,377 | 5,648 | 3,902 | 1,116 |
| Nub | 4,066 | 1,834 | Unsupported | Unsupported | 1,208 | 262 | 24 | 23 |
| Deno | 1,974 | 444 | Unsupported | Unsupported | 1,611 | 220 | 127 | 32 |
| vlt | 7,251 | 1,226 | Unsupported | Unsupported | 2,015 | 888 | 263 | 259 |
| UPM | 3,197 | 563 | Unsupported | Unsupported | 2,068 | 353 | 42 | 42 |
| Yarn 6 | 2,574 | 1,026 | Unsupported | Unsupported | 920 | 359 | 852 | 18 |
| Aube | 2,135 | 564 | Unsupported | Unsupported | 691 | 208 | 11 | 10 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 183.5 | 45.9 | 71.9 | 75.4 | 113.8 | 35.3 | 15.7 | 15.7 |
| LPM (stable) | 186.7 | 64.5 | 104.7 | 105.2 | 100.2 | 35.1 | 15.6 | 15.6 |
| Bun | 233.2 | 111.5 | 132.7 | 132.5 | 58.5 | 22.1 | 20.6 | 20.7 |
| pnpm 12 | 492.5 | 496.2 | 488.8 | 455.1 | 378.1 | 146.1 | 35.9 | 36 |
| pnpm 13 (global) | 460.3 | 400.6 | 467.1 | 408.2 | 363.8 | 127.7 | 221.8 | 141.6 |
| npm | 571.9 | 749.8 | 748.5 | 753.9 | 457 | 613.9 | 252.4 | 209.4 |
| Nub | 2,092.9 | 1,002 | Unsupported | Unsupported | 1,671.1 | 131.3 | 39.5 | 41.3 |
| Deno | 510.4 | 329.7 | Unsupported | Unsupported | 194.3 | 35.4 | 37.6 | 31.8 |
| vlt | 988.6 | 210.3 | Unsupported | Unsupported | 440.8 | 152.4 | 97.2 | 97.3 |
| UPM | 779.1 | 195.9 | Unsupported | Unsupported | 406.9 | 110.3 | 52.2 | 52.2 |
| Yarn 6 | 1,024.1 | 377.3 | Unsupported | Unsupported | 326 | 128.4 | 324.9 | 25.6 |
| Aube | 1,456.6 | 898.2 | Unsupported | Unsupported | 355.3 | 105.7 | 26.1 | 26.1 |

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

_Artifacts: [summary.md](suites/2026-12-31-daily/runs/peer-heavy-storybook-default/summary.md) · [summary.json](suites/2026-12-31-daily/runs/peer-heavy-storybook-default/summary.json) · [plan.json](suites/2026-12-31-daily/runs/peer-heavy-storybook-default/plan.json)_

---

## Monorepo create-t3-turbo (14 workspace packages + catalogs)

### Product defaults (no --min-release-age)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 3,321 | 1,082 | 1,398 | 1,428 | 2,418 | 915 | 9 | 10 |
| LPM (stable) | 3,204 | 360 | 714 | 689 | 2,361 | 193 | 13 | 8 |
| Bun | 2,837 | 810 | 1,357 | 1,359 | 1,906 | 716 | 30 | 30 |
| pnpm 12 | 6,307 | 1,595 | 1,562 | 2,300 | 3,654 | 1,164 | 19 | 18 |
| pnpm 13 (global) | 6,908 | 764 | 769 | 1,586 | 3,579 | 221 | 2,773 | 238 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 9,418 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 7,781 | 1,610 | Unsupported | Unsupported | 2,392 | 729 | 11 | 12 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 300.4 | 95.6 | 242.7 | 230.6 | 269.2 | 75.5 | 17.6 | 17.7 |
| LPM (stable) | 286 | 116.1 | 150.4 | 153 | 169.6 | 75.4 | 19.7 | 18.8 |
| Bun | 441 | 188.1 | 207.3 | 206 | 255.8 | 26.5 | 24.9 | 25.1 |
| pnpm 12 | 765.4 | 800.9 | 805 | 737.1 | 629.4 | 222.6 | 41.4 | 41 |
| pnpm 13 (global) | 700.6 | 705.2 | 790.5 | 677.4 | 638.4 | 211.9 | 392.6 | 219.1 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 3,929.3 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 2,564.9 | 1,681.6 | Unsupported | Unsupported | 488.6 | 176.9 | 25.4 | 25.4 |

**Median `node_modules` entries (lstat, symlinks not followed)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 98,599 | 98,599 | 98,599 | 98,599 | 98,599 | 98,599 | 98,599 | 98,599 |
| LPM (stable) | 344 | 344 | 344 | 344 | 344 | 344 | 344 | 344 |
| Bun | 87,476 | 87,472 | 87,476 | 87,474 | 87,483 | 87,478 | 87,477 | 87,475 |
| pnpm 12 | 99,764 | 99,764 | 99,764 | 99,764 | 99,764 | 99,764 | 99,764 | 99,764 |
| pnpm 13 (global) | 1,551 | 1,551 | 1,551 | 1,551 | 1,551 | 1,551 | 1,551 | 1,551 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 86,597 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 86,855 | 86,855 | Unsupported | Unsupported | 86,546 | 86,546 | 86,855 | 86,855 |

_Artifacts: [summary.md](suites/2026-12-31-daily/runs/create-t3-turbo-default/summary.md) · [summary.json](suites/2026-12-31-daily/runs/create-t3-turbo-default/summary.json) · [plan.json](suites/2026-12-31-daily/runs/create-t3-turbo-default/plan.json)_

---

## Tool Versions & Fixture Fingerprints

| Manager | Pinned release | Reported `--version` | Binary SHA-256 |
| --- | --- | --- | --- |
| LPM (nightly) | `v0.92.0-nightly.20261230.330.90d1e1a` | lpm 0.92.0-nightly.20261230.330.90d1e1a | `4f2b86e140f61403…` |
| LPM (stable) | `v0.91.0` | lpm 0.91.0 | `a42fe02b72dcc0ac…` |
| Bun | `bun-v1.5.0` | 1.5.0 | `7f88e16aa5cf5a68…` |
| pnpm 12 | `12.31.0` | 12.31.0 | `aa00bf6bf915f96d…` |
| pnpm 13 (global) | `13.0.0-alpha.1` | 13.0.0-alpha.1 | `70cc58274ce04eee…` |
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

