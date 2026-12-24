# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Product security and release-age defaults. Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Manager order: random per comparison group and reversed in the next sample, seed `c0c34ad78a55c0d6c1dbf36b9aadb94f` (shuffle-reverse-pairs-v1)
- Fixture SHA-256: `fa994042232e39e73fd1c4436c5e90974b47c4656e9c4a742c3988c6097b9871` (tree `f6b4bd260297c11344d1938eb94dab64d8e00528a509fdb274a3313666943a99`)
- lpm: lpm 0.91.0-nightly.20261223.319.541d3fa (`1bce702c3b02442792c00d1d1d1011189d91c02d15bd3b943dca571eb9910d50`)
- lpm-stable: lpm 0.90.0 (`bde7f187994d84b5457a769b55a1e03e561566f50febae6fe3fd5f9a58d0de6d`)
- bun: 1.5.0 (`7f88e16aa5cf5a683d25b6896d10f1c9bd3d3c060055f668c309904da4d04a29`)
- pnpm: 12.30.1 (`4b4d3a99be88789f7531abcac91e7585730e72e5cfdbcefba275069c4c20abbd`)
- pnpm13: 13.0.0-alpha.0 (`50f5500681ec5f09a914c854860986b968dcaa3f894a0b99b470b8a3d38becc2`)
- npm: 12.2.3 (`8e5f6f3429f8cdbe693cdc29904e9d5a7b127a494bd15c804bd54c7403bfcbe7`)
- nub: v0.11.8 (`90d3b3237d18608dd58d51d803f4bfdadd8548a7832f52519f39f9414b04a62e`)
- deno: deno 2.9.10 (stable, release, aarch64-unknown-linux-gnu)
v8 15.8.62.23-rusty
typescript 6.0.3 (`a72e11920836981a83b020911a006e95c6c61c68bbb5314f48a48c3312b9fba5`)
- vlt: 1.10.1 (`d7af940e3d1cb87fb6843b21220e6d5e8243a752c6c1f07176c88c3912f11b35`)
- upm: 1.5.1 (`99f34e8e9ef7cde27d7c82fd7f741f91856f92e0a6b576cfd764ede56d9c6dea`)
- yarn: 6.0.0-rc.25 (`2721bdc55d46879c2d691655f703a6de41067430351c592c3ae59c8ec0e6c6d8`)
- aube: 2.13.0 linux-arm64 (2026-12-20) (`7b32fe235e7ba2201765c779d4d9c7a5cb7442378250dd29f44279d56d54680c`)
- Host: unknown, 15941.5 MiB RAM, linux-arm64, filesystem ext4
- Timing: scored wall/RSS samples omit timing instrumentation; separate LPM-only diagnostics use --timing with trace detail
- Scripts: install scripts disabled for every manager (LPM --policy=deny + staged project install lifecycle scripts stripped)

| Scenario | Manager | Successes / attempts | Wall median / p95 | LPM/manager wall | RSS median / p95 | LPM/manager RSS | node_modules entries (median) | LPM resolve / fetch / link median |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 873 / 925 ms | 1.00× | 97.2 MiB / 102.1 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 866 / 1694 ms | 1.01× | 116.8 MiB / 124.8 MiB | 0.83× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 739 / 844 ms | 1.18× | 198.7 MiB / 203.3 MiB | 0.49× | 20159 | n/a |
|  | pnpm | 5/5 | 1596 / 1782 ms | 0.55× | 704.5 MiB / 730.3 MiB | 0.14× | 20710 | n/a |
|  | pnpm13 | 5/5 | 1615 / 1668 ms | 0.54× | 766.2 MiB / 797.5 MiB | 0.13× | 132 | n/a |
|  | npm | 5/5 | 12283 / 13034 ms | 0.07× | 520.5 MiB / 528.6 MiB | 0.19× | 20192 | n/a |
|  | nub | 5/5 | 4946 / 6042 ms | 0.18× | 1171.6 MiB / 1231.8 MiB | 0.08× | 20651 | n/a |
|  | deno | 5/5 | 2826 / 2894 ms | 0.31× | 723.5 MiB / 800.8 MiB | 0.13× | 20799 | n/a |
|  | vlt | 5/5 | 5818 / 6081 ms | 0.15× | 958.3 MiB / 1036.2 MiB | 0.10× | 20674 | n/a |
|  | upm | 5/5 | 3441 / 4057 ms | 0.25× | 793.6 MiB / 823.4 MiB | 0.12× | 21875 | n/a |
|  | yarn | 5/5 | 3251 / 3387 ms | 0.27× | 1030.2 MiB / 1103.0 MiB | 0.09× | 20314 | n/a |
|  | aube | 5/5 | 4058 / 4551 ms | 0.22× | 897.8 MiB / 907.0 MiB | 0.11× | 20808 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 47 / 49 ms | 1.00× | 42.5 MiB / 42.9 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 48 / 51 ms | 0.98× | 53.6 MiB / 54.6 MiB | 0.79× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 89 / 91 ms | 0.53× | 61.6 MiB / 62.2 MiB | 0.69× | 20159 | n/a |
|  | pnpm | 5/5 | 197 / 211 ms | 0.24× | 435.8 MiB / 470.3 MiB | 0.10× | 20710 | n/a |
|  | pnpm13 | 5/5 | 133 / 144 ms | 0.35× | 488.5 MiB / 501.2 MiB | 0.09× | 132 | n/a |
|  | npm | 5/5 | 5647 / 5726 ms | 0.01× | 843.9 MiB / 847.6 MiB | 0.05× | 20192 | n/a |
|  | nub | 5/5 | 903 / 1206 ms | 0.05× | 497.9 MiB / 515.8 MiB | 0.09× | 20651 | n/a |
|  | deno | 5/5 | 224 / 227 ms | 0.21× | 222.9 MiB / 224.1 MiB | 0.19× | 20799 | n/a |
|  | vlt | 5/5 | 414 / 432 ms | 0.11× | 146.2 MiB / 146.8 MiB | 0.29× | 20674 | n/a |
|  | upm | 5/5 | 186 / 200 ms | 0.25× | 136.4 MiB / 137.0 MiB | 0.31× | 21875 | n/a |
|  | yarn | 5/5 | 747 / 766 ms | 0.06× | 467.6 MiB / 494.4 MiB | 0.09× | 20314 | n/a |
|  | aube | 5/5 | 242 / 268 ms | 0.19× | 555.2 MiB / 571.1 MiB | 0.08× | 20808 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 202 / 212 ms | 1.00× | 50.9 MiB / 51.5 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 341 / 385 ms | 0.59× | 62.9 MiB / 63.7 MiB | 0.81× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 224 / 232 ms | 0.90× | 74.7 MiB / 75.2 MiB | 0.68× | 20159 | n/a |
|  | pnpm | 5/5 | 191 / 202 ms | 1.06× | 452.2 MiB / 480.9 MiB | 0.11× | 20710 | n/a |
|  | pnpm13 | 5/5 | 134 / 142 ms | 1.51× | 472.5 MiB / 557.7 MiB | 0.11× | 132 | n/a |
|  | npm | 5/5 | 7532 / 7811 ms | 0.03× | 821.3 MiB / 845.1 MiB | 0.06× | 20192 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 175 / 286 ms | 1.00× | 51.0 MiB / 52.0 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 344 / 478 ms | 0.51× | 64.1 MiB / 66.6 MiB | 0.80× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 222 / 310 ms | 0.79× | 73.7 MiB / 74.5 MiB | 0.69× | 20159 | n/a |
|  | pnpm | 5/5 | 300 / 408 ms | 0.58× | 405.7 MiB / 452.6 MiB | 0.13× | 20710 | n/a |
|  | pnpm13 | 5/5 | 235 / 244 ms | 0.74× | 451.9 MiB / 496.9 MiB | 0.11× | 132 | n/a |
|  | npm | 5/5 | 7501 / 7638 ms | 0.02× | 843.8 MiB / 846.3 MiB | 0.06× | 20192 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 749 / 755 ms | 1.00× | 79.2 MiB / 81.0 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 734 / 770 ms | 1.02× | 94.6 MiB / 97.5 MiB | 0.84× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 506 / 561 ms | 1.48× | 103.5 MiB / 135.7 MiB | 0.76× | 20159 | n/a |
|  | pnpm | 5/5 | 1265 / 1328 ms | 0.59× | 694.9 MiB / 730.9 MiB | 0.11× | 20710 | n/a |
|  | pnpm13 | 5/5 | 1151 / 1200 ms | 0.65× | 706.5 MiB / 762.3 MiB | 0.11× | 132 | n/a |
|  | npm | 5/5 | 4578 / 4698 ms | 0.16× | 450.2 MiB / 460.1 MiB | 0.18× | 20156 | n/a |
|  | nub | 5/5 | 963 / 981 ms | 0.78× | 838.0 MiB / 862.2 MiB | 0.09× | 20651 | n/a |
|  | deno | 5/5 | 1569 / 1670 ms | 0.48× | 470.8 MiB / 495.8 MiB | 0.17× | 20799 | n/a |
|  | vlt | 5/5 | 1554 / 1694 ms | 0.48× | 706.8 MiB / 738.2 MiB | 0.11× | 20674 | n/a |
|  | upm | 5/5 | 3494 / 4726 ms | 0.21× | 556.8 MiB / 563.1 MiB | 0.14× | 21875 | n/a |
|  | yarn | 5/5 | 1397 / 1440 ms | 0.54× | 664.0 MiB / 676.2 MiB | 0.12× | 20314 | n/a |
|  | aube | 5/5 | 746 / 778 ms | 1.00× | 364.8 MiB / 372.9 MiB | 0.22× | 20618 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 34 / 44 ms | 1.00× | 31.9 MiB / 32.0 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 34 / 36 ms | 1.00× | 40.4 MiB / 40.6 MiB | 0.79× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 73 / 75 ms | 0.47× | 20.8 MiB / 21.0 MiB | 1.54× | 20159 | n/a |
|  | pnpm | 5/5 | 137 / 139 ms | 0.25× | 162.9 MiB / 166.9 MiB | 0.20× | 20710 | n/a |
|  | pnpm13 | 5/5 | 52 / 53 ms | 0.65× | 154.0 MiB / 160.0 MiB | 0.21× | 132 | n/a |
|  | npm | 5/5 | 3915 / 3965 ms | 0.01× | 748.4 MiB / 787.5 MiB | 0.04× | 20156 | n/a |
|  | nub | 5/5 | 143 / 190 ms | 0.24× | 127.6 MiB / 149.6 MiB | 0.25× | 20651 | n/a |
|  | deno | 5/5 | 133 / 154 ms | 0.26× | 31.3 MiB / 31.4 MiB | 1.02× | 20799 | n/a |
|  | vlt | 5/5 | 368 / 380 ms | 0.09× | 118.0 MiB / 118.3 MiB | 0.27× | 20674 | n/a |
|  | upm | 5/5 | 147 / 150 ms | 0.23× | 112.4 MiB / 114.0 MiB | 0.28× | 21875 | n/a |
|  | yarn | 5/5 | 336 / 360 ms | 0.10× | 246.0 MiB / 247.5 MiB | 0.13× | 20314 | n/a |
|  | aube | 5/5 | 96 / 96 ms | 0.35× | 102.0 MiB / 106.1 MiB | 0.31× | 20618 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 5 / 5 ms | 1.00× | 14.4 MiB / 14.4 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 4 / 4 ms | 1.25× | 16.0 MiB / 16.0 MiB | 0.90× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 7 / 8 ms | 0.71× | 19.6 MiB / 19.6 MiB | 0.74× | 20159 | n/a |
|  | pnpm | 5/5 | 11 / 11 ms | 0.45× | 37.6 MiB / 37.7 MiB | 0.38× | 20710 | n/a |
|  | pnpm13 | 5/5 | 637 / 718 ms | 0.01× | 354.5 MiB / 382.4 MiB | 0.04× | 132 | n/a |
|  | npm | 5/5 | 642 / 702 ms | 0.01× | 188.4 MiB / 193.4 MiB | 0.08× | 20157 | n/a |
|  | nub | 5/5 | 15 / 29 ms | 0.33× | 37.2 MiB / 37.3 MiB | 0.39× | 20651 | n/a |
|  | deno | 5/5 | 11 / 16 ms | 0.45× | 26.4 MiB / 26.5 MiB | 0.55× | 20799 | n/a |
|  | vlt | 5/5 | 181 / 183 ms | 0.03× | 96.8 MiB / 99.2 MiB | 0.15× | 20674 | n/a |
|  | upm | 5/5 | 26 / 27 ms | 0.19× | 51.3 MiB / 51.5 MiB | 0.28× | 21875 | n/a |
|  | yarn | 5/5 | 1312 / 1378 ms | 0.00× | 655.6 MiB / 682.0 MiB | 0.02× | 20314 | n/a |
|  | aube | 5/5 | 5 / 6 ms | 1.00× | 23.1 MiB / 25.3 MiB | 0.63× | 20808 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 5 / 5 ms | 1.00× | 14.4 MiB / 14.4 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 4 / 4 ms | 1.25× | 16.0 MiB / 16.0 MiB | 0.90× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 6 / 7 ms | 0.83× | 19.6 MiB / 19.6 MiB | 0.74× | 20159 | n/a |
|  | pnpm | 5/5 | 11 / 12 ms | 0.45× | 37.6 MiB / 37.7 MiB | 0.38× | 20710 | n/a |
|  | pnpm13 | 5/5 | 53 / 59 ms | 0.09× | 171.0 MiB / 177.0 MiB | 0.08× | 132 | n/a |
|  | npm | 5/5 | 387 / 526 ms | 0.01× | 156.8 MiB / 158.3 MiB | 0.09× | 20157 | n/a |
|  | nub | 5/5 | 15 / 16 ms | 0.33× | 37.2 MiB / 37.3 MiB | 0.39× | 20651 | n/a |
|  | deno | 5/5 | 10 / 12 ms | 0.50× | 26.4 MiB / 26.4 MiB | 0.55× | 20799 | n/a |
|  | vlt | 5/5 | 179 / 186 ms | 0.03× | 96.3 MiB / 97.2 MiB | 0.15× | 20674 | n/a |
|  | upm | 5/5 | 27 / 32 ms | 0.19× | 51.3 MiB / 51.5 MiB | 0.28× | 21875 | n/a |
|  | yarn | 5/5 | 7 / 7 ms | 0.71× | 15.7 MiB / 15.9 MiB | 0.92× | 20314 | n/a |
|  | aube | 5/5 | 5 / 6 ms | 1.00× | 21.0 MiB / 23.1 MiB | 0.69× | 20808 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 619 / 634 ms<br>body 607 / 622 ms | 2 / 2 | 0.0 ms / 200.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| First install, ever | lpm-stable | pipeline 553 / 623 ms<br>body 509 / 590 ms | 2 / 2 | 0.0 ms / 553.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 127 / 204 ms<br>body 528 / 548 ms | 2 / 2 | 0.0 ms / 190.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| CI without a cache | lpm-stable | pipeline 500 / 502 ms<br>body 469 / 474 ms | 2 / 2 | 2.0 ms / 498.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
