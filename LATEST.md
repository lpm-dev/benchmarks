# LPM Package Manager Benchmarks — 2026-12-27-weekly

Generated at `2026-12-27T14:27:16.692Z` · Mode: **weekly** · Runner: `ubuntu-24.04-arm` (Linux arm64, ext4) · [Workflow run](https://github.com/lpm-dev/benchmarks/actions/runs/52094032786)

- Completed cells: **12**
- LPM Nightly: `v0.92.0-nightly.20261227.327.1db9551` · LPM Stable: `v0.91.0`
- Managers: **12** on `default` (`lpm`, `lpm-stable`, `bun`, `pnpm`, `pnpm13` [global virtual store], `npm`, `nub`, `deno`, `vlt`, `upm`, `yarn`, `aube` [`trustPolicy=off`]); **11 MRA-capable** on `1d`/`3d`/`7d` (`vlt` marked `N/A`).

> No LPM Nightly regressions >15% vs. previous run (`2026-12-26-daily`) or rolling median.

## Head-to-Head Summary (Product Defaults)

### T3 App (25 direct deps)

| State | LPM nightly (ms / vs 2026-12-26-daily) | LPM stable (ms) | Bun (ms) | pnpm 12 (ms) | pnpm 13 global (ms) | Aube (ms) | Nightly / Bun | Nightly / pnpm13 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install | 732 (-1.1%) | 766 | 921 | 1,702 | 1,804 | 4,215 | 0.79× | 0.41× |
| Fresh / warm | 46 (-8.0%) | 51 | 119 | 265 | 200 | 287 | 0.39× | 0.23× |
| Stale cache (2h) | 156 (-22.4%) | 162 | 260 | 261 | 195 | Unsup. | 0.60× | 0.80× |
| Expired meta | 154 (-19.4%) | 222 | 259 | 359 | 295 | Unsup. | 0.59× | 0.52× |
| CI cold | 613 (-1.6%) | 592 | 732 | 1,566 | 1,444 | 883 | 0.84× | 0.42× |
| CI warm | 28 (-15.2%) | 33 | 84 | 179 | 75 | 120 | 0.33× | 0.37× |
| Installed / cache gone | 7 (0.0%) | 6 | 9 | 16 | 866 | 8 | 0.78× | 0.01× |
| Up to date | 7 (+16.7%) | 6 | 9 | 16 | 74 | 7 | 0.78× | 0.09× |

### Peer-Heavy Storybook + Radix (62 direct deps)

| State | LPM nightly (ms / vs 2026-12-26-daily) | LPM stable (ms) | Bun (ms) | pnpm 12 (ms) | pnpm 13 global (ms) | Aube (ms) | Nightly / Bun | Nightly / pnpm13 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install | 1,142 (-2.1%) | 1,143 | 1,004 | 1,565 | 1,683 | 1,894 | 1.14× | 0.68× |
| Fresh / warm | 128 (-12.3%) | 139 | 129 | 457 | 345 | 628 | 0.99× | 0.37× |
| Stale cache (2h) | 367 (-12.8%) | 402 | 423 | 462 | 353 | Unsup. | 0.87× | 1.04× |
| Expired meta | 274 (-15.4%) | 309 | 403 | 651 | 518 | Unsup. | 0.68× | 0.53× |
| CI cold | 632 (-2.8%) | 646 | 475 | 1,110 | 1,174 | 689 | 1.33× | 0.54× |
| CI warm | 47 (-29.9%) | 68 | 85 | 281 | 105 | 215 | 0.55× | 0.45× |
| Installed / cache gone | 8 (+14.3%) | 8 | 18 | 17 | 1,568 | 10 | 0.44× | 0.01× |
| Up to date | 8 (+14.3%) | 8 | 19 | 18 | 107 | 11 | 0.42× | 0.07× |

### Monorepo create-t3-turbo (14 workspace packages + catalogs)

| State | LPM nightly (ms / vs 2026-12-26-daily) | LPM stable (ms) | Bun (ms) | pnpm 12 (ms) | pnpm 13 global (ms) | Aube (ms) | Nightly / Bun | Nightly / pnpm13 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install | 3,139 (-9.0%) | 3,370 | 3,054 | 8,499 | 8,849 | 8,954 | 1.03× | 0.35× |
| Fresh / warm | 338 (-10.1%) | 347 | 791 | 1,533 | 862 | 1,632 | 0.43× | 0.39× |
| Stale cache (2h) | 885 (+14.9%) | 764 | 1,858 | 1,575 | 902 | Unsup. | 0.48× | 0.98× |
| Expired meta | 837 (+5.4%) | 807 | 1,722 | 3,146 | 2,522 | Unsup. | 0.49× | 0.33× |
| CI cold | 2,450 (-3.0%) | 2,577 | 1,978 | 4,114 | 4,495 | 2,653 | 1.24× | 0.55× |
| CI warm | 139 (-28.4%) | 194 | 700 | 1,130 | 251 | 717 | 0.20× | 0.55× |
| Installed / cache gone | 12 (-7.7%) | 12 | 29 | 18 | 3,332 | 10 | 0.41× | 0.00× |
| Up to date | 8 (0.0%) | 7 | 30 | 18 | 247 | 11 | 0.27× | 0.03× |

---

## Environment & Network Preflight

- Host: `linux-arm64`, kernel `7.0.0-1020-azure`, CPU `unknown`, RAM 15,941.4 MiB, filesystem `ext4`
- Node: `v26.15.0` · Samples per cell: **5** (+ 3 LPM timing diagnostics)

| Cell | Elapsed (min) | next-16.1.0.tgz (Mbps) | drizzle-orm-0.41.0.tgz (Mbps) |
| --- | ---: | ---: | ---: |
| create-t3-turbo-default | 129.1 | 878 | 58.4 |
| create-t3-turbo-mra-1d | 84 | 1981.1 | 120.3 |
| create-t3-turbo-mra-3d | 75.7 | 2446.7 | 203 |
| create-t3-turbo-mra-7d | 75.3 | 1997.1 | 205.5 |
| peer-heavy-storybook-default | 87.9 | 1945.7 | 128.2 |
| peer-heavy-storybook-mra-1d | 59.1 | 1772.9 | 191.9 |
| peer-heavy-storybook-mra-3d | 58.4 | 1639.4 | 214.6 |
| peer-heavy-storybook-mra-7d | 59.2 | 1762.9 | 174.4 |
| t3-install-default | 60.9 | 1624.8 | 128.6 |
| t3-install-mra-1d | 59.9 | 1293.8 | 90.9 |
| t3-install-mra-3d | 56 | 1766.8 | 137.5 |
| t3-install-mra-7d | 55.2 | 1574 | 105.6 |

---

## T3 App (25 direct deps)

### First-install cooldown comparison (default vs 1d / 3d / 7d strict)

| Manager | Default (ms / MiB) | 1d strict (ms / MiB) | 3d strict (ms / MiB) | 7d strict (ms / MiB) |
| --- | ---: | ---: | ---: | ---: |
| LPM (nightly) | 732 ms / 105 MiB | 1,152 ms / 158.1 MiB | 927 ms / 165.1 MiB | 988 ms / 153.4 MiB |
| LPM (stable) | 766 ms / 102 MiB | 1,107 ms / 153.8 MiB | 937 ms / 166.2 MiB | 834 ms / 148.1 MiB |
| Bun | 921 ms / 198.5 MiB | 3,492 ms / 290.6 MiB | 3,440 ms / 292.5 MiB | 3,424 ms / 288.4 MiB |
| pnpm 12 | 1,702 ms / 420.9 MiB | 1,661 ms / 420.4 MiB | 1,743 ms / 433.8 MiB | 1,611 ms / 417.1 MiB |
| pnpm 13 (global) | 1,804 ms / 764.5 MiB | 1,732 ms / 783.9 MiB | 1,712 ms / 787.8 MiB | 1,618 ms / 759.8 MiB |
| npm | 17,071 ms / 487.8 MiB | 17,924 ms / 636.4 MiB | 17,355 ms / 670.9 MiB | 12,665 ms / 665.7 MiB |
| Nub | 4,656 ms / 1,221.3 MiB | 4,475 ms / 1,143.8 MiB | 4,567 ms / 1,054 MiB | 4,020 ms / 1,023.9 MiB |
| Deno | 3,929 ms / 741.5 MiB | 4,021 ms / 688.8 MiB | 3,640 ms / 770.1 MiB | 3,797 ms / 713.3 MiB |
| vlt | 6,540 ms / 982 MiB | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | 4,522 ms / 791.3 MiB | 7,423 ms / 801 MiB | 3,437 ms / 807.2 MiB | 5,075 ms / 833.4 MiB |
| Yarn 6 | 3,259 ms / 1,071.8 MiB | 3,132 ms / 1,041.3 MiB | 3,189 ms / 1,054.7 MiB | 3,218 ms / 1,074.4 MiB |
| Aube | 4,215 ms / 910.9 MiB | 3,980 ms / 906.1 MiB | 4,020 ms / 908.2 MiB | 3,900 ms / 922.3 MiB |

### Product defaults (no --min-release-age)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 732 | 46 | 156 | 154 | 613 | 28 | 7 | 7 |
| LPM (stable) | 766 | 51 | 162 | 222 | 592 | 33 | 6 | 6 |
| Bun | 921 | 119 | 260 | 259 | 732 | 84 | 9 | 9 |
| pnpm 12 | 1,702 | 265 | 261 | 359 | 1,566 | 179 | 16 | 16 |
| pnpm 13 (global) | 1,804 | 200 | 195 | 295 | 1,444 | 75 | 866 | 74 |
| npm | 17,071 | 9,170 | 11,046 | 10,980 | 8,365 | 6,603 | 1,071 | 708 |
| Nub | 4,656 | 1,072 | Unsupported | Unsupported | 1,192 | 182 | 17 | 17 |
| Deno | 3,929 | 300 | Unsupported | Unsupported | 1,942 | 166 | 17 | 16 |
| vlt | 6,540 | 651 | Unsupported | Unsupported | 2,243 | 518 | 254 | 261 |
| UPM | 4,522 | 310 | Unsupported | Unsupported | 4,275 | 219 | 40 | 39 |
| Yarn 6 | 3,259 | 918 | Unsupported | Unsupported | 1,736 | 390 | 1,588 | 9 |
| Aube | 4,215 | 287 | Unsupported | Unsupported | 883 | 120 | 8 | 7 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 105 | 38.5 | 46.9 | 46.9 | 85.2 | 29.3 | 15.7 | 15.7 |
| LPM (stable) | 102 | 39.4 | 47.9 | 47.8 | 94.6 | 30.4 | 15.9 | 15.9 |
| Bun | 198.5 | 61.3 | 72.5 | 72.7 | 84.4 | 20.8 | 19.6 | 19.6 |
| pnpm 12 | 420.9 | 310.3 | 328.8 | 293.9 | 428.7 | 123.6 | 36.1 | 36.1 |
| pnpm 13 (global) | 764.5 | 461.5 | 443.3 | 450.3 | 714.3 | 154 | 356.7 | 163 |
| npm | 487.8 | 842.5 | 845.6 | 843.5 | 432.9 | 755.5 | 184.3 | 156.7 |
| Nub | 1,221.3 | 496 | Unsupported | Unsupported | 833.1 | 115.3 | 32.9 | 33 |
| Deno | 741.5 | 225.6 | Unsupported | Unsupported | 518.2 | 31.2 | 26.4 | 26.3 |
| vlt | 982 | 147 | Unsupported | Unsupported | 704.2 | 118.3 | 97 | 96.7 |
| UPM | 791.3 | 135.1 | Unsupported | Unsupported | 559.7 | 113.1 | 51.4 | 51.3 |
| Yarn 6 | 1,071.8 | 470 | Unsupported | Unsupported | 669.9 | 246.8 | 663.7 | 15.7 |
| Aube | 910.9 | 558.9 | Unsupported | Unsupported | 368.7 | 100.1 | 24.4 | 21.6 |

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

_Artifacts: [summary.md](suites/2026-12-27-weekly/runs/t3-install-default/summary.md) · [summary.json](suites/2026-12-27-weekly/runs/t3-install-default/summary.json) · [plan.json](suites/2026-12-27-weekly/runs/t3-install-default/plan.json)_

### min-release-age 1d (strict)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 1,152 | 72 | 371 | 456 | 813 | 29 | 7 | 7 |
| LPM (stable) | 1,107 | 72 | 387 | 481 | 618 | 33 | 7 | 7 |
| Bun | 3,492 | 116 | 300 | 283 | 683 | 92 | 9 | 10 |
| pnpm 12 | 1,661 | 265 | 266 | 392 | 1,649 | 186 | 18 | 15 |
| pnpm 13 (global) | 1,732 | 188 | 195 | 326 | 1,437 | 73 | 870 | 76 |
| npm | 17,924 | 9,886 | 12,373 | 12,510 | 9,544 | 7,394 | 4,048 | 1,170 |
| Nub | 4,475 | 1,088 | Unsupported | Unsupported | 1,245 | 175 | 18 | 18 |
| Deno | 4,021 | 315 | Unsupported | Unsupported | 2,395 | 175 | 16 | 17 |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | 7,423 | 303 | Unsupported | Unsupported | 7,425 | 213 | 38 | 39 |
| Yarn 6 | 3,132 | 918 | Unsupported | Unsupported | 1,822 | 390 | 1,729 | 10 |
| Aube | 3,980 | 283 | Unsupported | Unsupported | 919 | 123 | 7 | 8 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 158.1 | 55.6 | 75.1 | 76.7 | 85 | 30.2 | 16.3 | 16.3 |
| LPM (stable) | 153.8 | 56.2 | 76.2 | 77.8 | 95.7 | 31.1 | 16.6 | 16.5 |
| Bun | 290.6 | 61.4 | 74.1 | 73.5 | 123.1 | 20.8 | 19.6 | 19.6 |
| pnpm 12 | 420.4 | 303.8 | 314.6 | 328.3 | 409.7 | 125.9 | 36.2 | 36.3 |
| pnpm 13 (global) | 783.9 | 478 | 479.6 | 424.4 | 698.2 | 152 | 352.5 | 161 |
| npm | 636.4 | 1,105.5 | 1,104.9 | 1,107.7 | 636.7 | 1,046.5 | 468.1 | 472.5 |
| Nub | 1,143.8 | 501.8 | Unsupported | Unsupported | 827 | 117.4 | 32.8 | 32.9 |
| Deno | 688.8 | 226.1 | Unsupported | Unsupported | 480.4 | 31.5 | 26.4 | 26.5 |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | 801 | 133.1 | Unsupported | Unsupported | 549.4 | 110.4 | 51.3 | 51.3 |
| Yarn 6 | 1,041.3 | 475.2 | Unsupported | Unsupported | 671 | 247.3 | 664.9 | 15.8 |
| Aube | 906.1 | 547.2 | Unsupported | Unsupported | 368.7 | 105.9 | 24.4 | 22.5 |

_Artifacts: [summary.md](suites/2026-12-27-weekly/runs/t3-install-mra-1d/summary.md) · [summary.json](suites/2026-12-27-weekly/runs/t3-install-mra-1d/summary.json) · [plan.json](suites/2026-12-27-weekly/runs/t3-install-mra-1d/plan.json)_

### min-release-age 3d (strict)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 927 | 72 | 335 | 365 | 567 | 29 | 7 | 7 |
| LPM (stable) | 937 | 73 | 279 | 360 | 584 | 33 | 7 | 7 |
| Bun | 3,440 | 115 | 244 | 236 | 638 | 89 | 9 | 9 |
| pnpm 12 | 1,743 | 260 | 259 | 342 | 1,450 | 178 | 15 | 15 |
| pnpm 13 (global) | 1,712 | 190 | 210 | 268 | 1,427 | 74 | 780 | 74 |
| npm | 17,355 | 9,795 | 11,436 | 11,299 | 9,099 | 7,203 | 4,025 | 1,161 |
| Nub | 4,567 | 1,368 | Unsupported | Unsupported | 1,183 | 176 | 17 | 18 |
| Deno | 3,640 | 307 | Unsupported | Unsupported | 1,510 | 171 | 16 | 15 |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | 3,437 | 293 | Unsupported | Unsupported | 2,522 | 207 | 39 | 38 |
| Yarn 6 | 3,189 | 897 | Unsupported | Unsupported | 1,599 | 366 | 1,437 | 9 |
| Aube | 4,020 | 298 | Unsupported | Unsupported | 859 | 120 | 8 | 8 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 165.1 | 56.2 | 75.2 | 76.8 | 92.3 | 30.1 | 16.3 | 16.3 |
| LPM (stable) | 166.2 | 56.1 | 76.4 | 77.6 | 102.1 | 31.1 | 16.5 | 16.5 |
| Bun | 292.5 | 61.3 | 72.7 | 72.6 | 110 | 20.8 | 19.7 | 19.4 |
| pnpm 12 | 433.8 | 319.3 | 308.8 | 317.8 | 424.5 | 127.8 | 36.2 | 36.3 |
| pnpm 13 (global) | 787.8 | 465.2 | 460.8 | 436.6 | 688.2 | 156 | 362.8 | 163.1 |
| npm | 670.9 | 1,106.7 | 1,107.6 | 1,106.6 | 642.2 | 1,044.7 | 463.6 | 459.2 |
| Nub | 1,054 | 555.9 | Unsupported | Unsupported | 873.5 | 115.3 | 32.9 | 32.9 |
| Deno | 770.1 | 226.8 | Unsupported | Unsupported | 525.5 | 31.3 | 26.4 | 26.3 |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | 807.2 | 133.9 | Unsupported | Unsupported | 593.2 | 112.6 | 51.4 | 51.4 |
| Yarn 6 | 1,054.7 | 461.2 | Unsupported | Unsupported | 671.1 | 247.2 | 665.3 | 15.7 |
| Aube | 908.2 | 563 | Unsupported | Unsupported | 352.7 | 96 | 24.4 | 22.7 |

_Artifacts: [summary.md](suites/2026-12-27-weekly/runs/t3-install-mra-3d/summary.md) · [summary.json](suites/2026-12-27-weekly/runs/t3-install-mra-3d/summary.json) · [plan.json](suites/2026-12-27-weekly/runs/t3-install-mra-3d/plan.json)_

### min-release-age 7d (strict)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 988 | 49 | 311 | 439 | 657 | 19 | 5 | 5 |
| LPM (stable) | 834 | 50 | 313 | 460 | 507 | 22 | 4 | 4 |
| Bun | 3,424 | 87 | 259 | 262 | 509 | 65 | 6 | 6 |
| pnpm 12 | 1,611 | 185 | 184 | 298 | 1,333 | 131 | 11 | 10 |
| pnpm 13 (global) | 1,618 | 130 | 127 | 236 | 1,190 | 47 | 680 | 52 |
| npm | 12,665 | 5,842 | 8,005 | 8,132 | 4,892 | 4,143 | 3,596 | 737 |
| Nub | 4,020 | 1,470 | Unsupported | Unsupported | 904 | 131 | 13 | 13 |
| Deno | 3,797 | 224 | Unsupported | Unsupported | 2,030 | 124 | 10 | 10 |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | 5,075 | 194 | Unsupported | Unsupported | 4,865 | 140 | 25 | 25 |
| Yarn 6 | 3,218 | 737 | Unsupported | Unsupported | 1,519 | 332 | 1,367 | 7 |
| Aube | 3,900 | 223 | Unsupported | Unsupported | 746 | 93 | 5 | 6 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 153.4 | 56.6 | 76.1 | 77.6 | 82.7 | 30.1 | 16.3 | 16.3 |
| LPM (stable) | 148.1 | 56.9 | 77.4 | 78.7 | 91.4 | 31.1 | 16.6 | 16.5 |
| Bun | 288.4 | 62 | 73.5 | 73.6 | 122.4 | 21 | 19.6 | 19.6 |
| pnpm 12 | 417.1 | 330 | 341 | 337.7 | 406.6 | 124 | 36.2 | 36.3 |
| pnpm 13 (global) | 759.8 | 465.8 | 491.8 | 473.6 | 694.5 | 155.9 | 344.5 | 158.9 |
| npm | 665.7 | 1,102.5 | 1,102.8 | 1,105.4 | 638.5 | 1,037.9 | 461.7 | 461.5 |
| Nub | 1,023.9 | 568.2 | Unsupported | Unsupported | 771 | 115.4 | 32.8 | 33 |
| Deno | 713.3 | 229.9 | Unsupported | Unsupported | 459.6 | 31.4 | 26.4 | 26.4 |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | 833.4 | 133.9 | Unsupported | Unsupported | 557.5 | 112.5 | 51.4 | 51.4 |
| Yarn 6 | 1,074.4 | 482.8 | Unsupported | Unsupported | 661.6 | 246.2 | 652.1 | 15.8 |
| Aube | 922.3 | 549.2 | Unsupported | Unsupported | 352.6 | 100.1 | 22.2 | 24.3 |

_Artifacts: [summary.md](suites/2026-12-27-weekly/runs/t3-install-mra-7d/summary.md) · [summary.json](suites/2026-12-27-weekly/runs/t3-install-mra-7d/summary.json) · [plan.json](suites/2026-12-27-weekly/runs/t3-install-mra-7d/plan.json)_

---

## Peer-Heavy Storybook + Radix (62 direct deps)

### First-install cooldown comparison (default vs 1d / 3d / 7d strict)

| Manager | Default (ms / MiB) | 1d strict (ms / MiB) | 3d strict (ms / MiB) | 7d strict (ms / MiB) |
| --- | ---: | ---: | ---: | ---: |
| LPM (nightly) | 1,142 ms / 176.2 MiB | 1,346 ms / 209.6 MiB | 1,456 ms / 204.2 MiB | 1,473 ms / 197.6 MiB |
| LPM (stable) | 1,143 ms / 181 MiB | 1,317 ms / 192.3 MiB | 1,353 ms / 187.2 MiB | 1,329 ms / 183.5 MiB |
| Bun | 1,004 ms / 242.9 MiB | 1,332 ms / 345.5 MiB | 1,401 ms / 396.6 MiB | 1,498 ms / 358.8 MiB |
| pnpm 12 | 1,565 ms / 502.9 MiB | 1,461 ms / 477.2 MiB | 1,829 ms / 549.4 MiB | 1,971 ms / 576.4 MiB |
| pnpm 13 (global) | 1,683 ms / 882.1 MiB | 1,606 ms / 899.3 MiB | 2,040 ms / 929.3 MiB | 2,102 ms / 1,042.3 MiB |
| npm | 26,640 ms / 576.4 MiB | 24,880 ms / 629.2 MiB | 25,108 ms / 627.5 MiB | 24,740 ms / 640.5 MiB |
| Nub | 4,102 ms / 2,177.3 MiB | 3,706 ms / 2,147.4 MiB | 3,105 ms / 1,697 MiB | 2,828 ms / 1,603.4 MiB |
| Deno | 1,929 ms / 537.9 MiB | 1,851 ms / 521.1 MiB | 2,267 ms / 635.6 MiB | 3,288 ms / 631.2 MiB |
| vlt | 7,017 ms / 945.6 MiB | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | 3,522 ms / 780.6 MiB | 3,337 ms / 761.4 MiB | 3,539 ms / 866 MiB | 4,440 ms / 977.2 MiB |
| Yarn 6 | 2,655 ms / 1,029 MiB | 2,562 ms / 1,013.4 MiB | 2,581 ms / 1,024.3 MiB | 2,552 ms / 1,029.3 MiB |
| Aube | 1,894 ms / 1,467.1 MiB | 1,900 ms / 1,462.5 MiB | 1,868 ms / 1,475.5 MiB | 1,813 ms / 1,459.3 MiB |

### Product defaults (no --min-release-age)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 1,142 | 128 | 367 | 274 | 632 | 47 | 8 | 8 |
| LPM (stable) | 1,143 | 139 | 402 | 309 | 646 | 68 | 8 | 8 |
| Bun | 1,004 | 129 | 423 | 403 | 475 | 85 | 18 | 19 |
| pnpm 12 | 1,565 | 457 | 462 | 651 | 1,110 | 281 | 17 | 18 |
| pnpm 13 (global) | 1,683 | 345 | 353 | 518 | 1,174 | 105 | 1,568 | 107 |
| npm | 26,640 | 13,135 | 18,264 | 18,202 | 10,625 | 5,931 | 4,226 | 1,241 |
| Nub | 4,102 | 1,609 | Unsupported | Unsupported | 1,198 | 260 | 25 | 24 |
| Deno | 1,929 | 445 | Unsupported | Unsupported | 1,572 | 228 | 138 | 34 |
| vlt | 7,017 | 1,253 | Unsupported | Unsupported | 1,975 | 849 | 271 | 268 |
| UPM | 3,522 | 590 | Unsupported | Unsupported | 2,055 | 359 | 44 | 43 |
| Yarn 6 | 2,655 | 1,014 | Unsupported | Unsupported | 888 | 365 | 738 | 18 |
| Aube | 1,894 | 628 | Unsupported | Unsupported | 689 | 215 | 10 | 11 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 176.2 | 64.6 | 106 | 104.3 | 94.4 | 34.9 | 15.4 | 15.4 |
| LPM (stable) | 181 | 65.2 | 107.4 | 105.5 | 103.9 | 35.1 | 15.6 | 15.6 |
| Bun | 242.9 | 111.2 | 137.4 | 136 | 63.2 | 22.1 | 20.7 | 20.7 |
| pnpm 12 | 502.9 | 491.4 | 521.6 | 422.4 | 388.1 | 150.1 | 36 | 36 |
| pnpm 13 (global) | 882.1 | 682.7 | 667.7 | 594 | 672.2 | 182.3 | 401.9 | 205.2 |
| npm | 576.4 | 733.3 | 763.5 | 761.6 | 460.2 | 613.4 | 264.9 | 221.4 |
| Nub | 2,177.3 | 996 | Unsupported | Unsupported | 1,633.1 | 135.3 | 39.4 | 41.4 |
| Deno | 537.9 | 330.5 | Unsupported | Unsupported | 194.8 | 35.4 | 37.9 | 31.9 |
| vlt | 945.6 | 210.3 | Unsupported | Unsupported | 441.3 | 150.8 | 96.7 | 96.5 |
| UPM | 780.6 | 196.7 | Unsupported | Unsupported | 426.5 | 110.2 | 52.2 | 52.2 |
| Yarn 6 | 1,029 | 378.3 | Unsupported | Unsupported | 319.6 | 126.1 | 358.7 | 25.5 |
| Aube | 1,467.1 | 903.1 | Unsupported | Unsupported | 356.8 | 107.9 | 26.3 | 24.3 |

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

_Artifacts: [summary.md](suites/2026-12-27-weekly/runs/peer-heavy-storybook-default/summary.md) · [summary.json](suites/2026-12-27-weekly/runs/peer-heavy-storybook-default/summary.json) · [plan.json](suites/2026-12-27-weekly/runs/peer-heavy-storybook-default/plan.json)_

### min-release-age 1d (strict)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 1,346 | 155 | 368 | 442 | 594 | 46 | 8 | 8 |
| LPM (stable) | 1,317 | 175 | 386 | 478 | 609 | 66 | 7 | 7 |
| Bun | 1,332 | 128 | 387 | 426 | 443 | 80 | 18 | 18 |
| pnpm 12 | 1,461 | 468 | 493 | 633 | 1,124 | 303 | 17 | 17 |
| pnpm 13 (global) | 1,606 | 362 | 354 | 503 | 1,106 | 108 | 1,504 | 110 |
| npm | 24,880 | 12,769 | 17,206 | 17,443 | 10,845 | 5,834 | 4,901 | 1,473 |
| Nub | 3,706 | 1,690 | Unsupported | Unsupported | 1,174 | 265 | 24 | 23 |
| Deno | 1,851 | 445 | Unsupported | Unsupported | 1,539 | 242 | 127 | 33 |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | 3,337 | 588 | Unsupported | Unsupported | 1,870 | 359 | 42 | 42 |
| Yarn 6 | 2,562 | 1,007 | Unsupported | Unsupported | 873 | 352 | 699 | 18 |
| Aube | 1,900 | 569 | Unsupported | Unsupported | 667 | 213 | 10 | 10 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 209.6 | 90.2 | 145 | 147.4 | 96.9 | 35 | 16.2 | 16.2 |
| LPM (stable) | 192.3 | 90.9 | 146.2 | 147.2 | 116.1 | 35.8 | 16.4 | 16.4 |
| Bun | 345.5 | 112.3 | 132.9 | 135.4 | 63.8 | 22.2 | 20.8 | 20.7 |
| pnpm 12 | 477.2 | 460.4 | 461.8 | 406.2 | 402.6 | 150.3 | 36.1 | 36.1 |
| pnpm 13 (global) | 899.3 | 686.1 | 669.6 | 603.8 | 700.4 | 188.1 | 409.8 | 205.2 |
| npm | 629.2 | 1,031.5 | 1,042 | 1,035.5 | 604.5 | 889.4 | 437.1 | 480.3 |
| Nub | 2,147.4 | 1,004 | Unsupported | Unsupported | 1,661.2 | 137.3 | 39.5 | 41.5 |
| Deno | 521.1 | 331.2 | Unsupported | Unsupported | 287.5 | 35.5 | 37.8 | 31.9 |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | 761.4 | 198.2 | Unsupported | Unsupported | 400.2 | 110.2 | 52.2 | 52.2 |
| Yarn 6 | 1,013.4 | 382 | Unsupported | Unsupported | 315.6 | 124.5 | 322 | 25.5 |
| Aube | 1,462.5 | 898.9 | Unsupported | Unsupported | 356.6 | 109.8 | 26.3 | 26.1 |

_Artifacts: [summary.md](suites/2026-12-27-weekly/runs/peer-heavy-storybook-mra-1d/summary.md) · [summary.json](suites/2026-12-27-weekly/runs/peer-heavy-storybook-mra-1d/summary.json) · [plan.json](suites/2026-12-27-weekly/runs/peer-heavy-storybook-mra-1d/plan.json)_

### min-release-age 3d (strict)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 1,456 | 147 | 371 | 468 | 566 | 46 | 7 | 7 |
| LPM (stable) | 1,353 | 165 | 360 | 492 | 588 | 64 | 7 | 7 |
| Bun | 1,401 | 119 | 417 | 392 | 432 | 80 | 18 | 17 |
| pnpm 12 | 1,829 | 482 | 484 | 646 | 1,215 | 302 | 16 | 16 |
| pnpm 13 (global) | 2,040 | 367 | 373 | 496 | 1,283 | 105 | 1,489 | 102 |
| npm | 25,108 | 12,390 | 16,970 | 17,105 | 10,467 | 5,761 | 4,839 | 1,464 |
| Nub | 3,105 | 2,558 | Unsupported | Unsupported | 1,098 | 250 | 22 | 22 |
| Deno | 2,267 | 450 | Unsupported | Unsupported | 1,448 | 232 | 108 | 33 |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | 3,539 | 564 | Unsupported | Unsupported | 1,770 | 356 | 41 | 41 |
| Yarn 6 | 2,581 | 975 | Unsupported | Unsupported | 804 | 350 | 615 | 17 |
| Aube | 1,868 | 554 | Unsupported | Unsupported | 659 | 209 | 10 | 10 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 204.2 | 92 | 147.2 | 149.5 | 111.5 | 35.3 | 16.2 | 16.2 |
| LPM (stable) | 187.2 | 90.6 | 148.2 | 150.8 | 101.4 | 35.9 | 16.4 | 16.4 |
| Bun | 396.6 | 111.5 | 135.5 | 134.6 | 66.9 | 22.1 | 20.8 | 20.7 |
| pnpm 12 | 549.4 | 496.9 | 503.3 | 426.3 | 397.8 | 148.3 | 36.1 | 36.2 |
| pnpm 13 (global) | 929.3 | 744.6 | 741.5 | 659.1 | 760.1 | 180.1 | 389.7 | 209.1 |
| npm | 627.5 | 1,030 | 1,036.9 | 1,038.8 | 606.3 | 886.9 | 412.1 | 482.1 |
| Nub | 1,697 | 1,182.5 | Unsupported | Unsupported | 1,635.1 | 131.3 | 39.5 | 41.5 |
| Deno | 635.6 | 342.8 | Unsupported | Unsupported | 287.8 | 35.3 | 37.8 | 31.9 |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | 866 | 201.7 | Unsupported | Unsupported | 421.5 | 110 | 52.1 | 52.2 |
| Yarn 6 | 1,024.3 | 382.9 | Unsupported | Unsupported | 330.3 | 126.3 | 345.8 | 25.4 |
| Aube | 1,475.5 | 904.9 | Unsupported | Unsupported | 350.8 | 107.8 | 26.3 | 26.3 |

_Artifacts: [summary.md](suites/2026-12-27-weekly/runs/peer-heavy-storybook-mra-3d/summary.md) · [summary.json](suites/2026-12-27-weekly/runs/peer-heavy-storybook-mra-3d/summary.json) · [plan.json](suites/2026-12-27-weekly/runs/peer-heavy-storybook-mra-3d/plan.json)_

### min-release-age 7d (strict)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 1,473 | 149 | 372 | 431 | 567 | 46 | 7 | 7 |
| LPM (stable) | 1,329 | 166 | 386 | 452 | 592 | 65 | 7 | 7 |
| Bun | 1,498 | 125 | 398 | 407 | 435 | 81 | 17 | 18 |
| pnpm 12 | 1,971 | 490 | 482 | 601 | 1,831 | 292 | 16 | 16 |
| pnpm 13 (global) | 2,102 | 391 | 391 | 531 | 2,022 | 100 | 1,905 | 104 |
| npm | 24,740 | 12,466 | 16,950 | 16,961 | 10,495 | 5,793 | 4,904 | 1,470 |
| Nub | 2,828 | 2,325 | Unsupported | Unsupported | 1,202 | 249 | 23 | 23 |
| Deno | 3,288 | 434 | Unsupported | Unsupported | 1,470 | 217 | 152 | 32 |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | 4,440 | 601 | Unsupported | Unsupported | 1,779 | 349 | 41 | 42 |
| Yarn 6 | 2,552 | 988 | Unsupported | Unsupported | 985 | 346 | 703 | 17 |
| Aube | 1,813 | 568 | Unsupported | Unsupported | 647 | 202 | 10 | 10 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 197.6 | 93.8 | 152.5 | 154.3 | 92 | 35 | 16.2 | 16.2 |
| LPM (stable) | 183.5 | 94 | 153 | 154.4 | 110.6 | 35.9 | 16.4 | 16.3 |
| Bun | 358.8 | 111.3 | 132.4 | 131.1 | 65.1 | 22.2 | 20.7 | 20.7 |
| pnpm 12 | 576.4 | 522.5 | 487.6 | 442.2 | 460.1 | 148.3 | 36.1 | 36.1 |
| pnpm 13 (global) | 1,042.3 | 784 | 773.3 | 692.6 | 768.8 | 182 | 476.5 | 203.2 |
| npm | 640.5 | 1,033.9 | 1,034.8 | 1,031.7 | 604.5 | 887.7 | 437.4 | 483.6 |
| Nub | 1,603.4 | 1,228.6 | Unsupported | Unsupported | 1,653 | 127.3 | 39.5 | 41.4 |
| Deno | 631.2 | 354.4 | Unsupported | Unsupported | 283.9 | 35.4 | 37.9 | 31.8 |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | 977.2 | 214.9 | Unsupported | Unsupported | 404.3 | 111.2 | 52.2 | 52.1 |
| Yarn 6 | 1,029.3 | 385.8 | Unsupported | Unsupported | 318.9 | 129.3 | 326.3 | 25.4 |
| Aube | 1,459.3 | 902.9 | Unsupported | Unsupported | 358.7 | 104 | 26.1 | 24.3 |

_Artifacts: [summary.md](suites/2026-12-27-weekly/runs/peer-heavy-storybook-mra-7d/summary.md) · [summary.json](suites/2026-12-27-weekly/runs/peer-heavy-storybook-mra-7d/summary.json) · [plan.json](suites/2026-12-27-weekly/runs/peer-heavy-storybook-mra-7d/plan.json)_

---

## Monorepo create-t3-turbo (14 workspace packages + catalogs)

### First-install cooldown comparison (default vs 1d / 3d / 7d strict)

| Manager | Default (ms / MiB) | 1d strict (ms / MiB) | 3d strict (ms / MiB) | 7d strict (ms / MiB) |
| --- | ---: | ---: | ---: | ---: |
| LPM (nightly) | 3,139 ms / 264.3 MiB | 2,544 ms / 281.1 MiB | 3,261 ms / 281.2 MiB | 3,441 ms / 284.4 MiB |
| LPM (stable) | 3,370 ms / 280.7 MiB | 2,841 ms / 297.1 MiB | 3,388 ms / 304.1 MiB | 3,553 ms / 297.6 MiB |
| Bun | 3,054 ms / 473.4 MiB | 4,593 ms / 543.9 MiB | 4,949 ms / 566.8 MiB | 4,676 ms / 533.7 MiB |
| pnpm 12 | 8,499 ms / 830.4 MiB | 7,019 ms / 781.5 MiB | 7,818 ms / 830.5 MiB | 8,551 ms / 871.2 MiB |
| pnpm 13 (global) | 8,849 ms / 1,355.3 MiB | 7,710 ms / 1,522.8 MiB | 8,654 ms / 1,483.9 MiB | 9,355 ms / 1,412.5 MiB |
| npm | Blocked | Blocked | Blocked | Blocked |
| Nub | 9,454 ms / 3,878.6 MiB | 8,000 ms / 3,904.4 MiB | 8,252 ms / 3,569.7 MiB | 8,954 ms / 3,562 MiB |
| Deno | Blocked | Blocked | Blocked | Blocked |
| vlt | Blocked | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Blocked | Blocked |
| Aube | 8,954 ms / 2,579.3 MiB | 7,375 ms / 2,578.4 MiB | 7,463 ms / 2,591.5 MiB | 7,547 ms / 2,600.9 MiB |

### Product defaults (no --min-release-age)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 3,139 | 338 | 885 | 837 | 2,450 | 139 | 12 | 8 |
| LPM (stable) | 3,370 | 347 | 764 | 807 | 2,577 | 194 | 12 | 7 |
| Bun | 3,054 | 791 | 1,858 | 1,722 | 1,978 | 700 | 29 | 30 |
| pnpm 12 | 8,499 | 1,533 | 1,575 | 3,146 | 4,114 | 1,130 | 18 | 18 |
| pnpm 13 (global) | 8,849 | 862 | 902 | 2,522 | 4,495 | 251 | 3,332 | 247 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 9,454 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 8,954 | 1,632 | Unsupported | Unsupported | 2,653 | 717 | 10 | 11 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 264.3 | 117.7 | 150.4 | 150 | 125 | 64.2 | 18.7 | 17.9 |
| LPM (stable) | 280.7 | 114.1 | 152.1 | 152.1 | 161.9 | 75.4 | 19.7 | 18.8 |
| Bun | 473.4 | 187.6 | 203.7 | 205.6 | 224.5 | 26.4 | 24.9 | 25.1 |
| pnpm 12 | 830.4 | 846.4 | 820.6 | 663.9 | 663.7 | 222.5 | 40.9 | 40.9 |
| pnpm 13 (global) | 1,355.3 | 1,267.2 | 1,283.3 | 1,077.9 | 1,148.8 | 304.2 | 588.3 | 313.2 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 3,878.6 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 2,579.3 | 1,675.7 | Unsupported | Unsupported | 456.4 | 183.9 | 25.4 | 25.4 |

**Median `node_modules` entries (lstat, symlinks not followed)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 344 | 344 | 344 | 344 | 344 | 344 | 344 | 344 |
| LPM (stable) | 344 | 344 | 344 | 344 | 344 | 344 | 344 | 344 |
| Bun | 87,305 | 87,305 | 87,318 | 87,310 | 87,320 | 87,288 | 87,308 | 87,312 |
| pnpm 12 | 99,574 | 99,574 | 99,574 | 99,574 | 99,574 | 99,574 | 99,574 | 99,574 |
| pnpm 13 (global) | 1,549 | 1,549 | 1,549 | 1,549 | 1,549 | 1,549 | 1,549 | 1,549 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 86,432 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 86,690 | 86,690 | Unsupported | Unsupported | 86,381 | 86,381 | 86,690 | 86,690 |

_Artifacts: [summary.md](suites/2026-12-27-weekly/runs/create-t3-turbo-default/summary.md) · [summary.json](suites/2026-12-27-weekly/runs/create-t3-turbo-default/summary.json) · [plan.json](suites/2026-12-27-weekly/runs/create-t3-turbo-default/plan.json)_

### min-release-age 1d (strict)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 2,544 | 316 | 970 | 1,052 | 1,658 | 104 | 10 | 7 |
| LPM (stable) | 2,841 | 313 | 882 | 942 | 1,739 | 140 | 10 | 6 |
| Bun | 4,593 | 650 | 1,230 | 1,265 | 1,472 | 596 | 25 | 24 |
| pnpm 12 | 7,019 | 1,187 | 1,189 | 2,167 | 3,234 | 941 | 15 | 14 |
| pnpm 13 (global) | 7,710 | 615 | 625 | 1,634 | 3,455 | 190 | 2,375 | 183 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 8,000 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 7,375 | 1,270 | Unsupported | Unsupported | 1,981 | 598 | 9 | 9 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 281.1 | 148.3 | 227.9 | 210.7 | 131.6 | 63.9 | 19.3 | 18.5 |
| LPM (stable) | 297.1 | 151 | 242.1 | 212.4 | 168.9 | 74.7 | 20.1 | 19.3 |
| Bun | 543.9 | 188.1 | 206.7 | 207 | 249.6 | 26.7 | 25.1 | 25.1 |
| pnpm 12 | 781.5 | 992.1 | 984.3 | 785.6 | 686.6 | 222.5 | 40.9 | 40.9 |
| pnpm 13 (global) | 1,522.8 | 1,349.9 | 1,357.4 | 1,147.5 | 1,179.2 | 298.4 | 589 | 321.1 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 3,904.4 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 2,578.4 | 1,675.8 | Unsupported | Unsupported | 461.4 | 185.8 | 25.4 | 25.5 |

_Artifacts: [summary.md](suites/2026-12-27-weekly/runs/create-t3-turbo-mra-1d/summary.md) · [summary.json](suites/2026-12-27-weekly/runs/create-t3-turbo-mra-1d/summary.json) · [plan.json](suites/2026-12-27-weekly/runs/create-t3-turbo-mra-1d/plan.json)_

### min-release-age 3d (strict)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 3,261 | 393 | 1,015 | 1,180 | 2,104 | 135 | 13 | 8 |
| LPM (stable) | 3,388 | 405 | 969 | 1,023 | 2,237 | 192 | 13 | 8 |
| Bun | 4,949 | 780 | 1,276 | 1,341 | 1,855 | 686 | 30 | 30 |
| pnpm 12 | 7,818 | 1,526 | 1,551 | 2,442 | 4,253 | 1,134 | 17 | 18 |
| pnpm 13 (global) | 8,654 | 850 | 850 | 1,750 | 4,564 | 246 | 2,992 | 230 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 8,252 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 7,463 | 1,541 | Unsupported | Unsupported | 2,392 | 731 | 12 | 11 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 281.2 | 151.6 | 227.7 | 211.7 | 134.6 | 64.9 | 19.3 | 18.5 |
| LPM (stable) | 304.1 | 150.8 | 240.7 | 213.5 | 168.3 | 74.7 | 20.1 | 19.4 |
| Bun | 566.8 | 187.1 | 204.9 | 206.3 | 270.8 | 26.6 | 25.1 | 25.1 |
| pnpm 12 | 830.5 | 856.7 | 874.4 | 782.3 | 700.1 | 222.4 | 40.8 | 41.2 |
| pnpm 13 (global) | 1,483.9 | 1,207.7 | 1,229.6 | 1,102.7 | 1,201.6 | 316.3 | 587.4 | 312.9 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 3,569.7 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 2,591.5 | 1,683.6 | Unsupported | Unsupported | 466.4 | 173.7 | 25.5 | 25.4 |

_Artifacts: [summary.md](suites/2026-12-27-weekly/runs/create-t3-turbo-mra-3d/summary.md) · [summary.json](suites/2026-12-27-weekly/runs/create-t3-turbo-mra-3d/summary.json) · [plan.json](suites/2026-12-27-weekly/runs/create-t3-turbo-mra-3d/plan.json)_

### min-release-age 7d (strict)

**Median wall time (ms)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 3,441 | 395 | 1,085 | 1,132 | 2,114 | 141 | 14 | 10 |
| LPM (stable) | 3,553 | 417 | 1,042 | 1,097 | 2,313 | 205 | 14 | 9 |
| Bun | 4,676 | 815 | 1,349 | 1,432 | 1,874 | 704 | 33 | 33 |
| pnpm 12 | 8,551 | 1,640 | 1,664 | 2,424 | 4,926 | 1,189 | 19 | 19 |
| pnpm 13 (global) | 9,355 | 966 | 952 | 1,857 | 5,183 | 246 | 3,216 | 245 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 8,954 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 7,547 | 1,564 | Unsupported | Unsupported | 2,417 | 720 | 12 | 11 |

**Median peak RSS (MiB)**

| Manager | First install | Fresh / warm | Stale cache (2h) | Expired meta | CI cold | CI warm | Installed / cache gone | Up to date |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LPM (nightly) | 284.4 | 152.7 | 250.2 | 215.7 | 134.9 | 63.1 | 19.3 | 18.5 |
| LPM (stable) | 297.6 | 152.3 | 240.1 | 216.2 | 164.5 | 72.9 | 20.3 | 19.3 |
| Bun | 533.7 | 187 | 207.2 | 205.8 | 284.4 | 26.4 | 25.1 | 24.9 |
| pnpm 12 | 871.2 | 866.1 | 903.8 | 792.9 | 690.9 | 220.6 | 40.9 | 40.8 |
| pnpm 13 (global) | 1,412.5 | 1,389.8 | 1,302.4 | 1,233.5 | 1,251.2 | 302.3 | 608.7 | 313 |
| npm | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked | Blocked |
| Nub | 3,562 | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Deno | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| vlt | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) | N/A (no flag) |
| UPM | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Yarn 6 | Blocked | Blocked | Unsupported | Unsupported | Blocked | Blocked | Blocked | Blocked |
| Aube | 2,600.9 | 1,693.8 | Unsupported | Unsupported | 472.4 | 181.7 | 25.3 | 25.4 |

_Artifacts: [summary.md](suites/2026-12-27-weekly/runs/create-t3-turbo-mra-7d/summary.md) · [summary.json](suites/2026-12-27-weekly/runs/create-t3-turbo-mra-7d/summary.json) · [plan.json](suites/2026-12-27-weekly/runs/create-t3-turbo-mra-7d/plan.json)_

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
| Aube | `v2.13.0` | 2.13.0 linux-arm64 (2026-12-20) | `7b32fe235e7ba220…` |

- **t3-install**: `package.json` SHA-256 `fa994042232e39e73fd1c4436c5e90974b47c4656e9c4a742c3988c6097b9871`, tree SHA-256 `f6b4bd260297c11344d1938eb94dab64d8e00528a509fdb274a3313666943a99`
- **peer-heavy-storybook**: `package.json` SHA-256 `5e8b03af750f844f72ee443169b7a427e7cb87df15904bfe478ac661877e1fa8`, tree SHA-256 `5a84cd680607aa7608e04144d1fb295f702c96e8e13cdd97d690a6f24decd365`
- **create-t3-turbo**: `package.json` SHA-256 `570e771d0a5d2a226c849049de578343f17b6091237dd817fe86a99cd412ad8d`, tree SHA-256 `0badfa22a9308afec78d347e23c3b557f1e19a0df2077c5f3c18ee3f18d5e2c7`, 13 workspace members

### Credential scan

Scanned 62 files: **0 token matches** (must be 0).

