# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Explicit min-release-age override: 7d (604800s; LPM policy: strict). Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Min release age: 7d (604800s; LPM policy: strict)
- Manager order: random per comparison group and reversed in the next sample, seed `39500b8b7a98873c8de413baca6ad6d8` (shuffle-reverse-pairs-v1)
- Fixture SHA-256: `5e8b03af750f844f72ee443169b7a427e7cb87df15904bfe478ac661877e1fa8` (tree `5a84cd680607aa7608e04144d1fb295f702c96e8e13cdd97d690a6f24decd365`)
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
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 1627 / 1750 ms | 1.00× | 179.6 MiB / 184.2 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 2111 / 3079 ms | 0.77× | 311.0 MiB / 318.4 MiB | 0.58× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 1436 / 1541 ms | 1.13× | 364.9 MiB / 374.9 MiB | 0.49× | 24460 | n/a |
|  | pnpm | 5/5 | 2312 / 2457 ms | 0.70× | 982.7 MiB / 1021.5 MiB | 0.18× | 27150 | n/a |
|  | pnpm13 | 5/5 | 2395 / 3050 ms | 0.68× | 1081.5 MiB / 1164.9 MiB | 0.17× | 570 | n/a |
|  | npm | 5/5 | 26136 / 27159 ms | 0.06× | 629.3 MiB / 634.5 MiB | 0.29× | 24246 | n/a |
|  | nub | 5/5 | 7796 / 9110 ms | 0.21× | 1007.1 MiB / 1068.8 MiB | 0.18× | 26759 | n/a |
|  | deno | 5/5 | 3206 / 3367 ms | 0.51× | 649.9 MiB / 690.1 MiB | 0.28× | 26812 | n/a |
|  | upm | 5/5 | 4287 / 4794 ms | 0.38× | 1000.3 MiB / 1025.0 MiB | 0.18× | 26906 | n/a |
|  | yarn | 5/5 | 2482 / 2568 ms | 0.66× | 1043.5 MiB / 1069.2 MiB | 0.17× | 24506 | n/a |
|  | aube | 5/5 | 1233 / 1633 ms | 1.32× | 917.7 MiB / 931.5 MiB | 0.20× | 26757 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 217 / 260 ms | 1.00× | 96.0 MiB / 101.5 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 238 / 247 ms | 0.91× | 174.1 MiB / 174.8 MiB | 0.55× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 122 / 128 ms | 1.78× | 111.5 MiB / 111.6 MiB | 0.86× | 24460 | n/a |
|  | pnpm | 5/5 | 493 / 494 ms | 0.44× | 773.9 MiB / 808.2 MiB | 0.12× | 27150 | n/a |
|  | pnpm13 | 5/5 | 397 / 429 ms | 0.55× | 829.7 MiB / 866.4 MiB | 0.12× | 570 | n/a |
|  | npm | 5/5 | 12088 / 12349 ms | 0.02× | 1034.8 MiB / 1042.4 MiB | 0.09× | 24246 | n/a |
|  | nub | 5/5 | 3295 / 7918 ms | 0.07× | 1188.4 MiB / 1232.1 MiB | 0.08× | 26759 | n/a |
|  | deno | 5/5 | 456 / 464 ms | 0.48× | 364.1 MiB / 365.7 MiB | 0.26× | 26812 | n/a |
|  | upm | 5/5 | 587 / 627 ms | 0.37× | 212.2 MiB / 217.0 MiB | 0.45× | 26906 | n/a |
|  | yarn | 5/5 | 979 / 992 ms | 0.22× | 378.6 MiB / 380.8 MiB | 0.25× | 24506 | n/a |
|  | aube | 5/5 | 405 / 413 ms | 0.54× | 561.8 MiB / 567.8 MiB | 0.17× | 26757 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 449 / 465 ms | 1.00× | 155.6 MiB / 156.6 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 692 / 826 ms | 0.65× | 176.9 MiB / 178.2 MiB | 0.88× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 411 / 526 ms | 1.09× | 133.2 MiB / 133.4 MiB | 1.17× | 24460 | n/a |
|  | pnpm | 5/5 | 497 / 505 ms | 0.90× | 825.9 MiB / 902.2 MiB | 0.19× | 27150 | n/a |
|  | pnpm13 | 5/5 | 406 / 414 ms | 1.11× | 828.7 MiB / 872.2 MiB | 0.19× | 570 | n/a |
|  | npm | 5/5 | 17407 / 18268 ms | 0.03× | 1032.6 MiB / 1035.7 MiB | 0.15× | 24246 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 569 / 666 ms | 1.00× | 157.1 MiB / 158.1 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 640 / 683 ms | 0.89× | 177.9 MiB / 180.2 MiB | 0.88× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 429 / 471 ms | 1.33× | 130.7 MiB / 133.0 MiB | 1.20× | 24460 | n/a |
|  | pnpm | 5/5 | 638 / 698 ms | 0.89× | 668.1 MiB / 737.1 MiB | 0.24× | 27150 | n/a |
|  | pnpm13 | 5/5 | 562 / 599 ms | 1.01× | 730.8 MiB / 800.9 MiB | 0.22× | 570 | n/a |
|  | npm | 5/5 | 17775 / 18041 ms | 0.03× | 1037.7 MiB / 1044.8 MiB | 0.15× | 24246 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 757 / 789 ms | 1.00× | 77.5 MiB / 78.8 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 846 / 867 ms | 0.89× | 101.9 MiB / 105.5 MiB | 0.76× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 492 / 515 ms | 1.54× | 59.9 MiB / 69.5 MiB | 1.29× | 24460 | n/a |
|  | pnpm | 5/5 | 2509 / 2620 ms | 0.30× | 783.5 MiB / 881.1 MiB | 0.10× | 27150 | n/a |
|  | pnpm13 | 5/5 | 2687 / 2754 ms | 0.28× | 757.2 MiB / 812.2 MiB | 0.10× | 570 | n/a |
|  | npm | 5/5 | 10380 / 10474 ms | 0.07× | 605.4 MiB / 607.4 MiB | 0.13× | 24246 | n/a |
|  | nub | 5/5 | 1173 / 1182 ms | 0.65× | 1644.0 MiB / 1722.0 MiB | 0.05× | 26759 | n/a |
|  | deno | 5/5 | 1573 / 1645 ms | 0.48× | 207.3 MiB / 228.9 MiB | 0.37× | 26812 | n/a |
|  | upm | 5/5 | 1926 / 1942 ms | 0.39× | 405.0 MiB / 454.1 MiB | 0.19× | 26906 | n/a |
|  | yarn | 5/5 | 895 / 1010 ms | 0.85× | 330.8 MiB / 333.9 MiB | 0.23× | 24506 | n/a |
|  | aube | 5/5 | 641 / 674 ms | 1.18× | 350.8 MiB / 366.7 MiB | 0.22× | 26682 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 104 / 117 ms | 1.00× | 37.8 MiB / 37.9 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 116 / 124 ms | 0.90× | 47.1 MiB / 47.2 MiB | 0.80× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 82 / 86 ms | 1.27× | 22.2 MiB / 22.3 MiB | 1.70× | 24460 | n/a |
|  | pnpm | 5/5 | 262 / 283 ms | 0.40× | 199.3 MiB / 207.3 MiB | 0.19× | 27150 | n/a |
|  | pnpm13 | 5/5 | 97 / 99 ms | 1.07× | 179.9 MiB / 186.2 MiB | 0.21× | 570 | n/a |
|  | npm | 5/5 | 5632 / 5895 ms | 0.02× | 887.0 MiB / 887.8 MiB | 0.04× | 24246 | n/a |
|  | nub | 5/5 | 250 / 253 ms | 0.42× | 145.6 MiB / 159.6 MiB | 0.26× | 26759 | n/a |
|  | deno | 5/5 | 204 / 227 ms | 0.51× | 35.4 MiB / 35.7 MiB | 1.07× | 26812 | n/a |
|  | upm | 5/5 | 336 / 351 ms | 0.31× | 110.6 MiB / 112.4 MiB | 0.34× | 26906 | n/a |
|  | yarn | 5/5 | 342 / 346 ms | 0.30× | 132.9 MiB / 139.3 MiB | 0.28× | 24506 | n/a |
|  | aube | 5/5 | 196 / 211 ms | 0.53× | 109.9 MiB / 122.0 MiB | 0.34× | 26682 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 7 / 7 ms | 1.00× | 14.6 MiB / 14.6 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 7 ms | 1.00× | 16.6 MiB / 16.6 MiB | 0.88× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 18 / 20 ms | 0.39× | 20.6 MiB / 20.6 MiB | 0.71× | 24460 | n/a |
|  | pnpm | 5/5 | 15 / 15 ms | 0.47× | 37.6 MiB / 37.8 MiB | 0.39× | 27150 | n/a |
|  | pnpm13 | 5/5 | 2197 / 2332 ms | 0.00× | 504.3 MiB / 514.7 MiB | 0.03× | 570 | n/a |
|  | npm | 5/5 | 4979 / 5073 ms | 0.00× | 412.5 MiB / 453.9 MiB | 0.04× | 24246 | n/a |
|  | nub | 5/5 | 24 / 24 ms | 0.29× | 37.4 MiB / 37.5 MiB | 0.39× | 26759 | n/a |
|  | deno | 5/5 | 134 / 173 ms | 0.05× | 37.8 MiB / 37.9 MiB | 0.39× | 26812 | n/a |
|  | upm | 5/5 | 39 / 40 ms | 0.18× | 52.1 MiB / 52.2 MiB | 0.28× | 26906 | n/a |
|  | yarn | 5/5 | 734 / 1497 ms | 0.01× | 319.1 MiB / 364.9 MiB | 0.05× | 24506 | n/a |
|  | aube | 5/5 | 10 / 12 ms | 0.70× | 26.1 MiB / 26.3 MiB | 0.56× | 26757 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 7 / 7 ms | 1.00× | 14.6 MiB / 14.6 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 7 ms | 1.00× | 16.6 MiB / 16.6 MiB | 0.88× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 17 / 17 ms | 0.41× | 20.7 MiB / 20.7 MiB | 0.71× | 24460 | n/a |
|  | pnpm | 5/5 | 14 / 15 ms | 0.50× | 37.6 MiB / 37.8 MiB | 0.39× | 27150 | n/a |
|  | pnpm13 | 5/5 | 98 / 101 ms | 0.07× | 201.3 MiB / 205.2 MiB | 0.07× | 570 | n/a |
|  | npm | 5/5 | 1431 / 1457 ms | 0.00× | 481.3 MiB / 490.5 MiB | 0.03× | 24246 | n/a |
|  | nub | 5/5 | 23 / 23 ms | 0.30× | 37.5 MiB / 37.5 MiB | 0.39× | 26759 | n/a |
|  | deno | 5/5 | 32 / 33 ms | 0.22× | 32.0 MiB / 32.1 MiB | 0.46× | 26812 | n/a |
|  | upm | 5/5 | 39 / 39 ms | 0.18× | 52.2 MiB / 52.4 MiB | 0.28× | 26906 | n/a |
|  | yarn | 5/5 | 17 / 18 ms | 0.41× | 25.4 MiB / 25.5 MiB | 0.57× | 24506 | n/a |
|  | aube | 5/5 | 9 / 10 ms | 0.78× | 24.3 MiB / 26.3 MiB | 0.60× | 26757 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 0 / 6 ms<br>body 2 / 2 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 0.1 MiB / 0.1 MiB (1.00×) | none ×2, @pkgjs/parseargs@0.11.0 ×1 |
| First install, ever | lpm-stable | pipeline 16 / 118 ms<br>body 39.5 / 64 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 5.6 MiB / 5.6 MiB (1.00×) | none ×1, @esbuild/linux-arm64@0.25.12 ×1, @rollup/rollup-linux-arm64-gnu@4.71.1 ×1 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 0 / 56 ms<br>body 178 / 180 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 27.3 MiB / 27.3 MiB (1.00×) | @storybook/core@8.6.19 ×1, lucide-react@0.469.0 ×2 |
| CI without a cache | lpm-stable | pipeline 67 / 101 ms<br>body 170 / 187 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 27.3 MiB / 27.3 MiB (1.00×) | lucide-react@0.469.0 ×3 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
