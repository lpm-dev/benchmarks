# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Product security and release-age defaults. Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Manager order: random per comparison group and reversed in the next sample, seed `16d654948afcbaa6399cfc75b5821370` (shuffle-reverse-pairs-v1)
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
- Host: unknown, 15941.5 MiB RAM, linux-arm64, filesystem ext4
- Timing: scored wall/RSS samples omit timing instrumentation; separate LPM-only diagnostics use --timing with trace detail
- Scripts: install scripts disabled for every manager (LPM --policy=deny + staged project install lifecycle scripts stripped)

| Scenario | Manager | Successes / attempts | Wall median / p95 | LPM/manager wall | RSS median / p95 | LPM/manager RSS | node_modules entries (median) | LPM resolve / fetch / link median |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 1126 / 1532 ms | 1.00× | 95.0 MiB / 96.8 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1277 / 1345 ms | 0.88× | 107.9 MiB / 117.0 MiB | 0.88× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 982 / 1003 ms | 1.15× | 200.2 MiB / 221.8 MiB | 0.47× | 20159 | n/a |
|  | pnpm | 5/5 | 1744 / 1754 ms | 0.65× | 746.1 MiB / 770.8 MiB | 0.13× | 20710 | n/a |
|  | pnpm13 | 5/5 | 1712 / 1745 ms | 0.66× | 784.2 MiB / 815.3 MiB | 0.12× | 132 | n/a |
|  | npm | 5/5 | 16641 / 17022 ms | 0.07× | 509.8 MiB / 515.0 MiB | 0.19× | 20192 | n/a |
|  | nub | 5/5 | 4403 / 5592 ms | 0.26× | 838.0 MiB / 867.8 MiB | 0.11× | 20651 | n/a |
|  | deno | 5/5 | 3149 / 3541 ms | 0.36× | 738.7 MiB / 747.9 MiB | 0.13× | 20799 | n/a |
|  | vlt | 5/5 | 6479 / 7494 ms | 0.17× | 947.3 MiB / 1040.7 MiB | 0.10× | 20674 | n/a |
|  | upm | 5/5 | 6520 / 8183 ms | 0.17× | 821.5 MiB / 829.1 MiB | 0.12× | 21863 | n/a |
|  | yarn | 5/5 | 3286 / 4055 ms | 0.34× | 1031.4 MiB / 1096.6 MiB | 0.09× | 20303 | n/a |
|  | aube | 5/5 | 4012 / 4071 ms | 0.28× | 905.7 MiB / 922.9 MiB | 0.10× | 20808 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 62 / 65 ms | 1.00× | 41.5 MiB / 44.0 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 66 / 67 ms | 0.94× | 53.6 MiB / 54.6 MiB | 0.77× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 111 / 112 ms | 0.56× | 61.2 MiB / 61.8 MiB | 0.68× | 20159 | n/a |
|  | pnpm | 5/5 | 233 / 244 ms | 0.27× | 450.4 MiB / 467.1 MiB | 0.09× | 20710 | n/a |
|  | pnpm13 | 5/5 | 177 / 177 ms | 0.35× | 465.1 MiB / 497.9 MiB | 0.09× | 132 | n/a |
|  | npm | 5/5 | 8650 / 8729 ms | 0.01× | 843.7 MiB / 844.2 MiB | 0.05× | 20192 | n/a |
|  | nub | 5/5 | 1566 / 1830 ms | 0.04× | 571.0 MiB / 589.2 MiB | 0.07× | 20651 | n/a |
|  | deno | 5/5 | 285 / 292 ms | 0.22× | 226.0 MiB / 227.2 MiB | 0.18× | 20799 | n/a |
|  | vlt | 5/5 | 607 / 626 ms | 0.10× | 146.1 MiB / 146.9 MiB | 0.28× | 20674 | n/a |
|  | upm | 5/5 | 275 / 282 ms | 0.23× | 136.4 MiB / 140.3 MiB | 0.30× | 21863 | n/a |
|  | yarn | 5/5 | 881 / 894 ms | 0.07× | 471.0 MiB / 491.0 MiB | 0.09× | 20303 | n/a |
|  | aube | 5/5 | 266 / 275 ms | 0.23× | 548.8 MiB / 562.8 MiB | 0.08× | 20808 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 243 / 322 ms | 1.00× | 50.9 MiB / 51.5 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 571 / 830 ms | 0.43× | 61.3 MiB / 62.4 MiB | 0.83× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 295 / 302 ms | 0.82× | 71.7 MiB / 72.8 MiB | 0.71× | 20159 | n/a |
|  | pnpm | 5/5 | 231 / 243 ms | 1.05× | 448.0 MiB / 468.5 MiB | 0.11× | 20710 | n/a |
|  | pnpm13 | 5/5 | 176 / 182 ms | 1.38× | 461.6 MiB / 483.3 MiB | 0.11× | 132 | n/a |
|  | npm | 5/5 | 10960 / 11388 ms | 0.02× | 843.3 MiB / 845.7 MiB | 0.06× | 20192 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 287 / 326 ms | 1.00× | 51.0 MiB / 51.5 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 544 / 643 ms | 0.53× | 61.9 MiB / 64.3 MiB | 0.82× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 296 / 300 ms | 0.97× | 72.1 MiB / 74.0 MiB | 0.71× | 20159 | n/a |
|  | pnpm | 5/5 | 367 / 377 ms | 0.78× | 442.2 MiB / 500.8 MiB | 0.12× | 20710 | n/a |
|  | pnpm13 | 5/5 | 307 / 312 ms | 0.93× | 435.5 MiB / 493.2 MiB | 0.12× | 132 | n/a |
|  | npm | 5/5 | 11057 / 11454 ms | 0.03× | 844.9 MiB / 845.1 MiB | 0.06× | 20192 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 918 / 963 ms | 1.00× | 79.8 MiB / 82.7 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 922 / 949 ms | 1.00× | 89.0 MiB / 99.8 MiB | 0.90× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 669 / 703 ms | 1.37× | 107.8 MiB / 116.3 MiB | 0.74× | 20159 | n/a |
|  | pnpm | 5/5 | 1525 / 1567 ms | 0.60× | 707.0 MiB / 745.7 MiB | 0.11× | 20710 | n/a |
|  | pnpm13 | 5/5 | 1420 / 1511 ms | 0.65× | 686.4 MiB / 790.0 MiB | 0.12× | 132 | n/a |
|  | npm | 5/5 | 7765 / 7882 ms | 0.12× | 433.1 MiB / 447.2 MiB | 0.18× | 20156 | n/a |
|  | nub | 5/5 | 1201 / 1266 ms | 0.76× | 823.8 MiB / 869.9 MiB | 0.10× | 20651 | n/a |
|  | deno | 5/5 | 2146 / 2410 ms | 0.43× | 478.4 MiB / 512.7 MiB | 0.17× | 20799 | n/a |
|  | vlt | 5/5 | 2253 / 2411 ms | 0.41× | 703.1 MiB / 710.7 MiB | 0.11× | 20674 | n/a |
|  | upm | 5/5 | 7531 / 7661 ms | 0.12× | 569.3 MiB / 571.6 MiB | 0.14× | 21863 | n/a |
|  | yarn | 5/5 | 1780 / 1810 ms | 0.52× | 667.7 MiB / 677.0 MiB | 0.12× | 20303 | n/a |
|  | aube | 5/5 | 862 / 891 ms | 1.06× | 366.7 MiB / 380.8 MiB | 0.22× | 20618 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 45 / 47 ms | 1.00× | 31.7 MiB / 32.0 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 46 / 48 ms | 0.98× | 40.4 MiB / 40.5 MiB | 0.78× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 81 / 93 ms | 0.56× | 20.7 MiB / 20.9 MiB | 1.53× | 20159 | n/a |
|  | pnpm | 5/5 | 164 / 165 ms | 0.27× | 160.9 MiB / 169.0 MiB | 0.20× | 20710 | n/a |
|  | pnpm13 | 5/5 | 65 / 70 ms | 0.69× | 155.9 MiB / 156.1 MiB | 0.20× | 132 | n/a |
|  | npm | 5/5 | 6223 / 6418 ms | 0.01× | 754.2 MiB / 762.6 MiB | 0.04× | 20156 | n/a |
|  | nub | 5/5 | 171 / 175 ms | 0.26× | 137.6 MiB / 147.6 MiB | 0.23× | 20651 | n/a |
|  | deno | 5/5 | 152 / 163 ms | 0.30× | 31.3 MiB / 31.4 MiB | 1.01× | 20799 | n/a |
|  | vlt | 5/5 | 490 / 495 ms | 0.09× | 118.1 MiB / 118.5 MiB | 0.27× | 20674 | n/a |
|  | upm | 5/5 | 191 / 199 ms | 0.24× | 112.7 MiB / 113.2 MiB | 0.28× | 21863 | n/a |
|  | yarn | 5/5 | 353 / 377 ms | 0.13× | 246.7 MiB / 246.9 MiB | 0.13× | 20303 | n/a |
|  | aube | 5/5 | 114 / 116 ms | 0.39× | 100.0 MiB / 104.0 MiB | 0.32× | 20618 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 6 / 6 ms | 1.00× | 14.4 MiB / 14.4 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 6 / 6 ms | 1.00× | 16.0 MiB / 16.0 MiB | 0.90× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 8 / 11 ms | 0.75× | 19.4 MiB / 19.6 MiB | 0.74× | 20159 | n/a |
|  | pnpm | 5/5 | 13 / 14 ms | 0.46× | 37.7 MiB / 37.8 MiB | 0.38× | 20710 | n/a |
|  | pnpm13 | 5/5 | 891 / 916 ms | 0.01× | 354.4 MiB / 380.3 MiB | 0.04× | 132 | n/a |
|  | npm | 5/5 | 1015 / 1045 ms | 0.01× | 182.5 MiB / 186.7 MiB | 0.08× | 20157 | n/a |
|  | nub | 5/5 | 17 / 18 ms | 0.35× | 34.8 MiB / 34.9 MiB | 0.41× | 20651 | n/a |
|  | deno | 5/5 | 14 / 16 ms | 0.43× | 26.4 MiB / 26.4 MiB | 0.54× | 20799 | n/a |
|  | vlt | 5/5 | 241 / 242 ms | 0.02× | 96.6 MiB / 96.9 MiB | 0.15× | 20674 | n/a |
|  | upm | 5/5 | 36 / 37 ms | 0.17× | 51.5 MiB / 51.6 MiB | 0.28× | 21863 | n/a |
|  | yarn | 5/5 | 1635 / 1715 ms | 0.00× | 654.7 MiB / 673.2 MiB | 0.02× | 20303 | n/a |
|  | aube | 5/5 | 7 / 9 ms | 0.86× | 23.3 MiB / 24.4 MiB | 0.62× | 20808 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 6 / 6 ms | 1.00× | 14.4 MiB / 14.4 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 6 / 6 ms | 1.00× | 16.0 MiB / 16.0 MiB | 0.90× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 8 / 9 ms | 0.75× | 19.6 MiB / 19.7 MiB | 0.73× | 20159 | n/a |
|  | pnpm | 5/5 | 13 / 14 ms | 0.46× | 37.7 MiB / 37.8 MiB | 0.38× | 20710 | n/a |
|  | pnpm13 | 5/5 | 71 / 74 ms | 0.08× | 168.9 MiB / 175.0 MiB | 0.09× | 132 | n/a |
|  | npm | 5/5 | 630 / 645 ms | 0.01× | 156.5 MiB / 156.6 MiB | 0.09× | 20157 | n/a |
|  | nub | 5/5 | 17 / 18 ms | 0.35× | 34.8 MiB / 36.5 MiB | 0.41× | 20651 | n/a |
|  | deno | 5/5 | 14 / 16 ms | 0.43× | 26.3 MiB / 26.4 MiB | 0.55× | 20799 | n/a |
|  | vlt | 5/5 | 240 / 245 ms | 0.03× | 96.7 MiB / 97.8 MiB | 0.15× | 20674 | n/a |
|  | upm | 5/5 | 36 / 37 ms | 0.17× | 51.4 MiB / 51.4 MiB | 0.28× | 21863 | n/a |
|  | yarn | 5/5 | 9 / 9 ms | 0.67× | 15.9 MiB / 15.9 MiB | 0.91× | 20303 | n/a |
|  | aube | 5/5 | 6 / 8 ms | 1.00× | 23.3 MiB / 26.3 MiB | 0.62× | 20808 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 768 / 774 ms<br>body 753 / 760 ms | 2 / 2 | 0.0 ms / 238.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| First install, ever | lpm-stable | pipeline 605 / 743 ms<br>body 573 / 709 ms | 2 / 2 | 0.0 ms / 605.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 402 / 416 ms<br>body 685 / 689 ms | 2 / 2 | 0.0 ms / 220.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| CI without a cache | lpm-stable | pipeline 632 / 633 ms<br>body 594 / 596 ms | 2 / 2 | 2.0 ms / 628.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
