# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Product security and release-age defaults. Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Manager order: random per comparison group and reversed in the next sample, seed `ec9b0a56fea0b7317a473106cd50d0c1` (shuffle-reverse-pairs-v1)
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
- vlt: 1.10.1 (`d7af940e3d1cb87fb6843b21220e6d5e8243a752c6c1f07176c88c3912f11b35`)
- upm: 1.5.1 (`99f34e8e9ef7cde27d7c82fd7f741f91856f92e0a6b576cfd764ede56d9c6dea`)
- yarn: 6.0.0-rc.25 (`2721bdc55d46879c2d691655f703a6de41067430351c592c3ae59c8ec0e6c6d8`)
- aube: 2.13.0 linux-arm64 (2026-12-20) (`7b32fe235e7ba2201765c779d4d9c7a5cb7442378250dd29f44279d56d54680c`)
- Host: unknown, 15941.4 MiB RAM, linux-arm64, filesystem ext4
- Timing: scored wall/RSS samples omit timing instrumentation; separate LPM-only diagnostics use --timing with trace detail
- Scripts: install scripts disabled for every manager (LPM --policy=deny + staged project install lifecycle scripts stripped)

| Scenario | Manager | Successes / attempts | Wall median / p95 | LPM/manager wall | RSS median / p95 | LPM/manager RSS | node_modules entries (median) | LPM resolve / fetch / link median |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 1553 / 1900 ms | 1.00× | 159.9 MiB / 167.7 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1839 / 2742 ms | 0.84× | 188.5 MiB / 197.0 MiB | 0.85× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 1013 / 1082 ms | 1.53× | 235.4 MiB / 255.7 MiB | 0.68× | 24479 | n/a |
|  | pnpm | 5/5 | 2287 / 2402 ms | 0.68× | 930.3 MiB / 941.9 MiB | 0.17× | 27170 | n/a |
|  | pnpm13 | 5/5 | 2261 / 2471 ms | 0.69× | 999.1 MiB / 1077.3 MiB | 0.16× | 570 | n/a |
|  | npm | 5/5 | 27178 / 30934 ms | 0.06× | 545.2 MiB / 589.6 MiB | 0.29× | 24265 | n/a |
|  | nub | 5/5 | 8296 / 10504 ms | 0.19× | 1018.9 MiB / 1101.0 MiB | 0.16× | 26779 | n/a |
|  | deno | 5/5 | 2735 / 3109 ms | 0.57× | 624.3 MiB / 705.6 MiB | 0.26× | 26832 | n/a |
|  | vlt | 5/5 | 6968 / 7453 ms | 0.22× | 1004.8 MiB / 1029.5 MiB | 0.16× | 27083 | n/a |
|  | upm | 5/5 | 4354 / 5205 ms | 0.36× | 943.0 MiB / 959.9 MiB | 0.17× | 26926 | n/a |
|  | yarn | 5/5 | 2710 / 2759 ms | 0.57× | 1035.9 MiB / 1070.6 MiB | 0.15× | 24534 | n/a |
|  | aube | 5/5 | 1994 / 12097 ms | 0.78× | 1443.6 MiB / 1489.2 MiB | 0.11× | 26777 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 237 / 1490 ms | 1.00× | 68.5 MiB / 93.8 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 232 / 237 ms | 1.02× | 96.9 MiB / 97.9 MiB | 0.71× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 129 / 130 ms | 1.84× | 111.1 MiB / 111.2 MiB | 0.62× | 24479 | n/a |
|  | pnpm | 5/5 | 485 / 502 ms | 0.49× | 694.4 MiB / 734.5 MiB | 0.10× | 27170 | n/a |
|  | pnpm13 | 5/5 | 382 / 396 ms | 0.62× | 781.8 MiB / 792.2 MiB | 0.09× | 570 | n/a |
|  | npm | 5/5 | 12907 / 12959 ms | 0.02× | 729.8 MiB / 754.0 MiB | 0.09× | 24265 | n/a |
|  | nub | 5/5 | 2698 / 5793 ms | 0.09× | 1132.2 MiB / 1158.0 MiB | 0.06× | 26779 | n/a |
|  | deno | 5/5 | 451 / 459 ms | 0.53× | 349.9 MiB / 351.1 MiB | 0.20× | 26832 | n/a |
|  | vlt | 5/5 | 1215 / 1285 ms | 0.20× | 211.4 MiB / 212.1 MiB | 0.32× | 27083 | n/a |
|  | upm | 5/5 | 602 / 621 ms | 0.39× | 214.7 MiB / 216.4 MiB | 0.32× | 26926 | n/a |
|  | yarn | 5/5 | 1005 / 1012 ms | 0.24× | 378.0 MiB / 392.6 MiB | 0.18× | 24534 | n/a |
|  | aube | 5/5 | 602 / 640 ms | 0.39× | 887.4 MiB / 905.4 MiB | 0.08× | 26777 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 505 / 599 ms | 1.00× | 113.6 MiB / 140.3 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 623 / 789 ms | 0.81× | 104.7 MiB / 114.0 MiB | 1.08× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 443 / 530 ms | 1.14× | 136.4 MiB / 140.4 MiB | 0.83× | 24479 | n/a |
|  | pnpm | 5/5 | 482 / 493 ms | 1.05× | 727.7 MiB / 777.8 MiB | 0.16× | 27170 | n/a |
|  | pnpm13 | 5/5 | 393 / 403 ms | 1.28× | 755.9 MiB / 816.4 MiB | 0.15× | 570 | n/a |
|  | npm | 5/5 | 18415 / 18933 ms | 0.03× | 764.5 MiB / 767.6 MiB | 0.15× | 24265 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 393 / 627 ms | 1.00× | 113.3 MiB / 136.0 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 624 / 752 ms | 0.63× | 104.5 MiB / 123.4 MiB | 1.08× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 442 / 593 ms | 0.89× | 138.0 MiB / 143.4 MiB | 0.82× | 24479 | n/a |
|  | pnpm | 5/5 | 690 / 718 ms | 0.57× | 629.3 MiB / 654.5 MiB | 0.18× | 27170 | n/a |
|  | pnpm13 | 5/5 | 559 / 580 ms | 0.70× | 656.1 MiB / 701.4 MiB | 0.17× | 570 | n/a |
|  | npm | 5/5 | 18625 / 19131 ms | 0.02× | 762.3 MiB / 765.1 MiB | 0.15× | 24265 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 818 / 853 ms | 1.00× | 77.4 MiB / 80.3 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 870 / 888 ms | 0.94× | 100.3 MiB / 101.1 MiB | 0.77× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 476 / 2747 ms | 1.72× | 62.3 MiB / 64.8 MiB | 1.24× | 24479 | n/a |
|  | pnpm | 5/5 | 1952 / 2054 ms | 0.42× | 796.5 MiB / 824.9 MiB | 0.10× | 27170 | n/a |
|  | pnpm13 | 5/5 | 2005 / 2042 ms | 0.41× | 754.7 MiB / 833.9 MiB | 0.10× | 570 | n/a |
|  | npm | 5/5 | 10511 / 10674 ms | 0.08× | 458.4 MiB / 460.0 MiB | 0.17× | 24265 | n/a |
|  | nub | 5/5 | 1199 / 1227 ms | 0.68× | 1668.0 MiB / 1673.9 MiB | 0.05× | 26779 | n/a |
|  | deno | 5/5 | 1635 / 1704 ms | 0.50× | 199.6 MiB / 206.5 MiB | 0.39× | 26832 | n/a |
|  | vlt | 5/5 | 1931 / 2059 ms | 0.42× | 442.1 MiB / 461.2 MiB | 0.18× | 27083 | n/a |
|  | upm | 5/5 | 2058 / 2131 ms | 0.40× | 412.5 MiB / 433.8 MiB | 0.19× | 26926 | n/a |
|  | yarn | 5/5 | 964 / 1100 ms | 0.85× | 305.5 MiB / 359.5 MiB | 0.25× | 24534 | n/a |
|  | aube | 5/5 | 681 / 698 ms | 1.20× | 352.7 MiB / 366.7 MiB | 0.22× | 26702 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 147 / 156 ms | 1.00× | 37.8 MiB / 37.9 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 159 / 161 ms | 0.92× | 46.6 MiB / 47.6 MiB | 0.81× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 86 / 91 ms | 1.71× | 22.2 MiB / 22.3 MiB | 1.70× | 24479 | n/a |
|  | pnpm | 5/5 | 276 / 292 ms | 0.53× | 199.3 MiB / 205.3 MiB | 0.19× | 27170 | n/a |
|  | pnpm13 | 5/5 | 102 / 105 ms | 1.44× | 180.1 MiB / 186.1 MiB | 0.21× | 570 | n/a |
|  | npm | 5/5 | 5825 / 5856 ms | 0.03× | 617.4 MiB / 628.7 MiB | 0.06× | 24265 | n/a |
|  | nub | 5/5 | 258 / 263 ms | 0.57× | 147.6 MiB / 167.5 MiB | 0.26× | 26779 | n/a |
|  | deno | 5/5 | 231 / 232 ms | 0.64× | 35.3 MiB / 35.5 MiB | 1.07× | 26832 | n/a |
|  | vlt | 5/5 | 833 / 886 ms | 0.18× | 150.3 MiB / 153.0 MiB | 0.25× | 27083 | n/a |
|  | upm | 5/5 | 358 / 383 ms | 0.41× | 111.4 MiB / 112.6 MiB | 0.34× | 26926 | n/a |
|  | yarn | 5/5 | 359 / 365 ms | 0.41× | 132.7 MiB / 139.8 MiB | 0.28× | 24534 | n/a |
|  | aube | 5/5 | 211 / 219 ms | 0.70× | 118.1 MiB / 121.9 MiB | 0.32× | 26702 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 7 / 7 ms | 1.00× | 14.3 MiB / 14.3 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 7 ms | 1.00× | 16.0 MiB / 16.0 MiB | 0.89× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 18 / 19 ms | 0.39× | 20.6 MiB / 20.7 MiB | 0.69× | 24479 | n/a |
|  | pnpm | 5/5 | 15 / 16 ms | 0.47× | 37.6 MiB / 37.6 MiB | 0.38× | 27170 | n/a |
|  | pnpm13 | 5/5 | 1927 / 2089 ms | 0.00× | 479.6 MiB / 499.7 MiB | 0.03× | 570 | n/a |
|  | npm | 5/5 | 4309 / 4350 ms | 0.00× | 264.6 MiB / 273.4 MiB | 0.05× | 24265 | n/a |
|  | nub | 5/5 | 24 / 26 ms | 0.29× | 37.4 MiB / 37.5 MiB | 0.38× | 26779 | n/a |
|  | deno | 5/5 | 141 / 151 ms | 0.05× | 37.9 MiB / 39.3 MiB | 0.38× | 26832 | n/a |
|  | vlt | 5/5 | 264 / 266 ms | 0.03× | 96.9 MiB / 97.5 MiB | 0.15× | 27083 | n/a |
|  | upm | 5/5 | 41 / 46 ms | 0.17× | 52.3 MiB / 52.4 MiB | 0.27× | 26926 | n/a |
|  | yarn | 5/5 | 812 / 932 ms | 0.01× | 314.1 MiB / 360.1 MiB | 0.05× | 24534 | n/a |
|  | aube | 5/5 | 9 / 10 ms | 0.78× | 24.4 MiB / 26.2 MiB | 0.59× | 26777 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 7 / 7 ms | 1.00× | 14.3 MiB / 14.3 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 7 ms | 1.00× | 16.0 MiB / 16.0 MiB | 0.89× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 17 / 21 ms | 0.41× | 20.6 MiB / 20.7 MiB | 0.69× | 24479 | n/a |
|  | pnpm | 5/5 | 15 / 16 ms | 0.47× | 37.7 MiB / 37.7 MiB | 0.38× | 27170 | n/a |
|  | pnpm13 | 5/5 | 105 / 108 ms | 0.07× | 199.2 MiB / 205.1 MiB | 0.07× | 570 | n/a |
|  | npm | 5/5 | 1233 / 1267 ms | 0.01× | 221.0 MiB / 223.3 MiB | 0.06× | 24265 | n/a |
|  | nub | 5/5 | 25 / 26 ms | 0.28× | 37.3 MiB / 37.4 MiB | 0.38× | 26779 | n/a |
|  | deno | 5/5 | 33 / 35 ms | 0.21× | 31.9 MiB / 32.0 MiB | 0.45× | 26832 | n/a |
|  | vlt | 5/5 | 262 / 270 ms | 0.03× | 97.4 MiB / 98.3 MiB | 0.15× | 27083 | n/a |
|  | upm | 5/5 | 42 / 42 ms | 0.17× | 52.2 MiB / 52.3 MiB | 0.27× | 26926 | n/a |
|  | yarn | 5/5 | 17 / 18 ms | 0.41× | 25.4 MiB / 25.4 MiB | 0.56× | 24534 | n/a |
|  | aube | 5/5 | 9 / 12 ms | 0.78× | 26.2 MiB / 26.4 MiB | 0.54× | 26777 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 61 / 64 ms<br>body 57 / 62 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 8.6 MiB / 8.6 MiB (1.00×) | @esbuild/linux-arm64@0.21.5 ×3 |
| First install, ever | lpm-stable | pipeline 59 / 91 ms<br>body 52 / 63 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 9.3 MiB / 9.3 MiB (1.00×) | @esbuild/linux-arm64@0.25.12 ×2, @esbuild/linux-arm64@0.21.5 ×1 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 41 / 61 ms<br>body 184 / 197 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 27.3 MiB / 27.3 MiB (1.00×) | lucide-react@0.469.0 ×3 |
| CI without a cache | lpm-stable | pipeline 0 / 0 ms<br>body 160 / 161 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 27.3 MiB / 27.3 MiB (1.00×) | lucide-react@0.469.0 ×3 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
