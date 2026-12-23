# LPM Package Manager Benchmarks — 2026-12-23-0418-manual-full

Generated at `2026-12-23T10:07:17.050Z` · Mode: **manual-full** · Runner: `ubuntu-24.04-arm` (Linux arm64, ext4) · [Workflow run](https://github.com/lpm-dev/benchmarks/actions/runs/51245621873)

- Completed cells: **12**
- LPM Nightly: `v0.91.0-nightly.20261222.318.d0036cb` · LPM Stable: `v0.90.0`
- Managers: **12** on `default` (`lpm`, `lpm-stable`, `bun`, `pnpm`, `pnpm13` [global virtual store], `npm`, `nub`, `deno`, `vlt`, `upm`, `yarn`, `aube` [`trustPolicy=off`]); **11 MRA-capable** on `1d`/`3d`/`7d` (`vlt` marked `N/A`).

> No LPM Nightly regressions >15% vs. previous run (`2026-12-23-0326-manual-single`) or rolling median.

## Head-to-Head Summary (Product Defaults)

### T3 App (25 direct deps)

| State | LPM nightly (ms / vs 2026-12-23-0326-manual-single) | LPM stable (ms) | Bun (ms) | pnpm 12 (ms) | pnpm 13 global (ms) | Aube (ms) | Nightly / Bun | Nightly / pnpm13 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install | 1,126 (-25.9%) | 1,277 | 982 | 1,744 | 1,712 | 4,012 | 1.15× | 0.66× |
| Fresh / warm | 62 (-21.5%) | 66 | 111 | 233 | 177 | 266 | 0.56× | 0.35× |
| Stale cache (2h) | 243 (-6.2%) | 571 | 295 | 231 | 176 | Unsup. | 0.82× | 1.38× |
| Expired meta | 287 (-3.4%) | 544 | 296 | 367 | 307 | Unsup. | 0.97× | 0.93× |
| CI cold | 918 (-9.2%) | 922 | 669 | 1,525 | 1,420 | 862 | 1.37× | 0.65× |
| CI warm | 45 (-22.4%) | 46 | 81 | 164 | 65 | 114 | 0.56× | 0.69× |
| Installed / cache gone | 6 (0.0%) | 6 | 8 | 13 | 891 | 7 | 0.75× | 0.01× |
| Up to date | 6 (0.0%) | 6 | 8 | 13 | 71 | 6 | 0.75× | 0.08× |

### Peer-Heavy Storybook + Radix (62 direct deps)

| State | LPM nightly (ms / vs 2026-12-23-0326-manual-single) | LPM stable (ms) | Bun (ms) | pnpm 12 (ms) | pnpm 13 global (ms) | Aube (ms) | Nightly / Bun | Nightly / pnpm13 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install | 1,553 | 1,839 | 1,013 | 2,287 | 2,261 | 1,994 | 1.53× | 0.69× |
| Fresh / warm | 237 | 232 | 129 | 485 | 382 | 602 | 1.84× | 0.62× |
| Stale cache (2h) | 505 | 623 | 443 | 482 | 393 | Unsup. | 1.14× | 1.28× |
| Expired meta | 393 | 624 | 442 | 690 | 559 | Unsup. | 0.89× | 0.70× |
| CI cold | 818 | 870 | 476 | 1,952 | 2,005 | 681 | 1.72× | 0.41× |
| CI warm | 147 | 159 | 86 | 276 | 102 | 211 | 1.71× | 1.44× |
| Installed / cache gone | 7 | 7 | 18 | 15 | 1,927 | 9 | 0.39× | 0.00× |
| Up to date | 7 | 7 | 17 | 15 | 105 | 9 | 0.41× | 0.07× |

### Monorepo create-t3-turbo (14 workspace packages + catalogs)

| State | LPM nightly (ms / vs 2026-12-23-0326-manual-single) | LPM stable (ms) | Bun (ms) | pnpm 12 (ms) | pnpm 13 global (ms) | Aube (ms) | Nightly / Bun | Nightly / pnpm13 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install | 3,753 | 6,637 | 2,453 | 7,175 | 7,607 | 7,299 | 1.53× | 0.49× |
| Fresh / warm | 419 | 576 | 663 | 1,214 | 621 | 1,277 | 0.63× | 0.67× |
| Stale cache (2h) | 767 | 1,209 | 1,308 | 1,235 | 647 | Unsup. | 0.59× | 1.19× |
| Expired meta | 819 | 1,026 | 1,334 | 2,293 | 1,701 | Unsup. | 0.61× | 0.48× |
| CI cold | 2,846 | 5,673 | 1,483 | 3,321 | 3,500 | 1,985 | 1.92× | 0.81× |
| CI warm | 266 | 376 | 591 | 948 | 187 | 594 | 0.45× | 1.42× |
| Installed / cache gone | 9 | 8 | 24 | 14 | 2,528 | 10 | 0.38× | 0.00× |
| Up to date | 5 | 5 | 24 | 14 | 188 | 9 | 0.21× | 0.03× |

---

## Environment & Network Preflight

- Host: `linux-arm64`, kernel `7.0.0-1020-azure`, CPU `unknown`, RAM 15,941.5 MiB, filesystem `ext4`
- Node: `v26.15.0` · Samples per cell: **5** (+ 3 LPM timing diagnostics)

| Cell | Elapsed (min) | next-16.1.0.tgz (Mbps) | drizzle-orm-0.41.0.tgz (Mbps) |
| --- | ---: | ---: | ---: |
| create-t3-turbo-default | 130.9 | 269.5 | 145.2 |
| create-t3-turbo-mra-1d | 139.1 | 1684.4 | 179 |
| create-t3-turbo-mra-3d | 144.3 | 1573.4 | 171.8 |
| create-t3-turbo-mra-7d | 180.9 | 1570.2 | 131.2 |
| peer-heavy-storybook-default | 104.1 | 1297.6 | 113.9 |
| peer-heavy-storybook-mra-1d | 69.2 | 1610.1 | 132.7 |
| peer-heavy-storybook-mra-3d | 66.8 | 1870.1 | 137.7 |
| peer-heavy-storybook-mra-7d | 66.7 | 1749.2 | 122.6 |
| t3-install-default | 65.1 | 1238.9 | 85.8 |
| t3-install-mra-1d | 63.2 | 1541.4 | 166.1 |
| t3-install-mra-3d | 86.5 | 904.8 | 100.5 |
| t3-install-mra-7d | 61.3 | 1622.9 | 206 |

---

## T3 App (25 direct deps)

### First-install cooldown comparison (default vs 1d / 3d / 7d strict)

| Manager | Default (ms / MiB) | 1d strict (ms / MiB) | 3d strict (ms / MiB) | 7d strict (ms / MiB) |
| --- | ---: | ---: | ---: | ---: |
| LPM (nightly) | 1,126 ms / 95 MiB | 1,280 ms / 154.1 MiB | 1,434 ms / 150.6 MiB | 1,419 ms / 149.8 MiB |
| LPM (stable) | 1,277 ms / 107.9 MiB | 1,647 ms / 235.5 MiB | 1,713 ms / 237.3 MiB | 1,511 ms / 230.2 MiB |
| Bun | 982 ms / 200.2 MiB | 3,785 ms / 289.8 MiB | 4,155 ms / 291.7 MiB | 3,431 ms / 291.3 MiB |
| pnpm 12 | 1,744 ms / 746.1 MiB | 1,787 ms / 747.7 MiB | 1,788 ms / 723.4 MiB | 1,694 ms / 748.1 MiB |
| pnpm 13 (global) | 1,712 ms / 784.2 MiB | 1,817 ms / 768.9 MiB | 1,936 ms / 802.5 MiB | 1,723 ms / 780.3 MiB |
| npm | 16,641 ms / 509.8 MiB | 18,583 ms / 635.6 MiB | 19,154 ms / 635.7 MiB | 17,318 ms / 670.1 MiB |
| Nub | 4,403 ms / 838 MiB | 5,067 ms / 847.2 MiB | 5,505 ms / 845.9 MiB | 4,760 ms / 870.9 MiB |
| Deno | 3,149 ms / 738.7 MiB | 2,986 ms / 811.7 MiB | 3,764 ms / 722.9 MiB | 2,774 ms / 783 MiB |
| vlt | 6,479 ms / 947.3 MiB | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | 6,520 ms / 821.5 MiB | 3,438 ms / 819.2 MiB | 5,473 ms / 805.6 MiB | 3,469 ms / 867.4 MiB |
| Yarn 6 | 3,286 ms / 1,031.4 MiB | 3,666 ms / 1,037.6 MiB | 3,792 ms / 1,039.3 MiB | 3,642 ms / 1,032.6 MiB |
| Aube | 4,012 ms / 905.7 MiB | 4,401 ms / 907 MiB | 4,532 ms / 904.4 MiB | 4,246 ms / 752.6 MiB |

### Product defaults (no --min-release-age)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 1,126 | 62 | 243 | 287 | 918 | 45 | 6 | 6 |
| LPM (stable) | 1,277 | 66 | 571 | 544 | 922 | 46 | 6 | 6 |
| Bun | 982 | 111 | 295 | 296 | 669 | 81 | 8 | 8 |
| pnpm 12 | 1,744 | 233 | 231 | 367 | 1,525 | 164 | 13 | 13 |
| pnpm 13 (global) | 1,712 | 177 | 176 | 307 | 1,420 | 65 | 891 | 71 |
| npm | 16,641 | 8,650 | 10,960 | 11,057 | 7,765 | 6,223 | 1,015 | 630 |
| Nub | 4,403 | 1,566 | Unsupported | Unsupported | 1,201 | 171 | 17 | 17 |
| Deno | 3,149 | 285 | Unsupported | Unsupported | 2,146 | 152 | 14 | 14 |
| vlt | 6,479 | 607 | Unsupported | Unsupported | 2,253 | 490 | 241 | 240 |
| UPM | 6,520 | 275 | Unsupported | Unsupported | 7,531 | 191 | 36 | 36 |
| Yarn 6 | 3,286 | 881 | Unsupported | Unsupported | 1,780 | 353 | 1,635 | 9 |
| Aube | 4,012 | 266 | Unsupported | Unsupported | 862 | 114 | 7 | 6 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 95 | 41.5 | 50.9 | 51 | 79.8 | 31.7 | 14.4 | 14.4 |
| LPM (stable) | 107.9 | 53.6 | 61.3 | 61.9 | 89 | 40.4 | 16 | 16 |
| Bun | 200.2 | 61.2 | 71.7 | 72.1 | 107.8 | 20.7 | 19.4 | 19.6 |
| pnpm 12 | 746.1 | 450.4 | 448 | 442.2 | 707 | 160.9 | 37.7 | 37.7 |
| pnpm 13 (global) | 784.2 | 465.1 | 461.6 | 435.5 | 686.4 | 155.9 | 354.4 | 168.9 |
| npm | 509.8 | 843.7 | 843.3 | 844.9 | 433.1 | 754.2 | 182.5 | 156.5 |
| Nub | 838 | 571 | Unsupported | Unsupported | 823.8 | 137.6 | 34.8 | 34.8 |
| Deno | 738.7 | 226 | Unsupported | Unsupported | 478.4 | 31.3 | 26.4 | 26.3 |
| vlt | 947.3 | 146.1 | Unsupported | Unsupported | 703.1 | 118.1 | 96.6 | 96.7 |
| UPM | 821.5 | 136.4 | Unsupported | Unsupported | 569.3 | 112.7 | 51.5 | 51.4 |
| Yarn 6 | 1,031.4 | 471 | Unsupported | Unsupported | 667.7 | 246.7 | 654.7 | 15.9 |
| Aube | 905.7 | 548.8 | Unsupported | Unsupported | 366.7 | 100 | 23.3 | 23.3 |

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

_Artifacts: [summary.md](suites/2026-12-23-0418-manual-full/runs/t3-install-default/summary.md) · [summary.json](suites/2026-12-23-0418-manual-full/runs/t3-install-default/summary.json) · [plan.json](suites/2026-12-23-0418-manual-full/runs/t3-install-default/plan.json)_

### min-release-age 1d (strict)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 1,280 | 91 | 346 | 514 | 957 | 51 | 7 | 7 |
| LPM (stable) | 1,647 | 110 | 418 | 416 | 1,112 | 51 | 7 | 6 |
| Bun | 3,785 | 111 | 278 | 293 | 605 | 88 | 9 | 9 |
| pnpm 12 | 1,787 | 256 | 259 | 365 | 1,542 | 175 | 15 | 15 |
| pnpm 13 (global) | 1,817 | 180 | 194 | 298 | 1,362 | 73 | 822 | 78 |
| npm | 18,583 | 9,576 | 11,597 | 11,919 | 9,053 | 7,049 | 4,443 | 1,124 |
| Nub | 5,067 | 1,880 | Unsupported | Unsupported | 1,204 | 184 | 20 | 19 |
| Deno | 2,986 | 309 | Unsupported | Unsupported | 1,535 | 163 | 16 | 15 |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | 3,438 | 304 | Unsupported | Unsupported | 2,274 | 208 | 38 | 38 |
| Yarn 6 | 3,666 | 912 | Unsupported | Unsupported | 1,635 | 400 | 1,513 | 10 |
| Aube | 4,401 | 277 | Unsupported | Unsupported | 878 | 119 | 8 | 8 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 154.1 | 57.1 | 79.1 | 80.1 | 77.3 | 32 | 14.9 | 14.9 |
| LPM (stable) | 235.5 | 108.5 | 110.8 | 110.8 | 97.3 | 40.6 | 16.6 | 16.6 |
| Bun | 289.8 | 61.4 | 73 | 72.2 | 102.2 | 20.8 | 19.6 | 19.7 |
| pnpm 12 | 747.7 | 455 | 428.5 | 423.4 | 673.2 | 166.9 | 37.7 | 37.8 |
| pnpm 13 (global) | 768.9 | 446.9 | 448.8 | 453.3 | 690.2 | 155.9 | 356.4 | 165 |
| npm | 635.6 | 1,108.3 | 1,107 | 1,109.4 | 632 | 1,046.3 | 463 | 474.9 |
| Nub | 847.2 | 543 | Unsupported | Unsupported | 880.2 | 133.6 | 37.4 | 34.8 |
| Deno | 811.7 | 226.4 | Unsupported | Unsupported | 528.3 | 31.5 | 26.4 | 26.4 |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | 819.2 | 138.5 | Unsupported | Unsupported | 572.7 | 112.7 | 51.4 | 51.2 |
| Yarn 6 | 1,037.6 | 469.7 | Unsupported | Unsupported | 684.8 | 245.6 | 669.9 | 15.7 |
| Aube | 907 | 549 | Unsupported | Unsupported | 358.6 | 108 | 23.5 | 24.3 |

_Artifacts: [summary.md](suites/2026-12-23-0418-manual-full/runs/t3-install-mra-1d/summary.md) · [summary.json](suites/2026-12-23-0418-manual-full/runs/t3-install-mra-1d/summary.json) · [plan.json](suites/2026-12-23-0418-manual-full/runs/t3-install-mra-1d/plan.json)_

### min-release-age 3d (strict)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 1,434 | 97 | 431 | 606 | 978 | 56 | 6 | 6 |
| LPM (stable) | 1,713 | 117 | 659 | 566 | 1,156 | 58 | 6 | 6 |
| Bun | 4,155 | 117 | 323 | 325 | 676 | 92 | 9 | 9 |
| pnpm 12 | 1,788 | 248 | 262 | 441 | 1,637 | 178 | 14 | 15 |
| pnpm 13 (global) | 1,936 | 194 | 197 | 337 | 1,611 | 72 | 867 | 74 |
| npm | 19,154 | 9,616 | 12,634 | 12,736 | 9,089 | 7,065 | 4,346 | 1,127 |
| Nub | 5,505 | 1,946 | Unsupported | Unsupported | 1,257 | 178 | 18 | 19 |
| Deno | 3,764 | 297 | Unsupported | Unsupported | 2,102 | 171 | 16 | 15 |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | 5,473 | 295 | Unsupported | Unsupported | 5,836 | 213 | 37 | 37 |
| Yarn 6 | 3,792 | 900 | Unsupported | Unsupported | 1,810 | 375 | 1,624 | 9 |
| Aube | 4,532 | 296 | Unsupported | Unsupported | 894 | 120 | 7 | 8 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 150.6 | 57 | 79.4 | 80.2 | 77.5 | 32 | 14.9 | 14.9 |
| LPM (stable) | 237.3 | 108.1 | 109.9 | 110.8 | 95.4 | 40.4 | 16.6 | 16.6 |
| Bun | 291.7 | 61.6 | 74.8 | 73.8 | 108.3 | 21 | 19.6 | 19.4 |
| pnpm 12 | 723.4 | 413.6 | 419.6 | 431.7 | 671.4 | 164.7 | 37.6 | 37.8 |
| pnpm 13 (global) | 802.5 | 466.1 | 469 | 473.3 | 706.5 | 155.9 | 364.7 | 165.1 |
| npm | 635.7 | 1,101.7 | 1,103.5 | 1,102.9 | 626.2 | 1,046.7 | 466.6 | 466.2 |
| Nub | 845.9 | 573.2 | Unsupported | Unsupported | 833.8 | 139.4 | 35 | 36.2 |
| Deno | 722.9 | 225.7 | Unsupported | Unsupported | 456.2 | 31.4 | 26.4 | 26.4 |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | 805.6 | 141.2 | Unsupported | Unsupported | 555.1 | 111.7 | 51.4 | 51.3 |
| Yarn 6 | 1,039.3 | 456.4 | Unsupported | Unsupported | 665.1 | 246.7 | 650.2 | 15.7 |
| Aube | 904.4 | 550.9 | Unsupported | Unsupported | 358.8 | 106 | 24.1 | 21.4 |

_Artifacts: [summary.md](suites/2026-12-23-0418-manual-full/runs/t3-install-mra-3d/summary.md) · [summary.json](suites/2026-12-23-0418-manual-full/runs/t3-install-mra-3d/summary.json) · [plan.json](suites/2026-12-23-0418-manual-full/runs/t3-install-mra-3d/plan.json)_

### min-release-age 7d (strict)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 1,419 | 90 | 318 | 411 | 938 | 46 | 6 | 6 |
| LPM (stable) | 1,511 | 108 | 334 | 359 | 1,088 | 49 | 7 | 7 |
| Bun | 3,431 | 121 | 260 | 254 | 610 | 89 | 9 | 9 |
| pnpm 12 | 1,694 | 258 | 248 | 345 | 1,530 | 169 | 14 | 14 |
| pnpm 13 (global) | 1,723 | 192 | 184 | 274 | 1,398 | 68 | 977 | 70 |
| npm | 17,318 | 9,509 | 11,345 | 11,348 | 8,988 | 6,957 | 4,361 | 1,132 |
| Nub | 4,760 | 1,498 | Unsupported | Unsupported | 1,162 | 176 | 18 | 19 |
| Deno | 2,774 | 299 | Unsupported | Unsupported | 1,479 | 164 | 15 | 14 |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | 3,469 | 312 | Unsupported | Unsupported | 2,487 | 196 | 38 | 37 |
| Yarn 6 | 3,642 | 885 | Unsupported | Unsupported | 1,566 | 377 | 1,452 | 9 |
| Aube | 4,246 | 250 | Unsupported | Unsupported | 867 | 115 | 7 | 7 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 149.8 | 58.1 | 80.3 | 81 | 75.6 | 32 | 14.9 | 14.9 |
| LPM (stable) | 230.2 | 109.5 | 112 | 110.5 | 97.9 | 40.4 | 16.6 | 16.5 |
| Bun | 291.3 | 61.2 | 71.6 | 73.9 | 92.2 | 20.7 | 19.6 | 19.7 |
| pnpm 12 | 748.1 | 425.8 | 475.6 | 469.6 | 744.5 | 163 | 37.7 | 37.8 |
| pnpm 13 (global) | 780.3 | 513.1 | 467.1 | 466.9 | 716.3 | 143.9 | 362.4 | 162.9 |
| npm | 670.1 | 1,105 | 1,107.1 | 1,107.1 | 644.3 | 1,047 | 464 | 471.1 |
| Nub | 870.9 | 565.2 | Unsupported | Unsupported | 882.5 | 133.6 | 35.1 | 37.2 |
| Deno | 783 | 228.7 | Unsupported | Unsupported | 526.6 | 31.8 | 26.4 | 26.4 |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | 867.4 | 142.8 | Unsupported | Unsupported | 559.4 | 112.4 | 51.3 | 51.3 |
| Yarn 6 | 1,032.6 | 481.7 | Unsupported | Unsupported | 650.8 | 247.3 | 685.8 | 15.9 |
| Aube | 752.6 | 438.7 | Unsupported | Unsupported | 360.7 | 100.1 | 24.2 | 22 |

_Artifacts: [summary.md](suites/2026-12-23-0418-manual-full/runs/t3-install-mra-7d/summary.md) · [summary.json](suites/2026-12-23-0418-manual-full/runs/t3-install-mra-7d/summary.json) · [plan.json](suites/2026-12-23-0418-manual-full/runs/t3-install-mra-7d/plan.json)_

---

## Peer-Heavy Storybook + Radix (62 direct deps)

### First-install cooldown comparison (default vs 1d / 3d / 7d strict)

| Manager | Default (ms / MiB) | 1d strict (ms / MiB) | 3d strict (ms / MiB) | 7d strict (ms / MiB) |
| --- | ---: | ---: | ---: | ---: |
| LPM (nightly) | 1,553 ms / 159.9 MiB | 1,738 ms / 180.5 MiB | 1,298 ms / 174 MiB | 1,627 ms / 179.6 MiB |
| LPM (stable) | 1,839 ms / 188.5 MiB | 2,165 ms / 308.7 MiB | 1,724 ms / 299.9 MiB | 2,111 ms / 311 MiB |
| Bun | 1,013 ms / 235.4 MiB | 1,432 ms / 371.7 MiB | 1,364 ms / 317.7 MiB | 1,436 ms / 364.9 MiB |
| pnpm 12 | 2,287 ms / 930.3 MiB | 2,100 ms / 963.5 MiB | 2,113 ms / 966.3 MiB | 2,312 ms / 982.7 MiB |
| pnpm 13 (global) | 2,261 ms / 999.1 MiB | 2,221 ms / 969.8 MiB | 2,279 ms / 1,110.6 MiB | 2,395 ms / 1,081.5 MiB |
| npm | 27,178 ms / 545.2 MiB | 26,109 ms / 624.3 MiB | 19,665 ms / 623.3 MiB | 26,136 ms / 629.3 MiB |
| Nub | 8,296 ms / 1,018.9 MiB | 7,854 ms / 1,017.6 MiB | 7,710 ms / 1,067.6 MiB | 7,796 ms / 1,007.1 MiB |
| Deno | 2,735 ms / 624.3 MiB | 2,742 ms / 622.2 MiB | 2,925 ms / 632.8 MiB | 3,206 ms / 649.9 MiB |
| vlt | 6,968 ms / 1,004.8 MiB | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | 4,354 ms / 943 MiB | 4,166 ms / 963.1 MiB | 2,823 ms / 1,005.9 MiB | 4,287 ms / 1,000.3 MiB |
| Yarn 6 | 2,710 ms / 1,035.9 MiB | 2,548 ms / 1,009.1 MiB | 2,128 ms / 1,027.4 MiB | 2,482 ms / 1,043.5 MiB |
| Aube | 1,994 ms / 1,443.6 MiB | 1,928 ms / 1,466.5 MiB | 1,725 ms / 1,432 MiB | 1,233 ms / 917.7 MiB |

### Product defaults (no --min-release-age)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 1,553 | 237 | 505 | 393 | 818 | 147 | 7 | 7 |
| LPM (stable) | 1,839 | 232 | 623 | 624 | 870 | 159 | 7 | 7 |
| Bun | 1,013 | 129 | 443 | 442 | 476 | 86 | 18 | 17 |
| pnpm 12 | 2,287 | 485 | 482 | 690 | 1,952 | 276 | 15 | 15 |
| pnpm 13 (global) | 2,261 | 382 | 393 | 559 | 2,005 | 102 | 1,927 | 105 |
| npm | 27,178 | 12,907 | 18,415 | 18,625 | 10,511 | 5,825 | 4,309 | 1,233 |
| Nub | 8,296 | 2,698 | Unsupported | Unsupported | 1,199 | 258 | 24 | 25 |
| Deno | 2,735 | 451 | Unsupported | Unsupported | 1,635 | 231 | 141 | 33 |
| vlt | 6,968 | 1,215 | Unsupported | Unsupported | 1,931 | 833 | 264 | 262 |
| UPM | 4,354 | 602 | Unsupported | Unsupported | 2,058 | 358 | 41 | 42 |
| Yarn 6 | 2,710 | 1,005 | Unsupported | Unsupported | 964 | 359 | 812 | 17 |
| Aube | 1,994 | 602 | Unsupported | Unsupported | 681 | 211 | 9 | 9 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 159.9 | 68.5 | 113.6 | 113.3 | 77.4 | 37.8 | 14.3 | 14.3 |
| LPM (stable) | 188.5 | 96.9 | 104.7 | 104.5 | 100.3 | 46.6 | 16 | 16 |
| Bun | 235.4 | 111.1 | 136.4 | 138 | 62.3 | 22.2 | 20.6 | 20.6 |
| pnpm 12 | 930.3 | 694.4 | 727.7 | 629.3 | 796.5 | 199.3 | 37.6 | 37.7 |
| pnpm 13 (global) | 999.1 | 781.8 | 755.9 | 656.1 | 754.7 | 180.1 | 479.6 | 199.2 |
| npm | 545.2 | 729.8 | 764.5 | 762.3 | 458.4 | 617.4 | 264.6 | 221 |
| Nub | 1,018.9 | 1,132.2 | Unsupported | Unsupported | 1,668 | 147.6 | 37.4 | 37.3 |
| Deno | 624.3 | 349.9 | Unsupported | Unsupported | 199.6 | 35.3 | 37.9 | 31.9 |
| vlt | 1,004.8 | 211.4 | Unsupported | Unsupported | 442.1 | 150.3 | 96.9 | 97.4 |
| UPM | 943 | 214.7 | Unsupported | Unsupported | 412.5 | 111.4 | 52.3 | 52.2 |
| Yarn 6 | 1,035.9 | 378 | Unsupported | Unsupported | 305.5 | 132.7 | 314.1 | 25.4 |
| Aube | 1,443.6 | 887.4 | Unsupported | Unsupported | 352.7 | 118.1 | 24.4 | 26.2 |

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

_Artifacts: [summary.md](suites/2026-12-23-0418-manual-full/runs/peer-heavy-storybook-default/summary.md) · [summary.json](suites/2026-12-23-0418-manual-full/runs/peer-heavy-storybook-default/summary.json) · [plan.json](suites/2026-12-23-0418-manual-full/runs/peer-heavy-storybook-default/plan.json)_

### min-release-age 1d (strict)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 1,738 | 217 | 455 | 636 | 814 | 111 | 7 | 7 |
| LPM (stable) | 2,165 | 242 | 674 | 712 | 870 | 121 | 7 | 7 |
| Bun | 1,432 | 124 | 410 | 413 | 464 | 81 | 17 | 16 |
| pnpm 12 | 2,100 | 501 | 494 | 650 | 1,836 | 292 | 16 | 15 |
| pnpm 13 (global) | 2,221 | 397 | 387 | 563 | 2,013 | 104 | 1,994 | 101 |
| npm | 26,109 | 12,457 | 17,501 | 17,739 | 10,452 | 5,729 | 4,944 | 1,472 |
| Nub | 7,854 | 2,794 | Unsupported | Unsupported | 1,187 | 259 | 25 | 23 |
| Deno | 2,742 | 450 | Unsupported | Unsupported | 1,612 | 232 | 167 | 31 |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | 4,166 | 597 | Unsupported | Unsupported | 1,943 | 349 | 39 | 40 |
| Yarn 6 | 2,548 | 972 | Unsupported | Unsupported | 1,071 | 339 | 703 | 17 |
| Aube | 1,928 | 558 | Unsupported | Unsupported | 680 | 208 | 9 | 9 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 180.5 | 94.6 | 153.8 | 154.9 | 78.7 | 37.7 | 14.6 | 14.6 |
| LPM (stable) | 308.7 | 172.3 | 175.2 | 174.1 | 99.3 | 46.7 | 16.6 | 16.6 |
| Bun | 371.7 | 111.5 | 132.9 | 131.7 | 62.4 | 22.2 | 20.7 | 20.7 |
| pnpm 12 | 963.5 | 731.6 | 715.6 | 614.2 | 755.4 | 199.4 | 37.7 | 37.7 |
| pnpm 13 (global) | 969.8 | 741 | 766.6 | 676 | 768.9 | 178 | 491.1 | 209.2 |
| npm | 624.3 | 1,030 | 1,041.1 | 1,030.8 | 602.1 | 888.4 | 412.2 | 481 |
| Nub | 1,017.6 | 1,125.2 | Unsupported | Unsupported | 1,657.8 | 153.6 | 37.5 | 37.5 |
| Deno | 622.2 | 351 | Unsupported | Unsupported | 199.3 | 35.4 | 37.7 | 31.8 |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | 963.1 | 209.7 | Unsupported | Unsupported | 412.2 | 109.5 | 52.2 | 52.2 |
| Yarn 6 | 1,009.1 | 374 | Unsupported | Unsupported | 311.6 | 127.4 | 331.1 | 25.4 |
| Aube | 1,466.5 | 891.1 | Unsupported | Unsupported | 362.8 | 103.9 | 26.2 | 26.3 |

_Artifacts: [summary.md](suites/2026-12-23-0418-manual-full/runs/peer-heavy-storybook-mra-1d/summary.md) · [summary.json](suites/2026-12-23-0418-manual-full/runs/peer-heavy-storybook-mra-1d/summary.json) · [plan.json](suites/2026-12-23-0418-manual-full/runs/peer-heavy-storybook-mra-1d/plan.json)_

### min-release-age 3d (strict)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 1,298 | 143 | 420 | 515 | 588 | 74 | 5 | 5 |
| LPM (stable) | 1,724 | 158 | 634 | 633 | 622 | 77 | 5 | 5 |
| Bun | 1,364 | 94 | 397 | 418 | 336 | 67 | 15 | 13 |
| pnpm 12 | 2,113 | 345 | 359 | 535 | 1,557 | 204 | 12 | 12 |
| pnpm 13 (global) | 2,279 | 272 | 284 | 454 | 1,666 | 72 | 1,561 | 77 |
| npm | 19,665 | 7,760 | 13,314 | 13,623 | 6,180 | 3,140 | 3,979 | 931 |
| Nub | 7,710 | 2,659 | Unsupported | Unsupported | 888 | 197 | 19 | 19 |
| Deno | 2,925 | 325 | Unsupported | Unsupported | 1,133 | 160 | 164 | 22 |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | 2,823 | 385 | Unsupported | Unsupported | 1,506 | 236 | 29 | 28 |
| Yarn 6 | 2,128 | 768 | Unsupported | Unsupported | 786 | 264 | 717 | 13 |
| Aube | 1,725 | 456 | Unsupported | Unsupported | 518 | 167 | 7 | 7 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 174 | 94.8 | 154.9 | 156 | 76.1 | 37.9 | 14.6 | 14.6 |
| LPM (stable) | 299.9 | 172.4 | 174.1 | 176.4 | 99.6 | 46.3 | 16.6 | 16.6 |
| Bun | 317.7 | 112.3 | 135.3 | 132.5 | 50.9 | 22.2 | 20.6 | 20.6 |
| pnpm 12 | 966.3 | 734.5 | 776 | 662.4 | 765.2 | 191.4 | 37.6 | 37.6 |
| pnpm 13 (global) | 1,110.6 | 758.2 | 867.4 | 717.5 | 749.6 | 182 | 451.9 | 195.6 |
| npm | 623.3 | 1,037 | 1,032.8 | 1,034.6 | 594.5 | 887.8 | 414.4 | 480 |
| Nub | 1,067.6 | 1,131.1 | Unsupported | Unsupported | 1,638.4 | 145.7 | 37.5 | 37.4 |
| Deno | 632.8 | 352.2 | Unsupported | Unsupported | 200.8 | 35.3 | 37.9 | 31.9 |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | 1,005.9 | 213.8 | Unsupported | Unsupported | 413 | 110.6 | 52.1 | 52.2 |
| Yarn 6 | 1,027.4 | 368.8 | Unsupported | Unsupported | 314 | 126.4 | 312.1 | 25.4 |
| Aube | 1,432 | 895.5 | Unsupported | Unsupported | 354.8 | 119.9 | 26.2 | 24.8 |

_Artifacts: [summary.md](suites/2026-12-23-0418-manual-full/runs/peer-heavy-storybook-mra-3d/summary.md) · [summary.json](suites/2026-12-23-0418-manual-full/runs/peer-heavy-storybook-mra-3d/summary.json) · [plan.json](suites/2026-12-23-0418-manual-full/runs/peer-heavy-storybook-mra-3d/plan.json)_

### min-release-age 7d (strict)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 1,627 | 217 | 449 | 569 | 757 | 104 | 7 | 7 |
| LPM (stable) | 2,111 | 238 | 692 | 640 | 846 | 116 | 7 | 7 |
| Bun | 1,436 | 122 | 411 | 429 | 492 | 82 | 18 | 17 |
| pnpm 12 | 2,312 | 493 | 497 | 638 | 2,509 | 262 | 15 | 14 |
| pnpm 13 (global) | 2,395 | 397 | 406 | 562 | 2,687 | 97 | 2,197 | 98 |
| npm | 26,136 | 12,088 | 17,407 | 17,775 | 10,380 | 5,632 | 4,979 | 1,431 |
| Nub | 7,796 | 3,295 | Unsupported | Unsupported | 1,173 | 250 | 24 | 23 |
| Deno | 3,206 | 456 | Unsupported | Unsupported | 1,573 | 204 | 134 | 32 |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | 4,287 | 587 | Unsupported | Unsupported | 1,926 | 336 | 39 | 39 |
| Yarn 6 | 2,482 | 979 | Unsupported | Unsupported | 895 | 342 | 734 | 17 |
| Aube | 1,233 | 405 | Unsupported | Unsupported | 641 | 196 | 10 | 9 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 179.6 | 96 | 155.6 | 157.1 | 77.5 | 37.8 | 14.6 | 14.6 |
| LPM (stable) | 311 | 174.1 | 176.9 | 177.9 | 101.9 | 47.1 | 16.6 | 16.6 |
| Bun | 364.9 | 111.5 | 133.2 | 130.7 | 59.9 | 22.2 | 20.6 | 20.7 |
| pnpm 12 | 982.7 | 773.9 | 825.9 | 668.1 | 783.5 | 199.3 | 37.6 | 37.6 |
| pnpm 13 (global) | 1,081.5 | 829.7 | 828.7 | 730.8 | 757.2 | 179.9 | 504.3 | 201.3 |
| npm | 629.3 | 1,034.8 | 1,032.6 | 1,037.7 | 605.4 | 887 | 412.5 | 481.3 |
| Nub | 1,007.1 | 1,188.4 | Unsupported | Unsupported | 1,644 | 145.6 | 37.4 | 37.5 |
| Deno | 649.9 | 364.1 | Unsupported | Unsupported | 207.3 | 35.4 | 37.8 | 32 |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | 1,000.3 | 212.2 | Unsupported | Unsupported | 405 | 110.6 | 52.1 | 52.2 |
| Yarn 6 | 1,043.5 | 378.6 | Unsupported | Unsupported | 330.8 | 132.9 | 319.1 | 25.4 |
| Aube | 917.7 | 561.8 | Unsupported | Unsupported | 350.8 | 109.9 | 26.1 | 24.3 |

_Artifacts: [summary.md](suites/2026-12-23-0418-manual-full/runs/peer-heavy-storybook-mra-7d/summary.md) · [summary.json](suites/2026-12-23-0418-manual-full/runs/peer-heavy-storybook-mra-7d/summary.json) · [plan.json](suites/2026-12-23-0418-manual-full/runs/peer-heavy-storybook-mra-7d/plan.json)_

---

## Monorepo create-t3-turbo (14 workspace packages + catalogs)

### First-install cooldown comparison (default vs 1d / 3d / 7d strict)

| Manager | Default (ms / MiB) | 1d strict (ms / MiB) | 3d strict (ms / MiB) | 7d strict (ms / MiB) |
| --- | ---: | ---: | ---: | ---: |
| LPM (nightly) | 3,753 ms / 291.7 MiB | 5,051 ms / 301.7 MiB | 5,256 ms / 300.6 MiB | 4,207 ms / 307.4 MiB |
| LPM (stable) | 6,637 ms / 292 MiB | Blocked | Blocked | Blocked |
| Bun | 2,453 ms / 417.8 MiB | 5,370 ms / 526.8 MiB | 4,965 ms / 561.2 MiB | 4,731 ms / 479.1 MiB |
| pnpm 12 | 7,175 ms / 1,229.7 MiB | 7,448 ms / 1,265.3 MiB | 8,256 ms / 1,263.2 MiB | 8,510 ms / 1,369.4 MiB |
| pnpm 13 (global) | 7,607 ms / 1,329.4 MiB | 7,869 ms / 1,297.4 MiB | 8,594 ms / 1,333.6 MiB | 8,950 ms / 1,410.8 MiB |
| npm | Blocked | Blocked | Blocked | Blocked |
| Nub | 14,165 ms / 2,225.6 MiB | 14,820 ms / 2,279.9 MiB | 14,667 ms / 2,289.8 MiB | 15,188 ms / 2,130.7 MiB |
| Deno | Blocked | Blocked | Blocked | Blocked |
| vlt | Blocked | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Blocked | Blocked |
| Aube | 7,299 ms / 2,597.3 MiB | 8,739 ms / 2,532.7 MiB | 7,755 ms / 2,557.2 MiB | 7,290 ms / 1,929.8 MiB |

### Product defaults (no --min-release-age)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 3,753 | 419 | 767 | 819 | 2,846 | 266 | 9 | 5 |
| LPM (stable) | 6,637 | 576 | 1,209 | 1,026 | 5,673 | 376 | 8 | 5 |
| Bun | 2,453 | 663 | 1,308 | 1,334 | 1,483 | 591 | 24 | 24 |
| pnpm 12 | 7,175 | 1,214 | 1,235 | 2,293 | 3,321 | 948 | 14 | 14 |
| pnpm 13 (global) | 7,607 | 621 | 647 | 1,701 | 3,500 | 187 | 2,528 | 188 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 14,165 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 7,299 | 1,277 | Unsupported | Unsupported | 1,985 | 594 | 10 | 9 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 291.7 | 121 | 175.3 | 170.6 | 139.5 | 71.1 | 18.2 | 16.4 |
| LPM (stable) | 292 | 189.1 | 222.2 | 221.3 | 231.1 | 114.8 | 18.2 | 17.3 |
| Bun | 417.8 | 188 | 204.5 | 204.6 | 254.8 | 26.3 | 25.1 | 24.9 |
| pnpm 12 | 1,229.7 | 1,369.4 | 1,349.6 | 1,121.6 | 1,150.2 | 321.8 | 42.2 | 44.4 |
| pnpm 13 (global) | 1,329.4 | 1,327.3 | 1,401.7 | 1,154.9 | 1,177.3 | 302.5 | 630.3 | 317 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 2,225.6 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 2,597.3 | 1,671.2 | Unsupported | Unsupported | 466.5 | 181.8 | 25.4 | 25.4 |

**Median `node_modules` entries (lstat, symlinks not followed)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 342 | 342 | 342 | 342 | 342 | 342 | 342 | 342 |
| LPM (stable) | 406 | 406 | 406 | 406 | 404 | 403 | 406 | 406 |
| Bun | 87,435 | 87,429 | 87,429 | 87,426 | 87,440 | 87,439 | 87,439 | 87,439 |
| pnpm 12 | 99,694 | 99,694 | 99,694 | 99,694 | 99,694 | 99,694 | 99,694 | 99,694 |
| pnpm 13 (global) | 1,549 | 1,549 | 1,549 | 1,549 | 1,549 | 1,549 | 1,549 | 1,549 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 86,551 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 86,849 | 86,849 | Unsupported | Unsupported | 86,501 | 86,501 | 86,849 | 86,849 |

_Artifacts: [summary.md](suites/2026-12-23-0418-manual-full/runs/create-t3-turbo-default/summary.md) · [summary.json](suites/2026-12-23-0418-manual-full/runs/create-t3-turbo-default/summary.json) · [plan.json](suites/2026-12-23-0418-manual-full/runs/create-t3-turbo-default/plan.json)_

### min-release-age 1d (strict)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 5,051 | 641 | 1,366 | 1,381 | 3,974 | 399 | 13 | 8 |
| LPM (stable) | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Bun | 5,370 | 803 | 1,366 | 1,393 | 1,944 | 700 | 31 | 31 |
| pnpm 12 | 7,448 | 1,542 | 1,546 | 2,461 | 4,414 | 1,144 | 18 | 19 |
| pnpm 13 (global) | 7,869 | 909 | 956 | 1,838 | 4,590 | 278 | 3,286 | 264 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 14,820 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 8,739 | 1,597 | Unsupported | Unsupported | 2,583 | 733 | 12 | 12 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 301.7 | 159.8 | 242 | 228.8 | 135.3 | 70 | 18.2 | 16.7 |
| LPM (stable) | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Bun | 526.8 | 186.7 | 204.1 | 203.6 | 275.5 | 26.6 | 25.2 | 25.1 |
| pnpm 12 | 1,265.3 | 1,168.4 | 1,158.1 | 1,018.7 | 1,111.2 | 318.6 | 42.2 | 45.6 |
| pnpm 13 (global) | 1,297.4 | 1,195.9 | 1,278.3 | 1,085.7 | 1,160.7 | 304.5 | 609.9 | 315.2 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 2,279.9 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 2,532.7 | 1,679.2 | Unsupported | Unsupported | 469.2 | 187.8 | 25.4 | 25.4 |

_Artifacts: [summary.md](suites/2026-12-23-0418-manual-full/runs/create-t3-turbo-mra-1d/summary.md) · [summary.json](suites/2026-12-23-0418-manual-full/runs/create-t3-turbo-mra-1d/summary.json) · [plan.json](suites/2026-12-23-0418-manual-full/runs/create-t3-turbo-mra-1d/plan.json)_

### min-release-age 3d (strict)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 5,256 | 614 | 1,249 | 1,415 | 3,803 | 369 | 12 | 8 |
| LPM (stable) | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Bun | 4,965 | 803 | 1,432 | 1,403 | 1,876 | 706 | 31 | 30 |
| pnpm 12 | 8,256 | 1,570 | 1,529 | 2,438 | 4,324 | 1,165 | 16 | 18 |
| pnpm 13 (global) | 8,594 | 904 | 895 | 1,840 | 4,702 | 261 | 3,341 | 241 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 14,667 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 7,755 | 1,570 | Unsupported | Unsupported | 2,514 | 705 | 12 | 12 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 300.6 | 157.7 | 233.9 | 225 | 137.9 | 69.8 | 18.2 | 16.7 |
| LPM (stable) | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Bun | 561.2 | 187.1 | 204.1 | 203.8 | 274.1 | 26.6 | 25.1 | 25.1 |
| pnpm 12 | 1,263.2 | 1,155.9 | 1,145.5 | 1,081.5 | 1,126.5 | 317.7 | 42.2 | 42.7 |
| pnpm 13 (global) | 1,333.6 | 1,168.6 | 1,173.8 | 1,090.4 | 1,220.1 | 300.6 | 621.2 | 318.8 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 2,289.8 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 2,557.2 | 1,683.1 | Unsupported | Unsupported | 473 | 181.9 | 25.4 | 25.5 |

_Artifacts: [summary.md](suites/2026-12-23-0418-manual-full/runs/create-t3-turbo-mra-3d/summary.md) · [summary.json](suites/2026-12-23-0418-manual-full/runs/create-t3-turbo-mra-3d/summary.json) · [plan.json](suites/2026-12-23-0418-manual-full/runs/create-t3-turbo-mra-3d/plan.json)_

### min-release-age 7d (strict)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 4,207 | 455 | 1,077 | 1,241 | 2,747 | 258 | 9 | 5 |
| LPM (stable) | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Bun | 4,731 | 660 | 1,303 | 1,339 | 1,536 | 594 | 24 | 24 |
| pnpm 12 | 8,510 | 1,218 | 1,245 | 2,354 | 3,721 | 922 | 15 | 13 |
| pnpm 13 (global) | 8,950 | 649 | 680 | 1,727 | 3,621 | 188 | 2,847 | 177 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 15,188 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 7,290 | 1,112 | Unsupported | Unsupported | 2,028 | 595 | 9 | 8 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 307.4 | 161.4 | 248.3 | 231.7 | 136.6 | 71 | 18.2 | 16.7 |
| LPM (stable) | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Bun | 479.1 | 187.8 | 205.2 | 205 | 249.5 | 26.9 | 25 | 25.1 |
| pnpm 12 | 1,369.4 | 1,332.4 | 1,325.7 | 1,121.5 | 1,155.6 | 327 | 44 | 44.2 |
| pnpm 13 (global) | 1,410.8 | 1,317.1 | 1,431.8 | 1,242 | 1,184.1 | 302.6 | 629 | 315 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 2,130.7 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 1,929.8 | 1,276.4 | Unsupported | Unsupported | 460.9 | 171.8 | 25.4 | 25.4 |

_Artifacts: [summary.md](suites/2026-12-23-0418-manual-full/runs/create-t3-turbo-mra-7d/summary.md) · [summary.json](suites/2026-12-23-0418-manual-full/runs/create-t3-turbo-mra-7d/summary.json) · [plan.json](suites/2026-12-23-0418-manual-full/runs/create-t3-turbo-mra-7d/plan.json)_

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
- **peer-heavy-storybook**: `package.json` SHA-256 `5e8b03af750f844f72ee443169b7a427e7cb87df15904bfe478ac661877e1fa8`, tree SHA-256 `5a84cd680607aa7608e04144d1fb295f702c96e8e13cdd97d690a6f24decd365`
- **create-t3-turbo**: `package.json` SHA-256 `570e771d0a5d2a226c849049de578343f17b6091237dd817fe86a99cd412ad8d`, tree SHA-256 `0badfa22a9308afec78d347e23c3b557f1e19a0df2077c5f3c18ee3f18d5e2c7`, 13 workspace members

### Credential scan

Scanned 62 files: **0 token matches** (must be 0).

