# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Product security and release-age defaults. Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Manager order: random per comparison group and reversed in the next sample, seed `8faf729e22a8e2423ff25652edb1e358` (shuffle-reverse-pairs-v1)
- Fixture SHA-256: `5e8b03af750f844f72ee443169b7a427e7cb87df15904bfe478ac661877e1fa8` (tree `5a84cd680607aa7608e04144d1fb295f702c96e8e13cdd97d690a6f24decd365`)
- lpm: lpm 0.91.0-nightly.20261225.321.dd2c1a7 (`30c9572bce8503776055b60d5a4889526b4f7e5c723e0a895ad205e0ddb889dc`)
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
- Host: unknown, 15941.4 MiB RAM, linux-arm64, filesystem ext4
- Timing: scored wall/RSS samples omit timing instrumentation; separate LPM-only diagnostics use --timing with trace detail
- Scripts: install scripts disabled for every manager (LPM --policy=deny + staged project install lifecycle scripts stripped)

| Scenario | Manager | Successes / attempts | Wall median / p95 | LPM/manager wall | RSS median / p95 | LPM/manager RSS | node_modules entries (median) | LPM resolve / fetch / link median |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 1051 / 1122 ms | 1.00× | 193.1 MiB / 204.3 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1707 / 1827 ms | 0.62× | 190.7 MiB / 198.4 MiB | 1.01× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 944 / 1071 ms | 1.11× | 236.0 MiB / 245.9 MiB | 0.82× | 24479 | n/a |
|  | pnpm | 5/5 | 1915 / 2131 ms | 0.55× | 936.8 MiB / 946.2 MiB | 0.21× | 27170 | n/a |
|  | pnpm13 | 5/5 | 2021 / 2276 ms | 0.52× | 985.5 MiB / 989.8 MiB | 0.20× | 570 | n/a |
|  | npm | 5/5 | 25653 / 25815 ms | 0.04× | 589.1 MiB / 611.9 MiB | 0.33× | 24265 | n/a |
|  | nub | 5/5 | 3961 / 4407 ms | 0.27× | 1994.7 MiB / 2115.1 MiB | 0.10× | 26779 | n/a |
|  | deno | 5/5 | 2654 / 2952 ms | 0.40× | 578.8 MiB / 600.5 MiB | 0.33× | 26832 | n/a |
|  | vlt | 5/5 | 6786 / 6901 ms | 0.15× | 962.6 MiB / 1012.2 MiB | 0.20× | 27083 | n/a |
|  | upm | 5/5 | 3394 / 15882 ms | 0.31× | 848.5 MiB / 922.6 MiB | 0.23× | 26926 | n/a |
|  | yarn | 5/5 | 2520 / 2598 ms | 0.42× | 1011.1 MiB / 1104.5 MiB | 0.19× | 24534 | n/a |
|  | aube | 5/5 | 1864 / 11770 ms | 0.56× | 1468.2 MiB / 1500.2 MiB | 0.13× | 26777 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 131 / 140 ms | 1.00× | 63.6 MiB / 64.5 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 216 / 351 ms | 0.61× | 96.3 MiB / 100.0 MiB | 0.66× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 122 / 123 ms | 1.07× | 112.5 MiB / 112.6 MiB | 0.57× | 24479 | n/a |
|  | pnpm | 5/5 | 455 / 465 ms | 0.29× | 670.2 MiB / 698.4 MiB | 0.09× | 27170 | n/a |
|  | pnpm13 | 5/5 | 354 / 485 ms | 0.37× | 753.3 MiB / 778.5 MiB | 0.08× | 570 | n/a |
|  | npm | 5/5 | 11899 / 12110 ms | 0.01× | 765.0 MiB / 767.2 MiB | 0.08× | 24265 | n/a |
|  | nub | 5/5 | 1780 / 2415 ms | 0.07× | 948.9 MiB / 959.0 MiB | 0.07× | 26779 | n/a |
|  | deno | 5/5 | 414 / 421 ms | 0.32× | 339.2 MiB / 339.9 MiB | 0.19× | 26832 | n/a |
|  | vlt | 5/5 | 1110 / 1149 ms | 0.12× | 211.1 MiB / 211.9 MiB | 0.30× | 27083 | n/a |
|  | upm | 5/5 | 533 / 557 ms | 0.25× | 201.2 MiB / 205.5 MiB | 0.32× | 26926 | n/a |
|  | yarn | 5/5 | 962 / 985 ms | 0.14× | 385.6 MiB / 388.0 MiB | 0.16× | 24534 | n/a |
|  | aube | 5/5 | 576 / 587 ms | 0.23× | 904.2 MiB / 924.1 MiB | 0.07× | 26777 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 313 / 12109 ms | 1.00× | 105.5 MiB / 116.8 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 633 / 15822 ms | 0.49× | 107.8 MiB / 110.0 MiB | 0.98× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 396 / 485 ms | 0.79× | 137.6 MiB / 139.5 MiB | 0.77× | 24479 | n/a |
|  | pnpm | 5/5 | 454 / 473 ms | 0.69× | 708.2 MiB / 770.3 MiB | 0.15× | 27170 | n/a |
|  | pnpm13 | 5/5 | 352 / 366 ms | 0.89× | 755.7 MiB / 828.2 MiB | 0.14× | 570 | n/a |
|  | npm | 5/5 | 16929 / 17777 ms | 0.02× | 756.7 MiB / 759.9 MiB | 0.14× | 24265 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 315 / 478 ms | 1.00× | 104.5 MiB / 106.2 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 589 / 640 ms | 0.53× | 107.2 MiB / 122.8 MiB | 0.97× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 436 / 504 ms | 0.72× | 137.0 MiB / 141.4 MiB | 0.76× | 24479 | n/a |
|  | pnpm | 5/5 | 602 / 607 ms | 0.52× | 602.0 MiB / 629.6 MiB | 0.17× | 27170 | n/a |
|  | pnpm13 | 5/5 | 511 / 536 ms | 0.62× | 647.0 MiB / 678.9 MiB | 0.16× | 570 | n/a |
|  | npm | 5/5 | 17005 / 17660 ms | 0.02× | 757.8 MiB / 761.6 MiB | 0.14× | 24265 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 596 / 689 ms | 1.00× | 97.0 MiB / 116.3 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 834 / 5235 ms | 0.71× | 100.1 MiB / 103.1 MiB | 0.97× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 452 / 461 ms | 1.32× | 62.1 MiB / 66.9 MiB | 1.56× | 24479 | n/a |
|  | pnpm | 5/5 | 1243 / 1355 ms | 0.48× | 713.9 MiB / 759.0 MiB | 0.14× | 27170 | n/a |
|  | pnpm13 | 5/5 | 1322 / 1387 ms | 0.45× | 748.9 MiB / 763.3 MiB | 0.13× | 570 | n/a |
|  | npm | 5/5 | 9901 / 10140 ms | 0.06× | 445.3 MiB / 453.3 MiB | 0.22× | 24265 | n/a |
|  | nub | 5/5 | 1147 / 1223 ms | 0.52× | 1686.0 MiB / 1700.9 MiB | 0.06× | 26779 | n/a |
|  | deno | 5/5 | 1687 / 1928 ms | 0.35× | 198.0 MiB / 241.5 MiB | 0.49× | 26832 | n/a |
|  | vlt | 5/5 | 1826 / 1947 ms | 0.33× | 437.0 MiB / 448.9 MiB | 0.22× | 27083 | n/a |
|  | upm | 5/5 | 1957 / 2037 ms | 0.30× | 434.9 MiB / 442.2 MiB | 0.22× | 26926 | n/a |
|  | yarn | 5/5 | 930 / 1034 ms | 0.64× | 322.4 MiB / 338.7 MiB | 0.30× | 24534 | n/a |
|  | aube | 5/5 | 663 / 728 ms | 0.90× | 346.7 MiB / 360.8 MiB | 0.28× | 26702 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 66 / 67 ms | 1.00× | 34.0 MiB / 34.0 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 147 / 161 ms | 0.45× | 46.6 MiB / 47.3 MiB | 0.73× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 83 / 87 ms | 0.80× | 22.0 MiB / 22.3 MiB | 1.54× | 24479 | n/a |
|  | pnpm | 5/5 | 271 / 291 ms | 0.24× | 201.3 MiB / 205.3 MiB | 0.17× | 27170 | n/a |
|  | pnpm13 | 5/5 | 100 / 105 ms | 0.66× | 180.0 MiB / 194.2 MiB | 0.19× | 570 | n/a |
|  | npm | 5/5 | 5387 / 5681 ms | 0.01× | 621.3 MiB / 627.0 MiB | 0.05× | 24265 | n/a |
|  | nub | 5/5 | 258 / 296 ms | 0.26× | 155.5 MiB / 161.5 MiB | 0.22× | 26779 | n/a |
|  | deno | 5/5 | 226 / 247 ms | 0.29× | 35.3 MiB / 35.5 MiB | 0.96× | 26832 | n/a |
|  | vlt | 5/5 | 803 / 835 ms | 0.08× | 149.9 MiB / 152.4 MiB | 0.23× | 27083 | n/a |
|  | upm | 5/5 | 342 / 346 ms | 0.19× | 110.9 MiB / 112.0 MiB | 0.31× | 26926 | n/a |
|  | yarn | 5/5 | 346 / 361 ms | 0.19× | 124.7 MiB / 127.0 MiB | 0.27× | 24534 | n/a |
|  | aube | 5/5 | 204 / 211 ms | 0.32× | 105.9 MiB / 108.0 MiB | 0.32× | 26702 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 7 / 7 ms | 1.00× | 14.7 MiB / 14.7 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 7 ms | 1.00× | 16.0 MiB / 16.0 MiB | 0.92× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 17 / 17 ms | 0.41× | 20.7 MiB / 20.7 MiB | 0.71× | 24479 | n/a |
|  | pnpm | 5/5 | 15 / 16 ms | 0.47× | 37.5 MiB / 37.6 MiB | 0.39× | 27170 | n/a |
|  | pnpm13 | 5/5 | 1531 / 1619 ms | 0.00× | 403.3 MiB / 423.7 MiB | 0.04× | 570 | n/a |
|  | npm | 5/5 | 4069 / 4129 ms | 0.00× | 264.1 MiB / 264.6 MiB | 0.06× | 24265 | n/a |
|  | nub | 5/5 | 24 / 29 ms | 0.29× | 37.2 MiB / 37.3 MiB | 0.40× | 26779 | n/a |
|  | deno | 5/5 | 132 / 183 ms | 0.05× | 37.6 MiB / 38.0 MiB | 0.39× | 26832 | n/a |
|  | vlt | 5/5 | 251 / 258 ms | 0.03× | 96.8 MiB / 97.8 MiB | 0.15× | 27083 | n/a |
|  | upm | 5/5 | 39 / 39 ms | 0.18× | 52.1 MiB / 52.5 MiB | 0.28× | 26926 | n/a |
|  | yarn | 5/5 | 737 / 796 ms | 0.01× | 326.9 MiB / 354.5 MiB | 0.05× | 24534 | n/a |
|  | aube | 5/5 | 9 / 12 ms | 0.78× | 26.2 MiB / 26.3 MiB | 0.56× | 26777 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 7 / 7 ms | 1.00× | 14.7 MiB / 14.7 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 7 ms | 1.00× | 16.0 MiB / 16.0 MiB | 0.92× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 16 / 19 ms | 0.44× | 20.7 MiB / 20.8 MiB | 0.71× | 24479 | n/a |
|  | pnpm | 5/5 | 15 / 17 ms | 0.47× | 37.6 MiB / 37.7 MiB | 0.39× | 27170 | n/a |
|  | pnpm13 | 5/5 | 102 / 104 ms | 0.07× | 199.3 MiB / 205.1 MiB | 0.07× | 570 | n/a |
|  | npm | 5/5 | 1132 / 1146 ms | 0.01× | 222.0 MiB / 224.8 MiB | 0.07× | 24265 | n/a |
|  | nub | 5/5 | 23 / 24 ms | 0.30× | 37.2 MiB / 37.3 MiB | 0.40× | 26779 | n/a |
|  | deno | 5/5 | 31 / 35 ms | 0.23× | 31.8 MiB / 31.8 MiB | 0.46× | 26832 | n/a |
|  | vlt | 5/5 | 253 / 256 ms | 0.03× | 96.8 MiB / 97.3 MiB | 0.15× | 27083 | n/a |
|  | upm | 5/5 | 40 / 41 ms | 0.17× | 52.0 MiB / 52.1 MiB | 0.28× | 26926 | n/a |
|  | yarn | 5/5 | 17 / 18 ms | 0.41× | 25.4 MiB / 25.5 MiB | 0.58× | 24534 | n/a |
|  | aube | 5/5 | 10 / 10 ms | 0.70× | 26.2 MiB / 26.2 MiB | 0.56× | 26777 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 64 / 68 ms<br>body 54 / 66 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 9.3 MiB / 9.3 MiB (1.00×) | @esbuild/linux-arm64@0.25.12 ×3 |
| First install, ever | lpm-stable | pipeline 55 / 60 ms<br>body 54 / 57 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 9.3 MiB / 9.3 MiB (1.00×) | @esbuild/linux-arm64@0.21.5 ×1, @esbuild/linux-arm64@0.25.12 ×2 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 0 / 0 ms<br>body 156 / 158 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 27.3 MiB / 27.3 MiB (1.00×) | lucide-react@0.469.0 ×3 |
| CI without a cache | lpm-stable | pipeline 0 / 61 ms<br>body 165 / 172 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 27.3 MiB / 27.3 MiB (1.00×) | lucide-react@0.469.0 ×3 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
