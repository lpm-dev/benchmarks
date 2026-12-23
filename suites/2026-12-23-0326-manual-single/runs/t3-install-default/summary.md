# Install benchmark

- Attempts per manager/state: 2
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Product security and release-age defaults. Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Manager order: random per comparison group and reversed in the next sample, seed `54d6468b43ea92d9de2712391573b82c` (shuffle-reverse-pairs-v1)
- Fixture SHA-256: `fa994042232e39e73fd1c4436c5e90974b47c4656e9c4a742c3988c6097b9871` (tree `f6b4bd260297c11344d1938eb94dab64d8e00528a509fdb274a3313666943a99`)
- lpm: lpm 0.91.0-nightly.20261222.318.d0036cb (`9561a70a8f96173781f74541e30d963165ae0d5e3605f22a0136642ea9abd739`)
- lpm-stable: lpm 0.90.0 (`bde7f187994d84b5457a769b55a1e03e561566f50febae6fe3fd5f9a58d0de6d`)
- bun: 1.5.0 (`7f88e16aa5cf5a683d25b6896d10f1c9bd3d3c060055f668c309904da4d04a29`)
- pnpm: 12.30.1 (`4b4d3a99be88789f7531abcac91e7585730e72e5cfdbcefba275069c4c20abbd`)
- pnpm13: 13.0.0-alpha.0 (`50f5500681ec5f09a914c854860986b968dcaa3f894a0b99b470b8a3d38becc2`)
- npm: 12.2.3 (`8e5f6f3429f8cdbe693cdc29904e9d5a7b127a494bd15c804bd54c7403bfcbe7`)
- nub: v0.11.7 (`a5e010d27902a4eeaa8cf33a0001937e9302dbb42a22c01f10ae13ab501a00c0`)
- deno: deno 2.9.10 (stable, release, aarch64-unknown-linux-gnu)
v8 15.8.62.23-rusty
typescript 6.0.3 (`a72e11920836981a83b020911a006e95c6c61c68bbb5314f48a48c3312b9fba5`)
- vlt: 1.10.1 (`d7af940e3d1cb87fb6843b21220e6d5e8243a752c6c1f07176c88c3912f11b35`)
- upm: 1.5.1 (`99f34e8e9ef7cde27d7c82fd7f741f91856f92e0a6b576cfd764ede56d9c6dea`)
- yarn: 6.0.0-rc.25 (`2721bdc55d46879c2d691655f703a6de41067430351c592c3ae59c8ec0e6c6d8`)
- aube: 2.13.0 linux-arm64 (2026-12-20) (`7b32fe235e7ba2201765c779d4d9c7a5cb7442378250dd29f44279d56d54680c`)
- Host: unknown, 15941.4 MiB RAM, linux-arm64, filesystem ext4
- Timing: scored wall/RSS samples omit timing instrumentation; separate LPM-only diagnostics use --timing with trace detail
- Scripts: install scripts disabled for every manager (LPM --policy=deny + staged project install lifecycle scripts stripped)

| Scenario | Manager | Successes / attempts | Wall median / p95 | LPM/manager wall | RSS median / p95 | LPM/manager RSS | node_modules entries (median) | LPM resolve / fetch / link median |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 2/2 | 1519 / 1910 ms | 1.00× | 94.4 MiB / 96.9 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 2/2 | 1419 / 1551 ms | 1.07× | 114.2 MiB / 120.4 MiB | 0.83× | 40 | n/a / n/a / n/a |
|  | bun | 2/2 | 1021 / 1071 ms | 1.49× | 180.9 MiB / 187.8 MiB | 0.52× | 20159 | n/a |
|  | pnpm | 2/2 | 1997 / 2150 ms | 0.76× | 724.7 MiB / 731.0 MiB | 0.13× | 20710 | n/a |
|  | pnpm13 | 2/2 | 1980.5 / 2052 ms | 0.77× | 766.8 MiB / 779.4 MiB | 0.12× | 132 | n/a |
|  | npm | 2/2 | 19873 / 21034 ms | 0.08× | 489.6 MiB / 499.1 MiB | 0.19× | 20192 | n/a |
|  | nub | 2/2 | 5760 / 6248 ms | 0.26× | 823.6 MiB / 842.6 MiB | 0.11× | 20651 | n/a |
|  | deno | 2/2 | 3436.5 / 3659 ms | 0.44× | 750.6 MiB / 755.5 MiB | 0.13× | 20799 | n/a |
|  | vlt | 2/2 | 6654.5 / 6930 ms | 0.23× | 954.5 MiB / 991.0 MiB | 0.10× | 20674 | n/a |
|  | upm | 2/2 | 5267.5 / 5438 ms | 0.29× | 801.7 MiB / 806.3 MiB | 0.12× | 21863 | n/a |
|  | yarn | 2/2 | 4030 / 4514 ms | 0.38× | 1029.3 MiB / 1047.8 MiB | 0.09× | 20303 | n/a |
|  | aube | 2/2 | 4669.5 / 5361 ms | 0.33× | 900.0 MiB / 917.5 MiB | 0.10× | 20808 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 2/2 | 79 / 80 ms | 1.00× | 42.3 MiB / 42.8 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 2/2 | 79.5 / 86 ms | 0.99× | 53.3 MiB / 53.4 MiB | 0.79× | 40 | n/a / n/a / n/a |
|  | bun | 2/2 | 120 / 123 ms | 0.66× | 61.2 MiB / 61.3 MiB | 0.69× | 20159 | n/a |
|  | pnpm | 2/2 | 265 / 269 ms | 0.30× | 441.5 MiB / 452.3 MiB | 0.10× | 20710 | n/a |
|  | pnpm13 | 2/2 | 199.5 / 207 ms | 0.40× | 487.4 MiB / 532.3 MiB | 0.09× | 132 | n/a |
|  | npm | 2/2 | 9676.5 / 9860 ms | 0.01× | 842.4 MiB / 844.2 MiB | 0.05× | 20192 | n/a |
|  | nub | 2/2 | 1754.5 / 1776 ms | 0.05× | 601.0 MiB / 601.1 MiB | 0.07× | 20651 | n/a |
|  | deno | 2/2 | 299.5 / 302 ms | 0.26× | 225.5 MiB / 225.8 MiB | 0.19× | 20799 | n/a |
|  | vlt | 2/2 | 659.5 / 669 ms | 0.12× | 147.1 MiB / 147.3 MiB | 0.29× | 20674 | n/a |
|  | upm | 2/2 | 317 / 328 ms | 0.25× | 136.3 MiB / 136.5 MiB | 0.31× | 21863 | n/a |
|  | yarn | 2/2 | 936.5 / 939 ms | 0.08× | 471.4 MiB / 477.1 MiB | 0.09× | 20303 | n/a |
|  | aube | 2/2 | 324 / 340 ms | 0.24× | 553.0 MiB / 562.9 MiB | 0.08× | 20808 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 2/2 | 259 / 284 ms | 1.00× | 50.9 MiB / 51.3 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 2/2 | 653 / 677 ms | 0.40× | 62.8 MiB / 64.9 MiB | 0.81× | 40 | n/a / n/a / n/a |
|  | bun | 2/2 | 416 / 523 ms | 0.62× | 74.1 MiB / 74.3 MiB | 0.69× | 20159 | n/a |
|  | pnpm | 2/2 | 257.5 / 260 ms | 1.01× | 444.1 MiB / 458.6 MiB | 0.11× | 20710 | n/a |
|  | pnpm13 | 2/2 | 195.5 / 196 ms | 1.32× | 440.4 MiB / 446.4 MiB | 0.12× | 132 | n/a |
|  | npm | 2/2 | 12310.5 / 12362 ms | 0.02× | 845.5 MiB / 846.8 MiB | 0.06× | 20192 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 2/2 | 297 / 334 ms | 1.00× | 50.5 MiB / 50.7 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 2/2 | 584 / 609 ms | 0.51× | 61.3 MiB / 61.9 MiB | 0.82× | 40 | n/a / n/a / n/a |
|  | bun | 2/2 | 327.5 / 376 ms | 0.91× | 74.4 MiB / 74.4 MiB | 0.68× | 20159 | n/a |
|  | pnpm | 2/2 | 377.5 / 393 ms | 0.79× | 459.4 MiB / 485.3 MiB | 0.11× | 20710 | n/a |
|  | pnpm13 | 2/2 | 383.5 / 403 ms | 0.77× | 461.6 MiB / 476.4 MiB | 0.11× | 132 | n/a |
|  | npm | 2/2 | 12320 / 12338 ms | 0.02× | 841.2 MiB / 841.8 MiB | 0.06× | 20192 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 2/2 | 1011.5 / 1035 ms | 1.00× | 76.5 MiB / 80.5 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 2/2 | 1027.5 / 1052 ms | 0.98× | 91.6 MiB / 96.2 MiB | 0.84× | 40 | n/a / n/a / n/a |
|  | bun | 2/2 | 772.5 / 793 ms | 1.31× | 88.2 MiB / 93.5 MiB | 0.87× | 20159 | n/a |
|  | pnpm | 2/2 | 1654 / 1699 ms | 0.61× | 661.8 MiB / 662.9 MiB | 0.12× | 20710 | n/a |
|  | pnpm13 | 2/2 | 1454 / 1485 ms | 0.70× | 711.3 MiB / 716.3 MiB | 0.11× | 132 | n/a |
|  | npm | 2/2 | 8886 / 9053 ms | 0.11× | 442.8 MiB / 447.3 MiB | 0.17× | 20156 | n/a |
|  | nub | 2/2 | 1830.5 / 2388 ms | 0.55× | 844.7 MiB / 878.0 MiB | 0.09× | 20651 | n/a |
|  | deno | 2/2 | 1984 / 2000 ms | 0.51× | 506.2 MiB / 510.8 MiB | 0.15× | 20799 | n/a |
|  | vlt | 2/2 | 2306.5 / 2335 ms | 0.44× | 655.0 MiB / 707.3 MiB | 0.12× | 20674 | n/a |
|  | upm | 2/2 | 4319 / 4434 ms | 0.23× | 562.9 MiB / 577.0 MiB | 0.14× | 21863 | n/a |
|  | yarn | 2/2 | 1762 / 1776 ms | 0.57× | 667.8 MiB / 687.7 MiB | 0.11× | 20303 | n/a |
|  | aube | 2/2 | 934.5 / 945 ms | 1.08× | 360.7 MiB / 360.7 MiB | 0.21× | 20618 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 2/2 | 58 / 59 ms | 1.00× | 31.7 MiB / 31.7 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 2/2 | 59.5 / 60 ms | 0.97× | 40.6 MiB / 40.8 MiB | 0.78× | 40 | n/a / n/a / n/a |
|  | bun | 2/2 | 99.5 / 101 ms | 0.58× | 20.7 MiB / 20.7 MiB | 1.53× | 20159 | n/a |
|  | pnpm | 2/2 | 179 / 186 ms | 0.32× | 163.9 MiB / 164.8 MiB | 0.19× | 20710 | n/a |
|  | pnpm13 | 2/2 | 71.5 / 73 ms | 0.81× | 157.9 MiB / 163.9 MiB | 0.20× | 132 | n/a |
|  | npm | 2/2 | 7118 / 7179 ms | 0.01× | 747.7 MiB / 749.7 MiB | 0.04× | 20156 | n/a |
|  | nub | 2/2 | 180.5 / 184 ms | 0.32× | 140.7 MiB / 147.7 MiB | 0.23× | 20651 | n/a |
|  | deno | 2/2 | 170.5 / 176 ms | 0.34× | 31.4 MiB / 31.6 MiB | 1.01× | 20799 | n/a |
|  | vlt | 2/2 | 548 / 559 ms | 0.11× | 118.0 MiB / 118.4 MiB | 0.27× | 20674 | n/a |
|  | upm | 2/2 | 211 / 216 ms | 0.27× | 110.2 MiB / 110.7 MiB | 0.29× | 21863 | n/a |
|  | yarn | 2/2 | 391 / 399 ms | 0.15× | 247.6 MiB / 248.2 MiB | 0.13× | 20303 | n/a |
|  | aube | 2/2 | 125 / 127 ms | 0.46× | 102.1 MiB / 104.2 MiB | 0.31× | 20618 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 2/2 | 6 / 6 ms | 1.00× | 14.4 MiB / 14.4 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 2/2 | 6 / 6 ms | 1.00× | 16.0 MiB / 16.0 MiB | 0.90× | 40 | n/a / n/a / n/a |
|  | bun | 2/2 | 9 / 9 ms | 0.67× | 19.5 MiB / 19.6 MiB | 0.74× | 20159 | n/a |
|  | pnpm | 2/2 | 14 / 14 ms | 0.43× | 37.6 MiB / 37.7 MiB | 0.38× | 20710 | n/a |
|  | pnpm13 | 2/2 | 920.5 / 925 ms | 0.01× | 345.5 MiB / 370.6 MiB | 0.04× | 132 | n/a |
|  | npm | 2/2 | 1136.5 / 1182 ms | 0.01× | 187.0 MiB / 191.1 MiB | 0.08× | 20157 | n/a |
|  | nub | 2/2 | 19 / 19 ms | 0.32× | 34.9 MiB / 34.9 MiB | 0.41× | 20651 | n/a |
|  | deno | 2/2 | 15.5 / 16 ms | 0.39× | 26.4 MiB / 26.4 MiB | 0.54× | 20799 | n/a |
|  | vlt | 2/2 | 259 / 260 ms | 0.02× | 96.7 MiB / 96.8 MiB | 0.15× | 20674 | n/a |
|  | upm | 2/2 | 38.5 / 39 ms | 0.16× | 51.4 MiB / 51.5 MiB | 0.28× | 21863 | n/a |
|  | yarn | 2/2 | 1640 / 1718 ms | 0.00× | 663.2 MiB / 680.6 MiB | 0.02× | 20303 | n/a |
|  | aube | 2/2 | 7.5 / 8 ms | 0.80× | 23.0 MiB / 24.4 MiB | 0.62× | 20808 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 2/2 | 6 / 6 ms | 1.00× | 14.4 MiB / 14.4 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 2/2 | 6 / 6 ms | 1.00× | 16.0 MiB / 16.0 MiB | 0.90× | 40 | n/a / n/a / n/a |
|  | bun | 2/2 | 9 / 9 ms | 0.67× | 18.9 MiB / 19.4 MiB | 0.76× | 20159 | n/a |
|  | pnpm | 2/2 | 14 / 15 ms | 0.43× | 37.7 MiB / 37.8 MiB | 0.38× | 20710 | n/a |
|  | pnpm13 | 2/2 | 76 / 78 ms | 0.08× | 170.9 MiB / 174.9 MiB | 0.08× | 132 | n/a |
|  | npm | 2/2 | 731.5 / 737 ms | 0.01× | 157.3 MiB / 157.8 MiB | 0.09× | 20157 | n/a |
|  | nub | 2/2 | 20.5 / 21 ms | 0.29× | 37.4 MiB / 37.4 MiB | 0.38× | 20651 | n/a |
|  | deno | 2/2 | 16 / 18 ms | 0.38× | 26.3 MiB / 26.4 MiB | 0.54× | 20799 | n/a |
|  | vlt | 2/2 | 260 / 262 ms | 0.02× | 97.1 MiB / 97.2 MiB | 0.15× | 20674 | n/a |
|  | upm | 2/2 | 39 / 40 ms | 0.15× | 51.3 MiB / 51.4 MiB | 0.28× | 21863 | n/a |
|  | yarn | 2/2 | 9 / 9 ms | 0.67× | 15.8 MiB / 15.9 MiB | 0.91× | 20303 | n/a |
|  | aube | 2/2 | 7.5 / 8 ms | 0.80× | 24.7 MiB / 26.4 MiB | 0.58× | 20808 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 844 / 851 ms<br>body 827 / 836 ms | 2 / 2 | 0.0 ms / 225.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| First install, ever | lpm-stable | pipeline 694 / 703 ms<br>body 654 / 664 ms | 2 / 2 | 0.0 ms / 694.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 387 / 432 ms<br>body 728 / 748 ms | 2 / 2 | 0.0 ms / 193.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| CI without a cache | lpm-stable | pipeline 676 / 688 ms<br>body 638 / 647 ms | 2 / 2 | 3.0 ms / 664.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
