# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Explicit min-release-age override: 3d (259200s; LPM policy: strict). Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Min release age: 3d (259200s; LPM policy: strict)
- Manager order: random per comparison group and reversed in the next sample, seed `93daca3f2c18df104cb6728495015ab8` (shuffle-reverse-pairs-v1)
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
- upm: 1.5.1 (`99f34e8e9ef7cde27d7c82fd7f741f91856f92e0a6b576cfd764ede56d9c6dea`)
- yarn: 6.0.0-rc.25 (`2721bdc55d46879c2d691655f703a6de41067430351c592c3ae59c8ec0e6c6d8`)
- aube: 2.13.0 linux-arm64 (2026-12-20) (`7b32fe235e7ba2201765c779d4d9c7a5cb7442378250dd29f44279d56d54680c`)
- Host: unknown, 15941.5 MiB RAM, linux-arm64, filesystem ext4
- Timing: scored wall/RSS samples omit timing instrumentation; separate LPM-only diagnostics use --timing with trace detail
- Scripts: install scripts disabled for every manager (LPM --policy=deny + staged project install lifecycle scripts stripped)

| Scenario | Manager | Successes / attempts | Wall median / p95 | LPM/manager wall | RSS median / p95 | LPM/manager RSS | node_modules entries (median) | LPM resolve / fetch / link median |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 1434 / 1667 ms | 1.00× | 150.6 MiB / 151.7 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1713 / 1786 ms | 0.84× | 237.3 MiB / 242.4 MiB | 0.63× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 4155 / 4735 ms | 0.35× | 291.7 MiB / 311.2 MiB | 0.52× | 20159 | n/a |
|  | pnpm | 5/5 | 1788 / 2037 ms | 0.80× | 723.4 MiB / 750.3 MiB | 0.21× | 20710 | n/a |
|  | pnpm13 | 5/5 | 1936 / 2035 ms | 0.74× | 802.5 MiB / 831.2 MiB | 0.19× | 132 | n/a |
|  | npm | 5/5 | 19154 / 19377 ms | 0.07× | 635.7 MiB / 642.1 MiB | 0.24× | 20192 | n/a |
|  | nub | 5/5 | 5505 / 5924 ms | 0.26× | 845.9 MiB / 854.9 MiB | 0.18× | 20651 | n/a |
|  | deno | 5/5 | 3764 / 4097 ms | 0.38× | 722.9 MiB / 791.2 MiB | 0.21× | 20799 | n/a |
|  | upm | 5/5 | 5473 / 5680 ms | 0.26× | 805.6 MiB / 818.4 MiB | 0.19× | 21863 | n/a |
|  | yarn | 5/5 | 3792 / 4542 ms | 0.38× | 1039.3 MiB / 1077.4 MiB | 0.14× | 20303 | n/a |
|  | aube | 5/5 | 4532 / 5111 ms | 0.32× | 904.4 MiB / 909.8 MiB | 0.17× | 20808 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 97 / 134 ms | 1.00× | 57.0 MiB / 58.2 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 117 / 129 ms | 0.83× | 108.1 MiB / 109.5 MiB | 0.53× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 117 / 120 ms | 0.83× | 61.6 MiB / 61.8 MiB | 0.93× | 20159 | n/a |
|  | pnpm | 5/5 | 248 / 275 ms | 0.39× | 413.6 MiB / 461.1 MiB | 0.14× | 20710 | n/a |
|  | pnpm13 | 5/5 | 194 / 199 ms | 0.50× | 466.1 MiB / 490.6 MiB | 0.12× | 132 | n/a |
|  | npm | 5/5 | 9616 / 10052 ms | 0.01× | 1101.7 MiB / 1104.6 MiB | 0.05× | 20192 | n/a |
|  | nub | 5/5 | 1946 / 4627 ms | 0.05× | 573.2 MiB / 587.1 MiB | 0.10× | 20651 | n/a |
|  | deno | 5/5 | 297 / 300 ms | 0.33× | 225.7 MiB / 227.3 MiB | 0.25× | 20799 | n/a |
|  | upm | 5/5 | 295 / 311 ms | 0.33× | 141.2 MiB / 141.8 MiB | 0.40× | 21863 | n/a |
|  | yarn | 5/5 | 900 / 944 ms | 0.11× | 456.4 MiB / 495.7 MiB | 0.12× | 20303 | n/a |
|  | aube | 5/5 | 296 / 302 ms | 0.33× | 550.9 MiB / 572.7 MiB | 0.10× | 20808 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 431 / 514 ms | 1.00× | 79.4 MiB / 80.1 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 659 / 749 ms | 0.65× | 109.9 MiB / 110.5 MiB | 0.72× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 323 / 342 ms | 1.33× | 74.8 MiB / 79.3 MiB | 1.06× | 20159 | n/a |
|  | pnpm | 5/5 | 262 / 285 ms | 1.65× | 419.6 MiB / 443.8 MiB | 0.19× | 20710 | n/a |
|  | pnpm13 | 5/5 | 197 / 211 ms | 2.19× | 469.0 MiB / 525.6 MiB | 0.17× | 132 | n/a |
|  | npm | 5/5 | 12634 / 13049 ms | 0.03× | 1103.5 MiB / 1105.1 MiB | 0.07× | 20192 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 606 / 713 ms | 1.00× | 80.2 MiB / 80.4 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 566 / 624 ms | 1.07× | 110.8 MiB / 112.0 MiB | 0.72× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 325 / 433 ms | 1.86× | 73.8 MiB / 76.1 MiB | 1.09× | 20159 | n/a |
|  | pnpm | 5/5 | 441 / 470 ms | 1.37× | 431.7 MiB / 462.1 MiB | 0.19× | 20710 | n/a |
|  | pnpm13 | 5/5 | 337 / 414 ms | 1.80× | 473.3 MiB / 494.7 MiB | 0.17× | 132 | n/a |
|  | npm | 5/5 | 12736 / 12779 ms | 0.05× | 1102.9 MiB / 1107.2 MiB | 0.07× | 20192 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 978 / 996 ms | 1.00× | 77.5 MiB / 83.8 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1156 / 1286 ms | 0.85× | 95.4 MiB / 97.8 MiB | 0.81× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 676 / 951 ms | 1.45× | 108.3 MiB / 138.6 MiB | 0.72× | 20159 | n/a |
|  | pnpm | 5/5 | 1637 / 1783 ms | 0.60× | 671.4 MiB / 719.0 MiB | 0.12× | 20710 | n/a |
|  | pnpm13 | 5/5 | 1611 / 1646 ms | 0.61× | 706.5 MiB / 746.4 MiB | 0.11× | 132 | n/a |
|  | npm | 5/5 | 9089 / 9341 ms | 0.11× | 626.2 MiB / 656.9 MiB | 0.12× | 20156 | n/a |
|  | nub | 5/5 | 1257 / 1292 ms | 0.78× | 833.8 MiB / 888.2 MiB | 0.09× | 20651 | n/a |
|  | deno | 5/5 | 2102 / 2289 ms | 0.47× | 456.2 MiB / 479.0 MiB | 0.17× | 20799 | n/a |
|  | upm | 5/5 | 5836 / 6263 ms | 0.17× | 555.1 MiB / 574.0 MiB | 0.14× | 21863 | n/a |
|  | yarn | 5/5 | 1810 / 1945 ms | 0.54× | 665.1 MiB / 665.7 MiB | 0.12× | 20303 | n/a |
|  | aube | 5/5 | 894 / 1023 ms | 1.09× | 358.8 MiB / 378.7 MiB | 0.22× | 20618 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 56 / 58 ms | 1.00× | 32.0 MiB / 32.2 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 58 / 78 ms | 0.97× | 40.4 MiB / 40.8 MiB | 0.79× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 92 / 94 ms | 0.61× | 21.0 MiB / 21.0 MiB | 1.53× | 20159 | n/a |
|  | pnpm | 5/5 | 178 / 184 ms | 0.31× | 164.7 MiB / 168.9 MiB | 0.19× | 20710 | n/a |
|  | pnpm13 | 5/5 | 72 / 73 ms | 0.78× | 155.9 MiB / 162.0 MiB | 0.21× | 132 | n/a |
|  | npm | 5/5 | 7065 / 7223 ms | 0.01× | 1046.7 MiB / 1051.8 MiB | 0.03× | 20156 | n/a |
|  | nub | 5/5 | 178 / 183 ms | 0.31× | 139.4 MiB / 143.6 MiB | 0.23× | 20651 | n/a |
|  | deno | 5/5 | 171 / 173 ms | 0.33× | 31.4 MiB / 31.6 MiB | 1.02× | 20799 | n/a |
|  | upm | 5/5 | 213 / 222 ms | 0.26× | 111.7 MiB / 113.1 MiB | 0.29× | 21863 | n/a |
|  | yarn | 5/5 | 375 / 398 ms | 0.15× | 246.7 MiB / 248.7 MiB | 0.13× | 20303 | n/a |
|  | aube | 5/5 | 120 / 124 ms | 0.47× | 106.0 MiB / 111.9 MiB | 0.30× | 20618 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 6 / 7 ms | 1.00× | 14.9 MiB / 14.9 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 6 / 8 ms | 1.00× | 16.6 MiB / 16.6 MiB | 0.90× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 9 / 10 ms | 0.67× | 19.6 MiB / 19.7 MiB | 0.76× | 20159 | n/a |
|  | pnpm | 5/5 | 14 / 15 ms | 0.43× | 37.6 MiB / 37.7 MiB | 0.40× | 20710 | n/a |
|  | pnpm13 | 5/5 | 867 / 915 ms | 0.01× | 364.7 MiB / 380.3 MiB | 0.04× | 132 | n/a |
|  | npm | 5/5 | 4346 / 4649 ms | 0.00× | 466.6 MiB / 475.7 MiB | 0.03× | 20157 | n/a |
|  | nub | 5/5 | 18 / 20 ms | 0.33× | 35.0 MiB / 37.5 MiB | 0.43× | 20651 | n/a |
|  | deno | 5/5 | 16 / 17 ms | 0.38× | 26.4 MiB / 26.5 MiB | 0.57× | 20799 | n/a |
|  | upm | 5/5 | 37 / 43 ms | 0.16× | 51.4 MiB / 51.6 MiB | 0.29× | 21863 | n/a |
|  | yarn | 5/5 | 1624 / 1821 ms | 0.00× | 650.2 MiB / 668.3 MiB | 0.02× | 20303 | n/a |
|  | aube | 5/5 | 7 / 8 ms | 0.86× | 24.1 MiB / 26.4 MiB | 0.62× | 20808 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 6 / 7 ms | 1.00× | 14.9 MiB / 14.9 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 6 / 7 ms | 1.00× | 16.6 MiB / 16.6 MiB | 0.90× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 9 / 10 ms | 0.67× | 19.4 MiB / 19.7 MiB | 0.77× | 20159 | n/a |
|  | pnpm | 5/5 | 15 / 17 ms | 0.40× | 37.8 MiB / 37.8 MiB | 0.40× | 20710 | n/a |
|  | pnpm13 | 5/5 | 74 / 82 ms | 0.08× | 165.1 MiB / 175.1 MiB | 0.09× | 132 | n/a |
|  | npm | 5/5 | 1127 / 1164 ms | 0.01× | 466.2 MiB / 474.4 MiB | 0.03× | 20157 | n/a |
|  | nub | 5/5 | 19 / 20 ms | 0.32× | 36.2 MiB / 37.5 MiB | 0.41× | 20651 | n/a |
|  | deno | 5/5 | 15 / 16 ms | 0.40× | 26.4 MiB / 26.6 MiB | 0.57× | 20799 | n/a |
|  | upm | 5/5 | 37 / 38 ms | 0.16× | 51.3 MiB / 51.5 MiB | 0.29× | 21863 | n/a |
|  | yarn | 5/5 | 9 / 9 ms | 0.67× | 15.7 MiB / 15.9 MiB | 0.95× | 20303 | n/a |
|  | aube | 5/5 | 8 / 8 ms | 0.75× | 21.4 MiB / 25.5 MiB | 0.70× | 20808 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 627 / 672 ms<br>body 610 / 657 ms | 2 / 2 | 0.0 ms / 481.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| First install, ever | lpm-stable | pipeline 916 / 976 ms<br>body 870 / 938 ms | 2 / 2 | 0.0 ms / 916.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 438 / 467 ms<br>body 732 / 743 ms | 2 / 2 | 0.0 ms / 196.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| CI without a cache | lpm-stable | pipeline 687 / 733 ms<br>body 645 / 694 ms | 2 / 2 | 18.0 ms / 683.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
