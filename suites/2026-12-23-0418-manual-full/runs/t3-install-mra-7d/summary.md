# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Explicit min-release-age override: 7d (604800s; LPM policy: strict). Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Min release age: 7d (604800s; LPM policy: strict)
- Manager order: random per comparison group and reversed in the next sample, seed `7598803e31346ff612b6bf7ee7cb17d8` (shuffle-reverse-pairs-v1)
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
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 1419 / 1675 ms | 1.00× | 149.8 MiB / 154.7 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1511 / 1621 ms | 0.94× | 230.2 MiB / 240.1 MiB | 0.65× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 3431 / 4872 ms | 0.41× | 291.3 MiB / 296.5 MiB | 0.51× | 20158 | n/a |
|  | pnpm | 5/5 | 1694 / 1753 ms | 0.84× | 748.1 MiB / 761.0 MiB | 0.20× | 20709 | n/a |
|  | pnpm13 | 5/5 | 1723 / 1744 ms | 0.82× | 780.3 MiB / 799.0 MiB | 0.19× | 132 | n/a |
|  | npm | 5/5 | 17318 / 18230 ms | 0.08× | 670.1 MiB / 673.0 MiB | 0.22× | 20191 | n/a |
|  | nub | 5/5 | 4760 / 5345 ms | 0.30× | 870.9 MiB / 892.7 MiB | 0.17× | 20650 | n/a |
|  | deno | 5/5 | 2774 / 3081 ms | 0.51× | 783.0 MiB / 848.1 MiB | 0.19× | 20798 | n/a |
|  | upm | 5/5 | 3469 / 3564 ms | 0.41× | 867.4 MiB / 882.1 MiB | 0.17× | 21884 | n/a |
|  | yarn | 5/5 | 3642 / 3836 ms | 0.39× | 1032.6 MiB / 1113.7 MiB | 0.15× | 20302 | n/a |
|  | aube | 5/5 | 4246 / 5272 ms | 0.33× | 752.6 MiB / 808.5 MiB | 0.20× | 20807 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 90 / 102 ms | 1.00× | 58.1 MiB / 62.1 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 108 / 121 ms | 0.83× | 109.5 MiB / 111.4 MiB | 0.53× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 121 / 130 ms | 0.74× | 61.2 MiB / 61.4 MiB | 0.95× | 20158 | n/a |
|  | pnpm | 5/5 | 258 / 286 ms | 0.35× | 425.8 MiB / 435.7 MiB | 0.14× | 20709 | n/a |
|  | pnpm13 | 5/5 | 192 / 209 ms | 0.47× | 513.1 MiB / 544.9 MiB | 0.11× | 132 | n/a |
|  | npm | 5/5 | 9509 / 9668 ms | 0.01× | 1105.0 MiB / 1107.6 MiB | 0.05× | 20191 | n/a |
|  | nub | 5/5 | 1498 / 1912 ms | 0.06× | 565.2 MiB / 574.5 MiB | 0.10× | 20650 | n/a |
|  | deno | 5/5 | 299 / 304 ms | 0.30× | 228.7 MiB / 229.5 MiB | 0.25× | 20798 | n/a |
|  | upm | 5/5 | 312 / 324 ms | 0.29× | 142.8 MiB / 145.5 MiB | 0.41× | 21884 | n/a |
|  | yarn | 5/5 | 885 / 920 ms | 0.10× | 481.7 MiB / 490.9 MiB | 0.12× | 20302 | n/a |
|  | aube | 5/5 | 250 / 260 ms | 0.36× | 438.7 MiB / 452.6 MiB | 0.13× | 20807 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 318 / 382 ms | 1.00× | 80.3 MiB / 81.0 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 334 / 439 ms | 0.95× | 112.0 MiB / 112.7 MiB | 0.72× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 260 / 321 ms | 1.22× | 71.6 MiB / 71.8 MiB | 1.12× | 20158 | n/a |
|  | pnpm | 5/5 | 248 / 263 ms | 1.28× | 475.6 MiB / 513.1 MiB | 0.17× | 20709 | n/a |
|  | pnpm13 | 5/5 | 184 / 209 ms | 1.73× | 467.1 MiB / 539.0 MiB | 0.17× | 132 | n/a |
|  | npm | 5/5 | 11345 / 11530 ms | 0.03× | 1107.1 MiB / 1107.4 MiB | 0.07× | 20191 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 411 / 460 ms | 1.00× | 81.0 MiB / 82.2 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 359 / 448 ms | 1.14× | 110.5 MiB / 111.9 MiB | 0.73× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 254 / 294 ms | 1.62× | 73.9 MiB / 75.0 MiB | 1.09× | 20158 | n/a |
|  | pnpm | 5/5 | 345 / 467 ms | 1.19× | 469.6 MiB / 488.8 MiB | 0.17× | 20709 | n/a |
|  | pnpm13 | 5/5 | 274 / 292 ms | 1.50× | 466.9 MiB / 531.9 MiB | 0.17× | 132 | n/a |
|  | npm | 5/5 | 11348 / 12386 ms | 0.04× | 1107.1 MiB / 1109.8 MiB | 0.07× | 20191 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 938 / 965 ms | 1.00× | 75.6 MiB / 77.4 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1088 / 1150 ms | 0.86× | 97.9 MiB / 109.9 MiB | 0.77× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 610 / 654 ms | 1.54× | 92.2 MiB / 111.5 MiB | 0.82× | 20158 | n/a |
|  | pnpm | 5/5 | 1530 / 1549 ms | 0.61× | 744.5 MiB / 765.1 MiB | 0.10× | 20709 | n/a |
|  | pnpm13 | 5/5 | 1398 / 1639 ms | 0.67× | 716.3 MiB / 740.4 MiB | 0.11× | 132 | n/a |
|  | npm | 5/5 | 8988 / 9107 ms | 0.10× | 644.3 MiB / 656.2 MiB | 0.12× | 20155 | n/a |
|  | nub | 5/5 | 1162 / 1175 ms | 0.81× | 882.5 MiB / 967.0 MiB | 0.09× | 20650 | n/a |
|  | deno | 5/5 | 1479 / 1621 ms | 0.63× | 526.6 MiB / 532.9 MiB | 0.14× | 20798 | n/a |
|  | upm | 5/5 | 2487 / 2600 ms | 0.38× | 559.4 MiB / 589.9 MiB | 0.14× | 21884 | n/a |
|  | yarn | 5/5 | 1566 / 1633 ms | 0.60× | 650.8 MiB / 681.5 MiB | 0.12× | 20302 | n/a |
|  | aube | 5/5 | 867 / 947 ms | 1.08× | 360.7 MiB / 378.7 MiB | 0.21× | 20617 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 46 / 48 ms | 1.00× | 32.0 MiB / 32.1 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 49 / 55 ms | 0.94× | 40.4 MiB / 40.8 MiB | 0.79× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 89 / 93 ms | 0.52× | 20.7 MiB / 20.8 MiB | 1.55× | 20158 | n/a |
|  | pnpm | 5/5 | 169 / 177 ms | 0.27× | 163.0 MiB / 168.9 MiB | 0.20× | 20709 | n/a |
|  | pnpm13 | 5/5 | 68 / 74 ms | 0.68× | 143.9 MiB / 154.1 MiB | 0.22× | 132 | n/a |
|  | npm | 5/5 | 6957 / 7340 ms | 0.01× | 1047.0 MiB / 1048.9 MiB | 0.03× | 20155 | n/a |
|  | nub | 5/5 | 176 / 193 ms | 0.26× | 133.6 MiB / 135.6 MiB | 0.24× | 20650 | n/a |
|  | deno | 5/5 | 164 / 171 ms | 0.28× | 31.8 MiB / 31.8 MiB | 1.01× | 20798 | n/a |
|  | upm | 5/5 | 196 / 215 ms | 0.23× | 112.4 MiB / 113.8 MiB | 0.29× | 21884 | n/a |
|  | yarn | 5/5 | 377 / 394 ms | 0.12× | 247.3 MiB / 248.3 MiB | 0.13× | 20302 | n/a |
|  | aube | 5/5 | 115 / 120 ms | 0.40× | 100.1 MiB / 115.9 MiB | 0.32× | 20617 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 6 / 7 ms | 1.00× | 14.9 MiB / 14.9 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 7 ms | 0.86× | 16.6 MiB / 16.6 MiB | 0.90× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 9 / 12 ms | 0.67× | 19.6 MiB / 19.7 MiB | 0.76× | 20158 | n/a |
|  | pnpm | 5/5 | 14 / 19 ms | 0.43× | 37.7 MiB / 37.8 MiB | 0.40× | 20709 | n/a |
|  | pnpm13 | 5/5 | 977 / 1010 ms | 0.01× | 362.4 MiB / 374.3 MiB | 0.04× | 132 | n/a |
|  | npm | 5/5 | 4361 / 4979 ms | 0.00× | 464.0 MiB / 475.8 MiB | 0.03× | 20156 | n/a |
|  | nub | 5/5 | 18 / 19 ms | 0.33× | 35.1 MiB / 37.5 MiB | 0.42× | 20650 | n/a |
|  | deno | 5/5 | 15 / 17 ms | 0.40× | 26.4 MiB / 26.5 MiB | 0.56× | 20798 | n/a |
|  | upm | 5/5 | 38 / 39 ms | 0.16× | 51.3 MiB / 51.4 MiB | 0.29× | 21884 | n/a |
|  | yarn | 5/5 | 1452 / 1493 ms | 0.00× | 685.8 MiB / 695.6 MiB | 0.02× | 20302 | n/a |
|  | aube | 5/5 | 7 / 9 ms | 0.86× | 24.2 MiB / 24.7 MiB | 0.62× | 20807 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 6 / 7 ms | 1.00× | 14.9 MiB / 14.9 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 7 ms | 0.86× | 16.5 MiB / 16.6 MiB | 0.90× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 9 / 12 ms | 0.67× | 19.7 MiB / 19.8 MiB | 0.76× | 20158 | n/a |
|  | pnpm | 5/5 | 14 / 17 ms | 0.43× | 37.8 MiB / 37.9 MiB | 0.39× | 20709 | n/a |
|  | pnpm13 | 5/5 | 70 / 75 ms | 0.09× | 162.9 MiB / 171.0 MiB | 0.09× | 132 | n/a |
|  | npm | 5/5 | 1132 / 1163 ms | 0.01× | 471.1 MiB / 473.3 MiB | 0.03× | 20156 | n/a |
|  | nub | 5/5 | 19 / 20 ms | 0.32× | 37.2 MiB / 37.5 MiB | 0.40× | 20650 | n/a |
|  | deno | 5/5 | 14 / 16 ms | 0.43× | 26.4 MiB / 26.5 MiB | 0.56× | 20798 | n/a |
|  | upm | 5/5 | 37 / 40 ms | 0.16× | 51.3 MiB / 51.4 MiB | 0.29× | 21884 | n/a |
|  | yarn | 5/5 | 9 / 10 ms | 0.67× | 15.9 MiB / 15.9 MiB | 0.94× | 20302 | n/a |
|  | aube | 5/5 | 7 / 8 ms | 0.86× | 22.0 MiB / 23.7 MiB | 0.68× | 20807 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 498 / 561 ms<br>body 493 / 545 ms | 2 / 2 | 0.0 ms / 379.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.2 ×3 |
| First install, ever | lpm-stable | pipeline 835 / 892 ms<br>body 801 / 855 ms | 2 / 2 | 0.0 ms / 830.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.2 ×3 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 178 / 408 ms<br>body 665 / 824 ms | 2 / 2 | 2.0 ms / 197.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.2 ×3 |
| CI without a cache | lpm-stable | pipeline 683 / 743 ms<br>body 645 / 702 ms | 2 / 2 | 5.0 ms / 657.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.2 ×3 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
