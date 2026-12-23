# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Explicit min-release-age override: 1d (86400s; LPM policy: strict). Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Min release age: 1d (86400s; LPM policy: strict)
- Manager order: random per comparison group and reversed in the next sample, seed `477e31c3a7772d916edff8dbdd784589` (shuffle-reverse-pairs-v1)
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
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 1738 / 1896 ms | 1.00× | 180.5 MiB / 186.4 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 2165 / 2184 ms | 0.80× | 308.7 MiB / 315.4 MiB | 0.58× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 1432 / 1559 ms | 1.21× | 371.7 MiB / 383.2 MiB | 0.49× | 24479 | n/a |
|  | pnpm | 5/5 | 2100 / 2250 ms | 0.83× | 963.5 MiB / 1008.9 MiB | 0.19× | 27170 | n/a |
|  | pnpm13 | 5/5 | 2221 / 2264 ms | 0.78× | 969.8 MiB / 988.9 MiB | 0.19× | 570 | n/a |
|  | npm | 5/5 | 26109 / 26804 ms | 0.07× | 624.3 MiB / 636.7 MiB | 0.29× | 24265 | n/a |
|  | nub | 5/5 | 7854 / 8982 ms | 0.22× | 1017.6 MiB / 1121.8 MiB | 0.18× | 26779 | n/a |
|  | deno | 5/5 | 2742 / 3083 ms | 0.63× | 622.2 MiB / 649.3 MiB | 0.29× | 26832 | n/a |
|  | upm | 5/5 | 4166 / 4304 ms | 0.42× | 963.1 MiB / 972.7 MiB | 0.19× | 26926 | n/a |
|  | yarn | 5/5 | 2548 / 2669 ms | 0.68× | 1009.1 MiB / 1053.1 MiB | 0.18× | 24534 | n/a |
|  | aube | 5/5 | 1928 / 2083 ms | 0.90× | 1466.5 MiB / 1482.4 MiB | 0.12× | 26777 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 217 / 222 ms | 1.00× | 94.6 MiB / 99.4 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 242 / 247 ms | 0.90× | 172.3 MiB / 174.8 MiB | 0.55× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 124 / 130 ms | 1.75× | 111.5 MiB / 112.4 MiB | 0.85× | 24479 | n/a |
|  | pnpm | 5/5 | 501 / 510 ms | 0.43× | 731.6 MiB / 744.5 MiB | 0.13× | 27170 | n/a |
|  | pnpm13 | 5/5 | 397 / 410 ms | 0.55× | 741.0 MiB / 846.9 MiB | 0.13× | 570 | n/a |
|  | npm | 5/5 | 12457 / 12936 ms | 0.02× | 1030.0 MiB / 1046.2 MiB | 0.09× | 24265 | n/a |
|  | nub | 5/5 | 2794 / 3383 ms | 0.08× | 1125.2 MiB / 1185.0 MiB | 0.08× | 26779 | n/a |
|  | deno | 5/5 | 450 / 458 ms | 0.48× | 351.0 MiB / 352.1 MiB | 0.27× | 26832 | n/a |
|  | upm | 5/5 | 597 / 607 ms | 0.36× | 209.7 MiB / 215.3 MiB | 0.45× | 26926 | n/a |
|  | yarn | 5/5 | 972 / 981 ms | 0.22× | 374.0 MiB / 388.2 MiB | 0.25× | 24534 | n/a |
|  | aube | 5/5 | 558 / 575 ms | 0.39× | 891.1 MiB / 909.3 MiB | 0.11× | 26777 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 455 / 495 ms | 1.00× | 153.8 MiB / 154.8 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 674 / 799 ms | 0.68× | 175.2 MiB / 177.8 MiB | 0.88× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 410 / 454 ms | 1.11× | 132.9 MiB / 134.6 MiB | 1.16× | 24479 | n/a |
|  | pnpm | 5/5 | 494 / 502 ms | 0.92× | 715.6 MiB / 795.2 MiB | 0.21× | 27170 | n/a |
|  | pnpm13 | 5/5 | 387 / 391 ms | 1.18× | 766.6 MiB / 892.2 MiB | 0.20× | 570 | n/a |
|  | npm | 5/5 | 17501 / 18173 ms | 0.03× | 1041.1 MiB / 1044.1 MiB | 0.15× | 24265 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 636 / 684 ms | 1.00× | 154.9 MiB / 155.2 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 712 / 800 ms | 0.89× | 174.1 MiB / 175.8 MiB | 0.89× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 413 / 496 ms | 1.54× | 131.7 MiB / 135.0 MiB | 1.18× | 24479 | n/a |
|  | pnpm | 5/5 | 650 / 708 ms | 0.98× | 614.2 MiB / 627.8 MiB | 0.25× | 27170 | n/a |
|  | pnpm13 | 5/5 | 563 / 622 ms | 1.13× | 676.0 MiB / 776.5 MiB | 0.23× | 570 | n/a |
|  | npm | 5/5 | 17739 / 18110 ms | 0.04× | 1030.8 MiB / 1041.8 MiB | 0.15× | 24265 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 814 / 1542 ms | 1.00× | 78.7 MiB / 81.4 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 870 / 1161 ms | 0.94× | 99.3 MiB / 100.7 MiB | 0.79× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 464 / 474 ms | 1.75× | 62.4 MiB / 68.3 MiB | 1.26× | 24479 | n/a |
|  | pnpm | 5/5 | 1836 / 2219 ms | 0.44× | 755.4 MiB / 773.4 MiB | 0.10× | 27170 | n/a |
|  | pnpm13 | 5/5 | 2013 / 2090 ms | 0.40× | 768.9 MiB / 788.9 MiB | 0.10× | 570 | n/a |
|  | npm | 5/5 | 10452 / 10473 ms | 0.08× | 602.1 MiB / 608.1 MiB | 0.13× | 24265 | n/a |
|  | nub | 5/5 | 1187 / 1356 ms | 0.69× | 1657.8 MiB / 1687.9 MiB | 0.05× | 26779 | n/a |
|  | deno | 5/5 | 1612 / 1669 ms | 0.50× | 199.3 MiB / 246.6 MiB | 0.39× | 26832 | n/a |
|  | upm | 5/5 | 1943 / 2137 ms | 0.42× | 412.2 MiB / 448.7 MiB | 0.19× | 26926 | n/a |
|  | yarn | 5/5 | 1071 / 1634 ms | 0.76× | 311.6 MiB / 345.1 MiB | 0.25× | 24534 | n/a |
|  | aube | 5/5 | 680 / 1182 ms | 1.20× | 362.8 MiB / 368.7 MiB | 0.22× | 26702 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 111 / 123 ms | 1.00× | 37.7 MiB / 37.8 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 121 / 121 ms | 0.92× | 46.7 MiB / 47.4 MiB | 0.81× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 81 / 83 ms | 1.37× | 22.2 MiB / 22.3 MiB | 1.70× | 24479 | n/a |
|  | pnpm | 5/5 | 292 / 313 ms | 0.38× | 199.4 MiB / 203.3 MiB | 0.19× | 27170 | n/a |
|  | pnpm13 | 5/5 | 104 / 106 ms | 1.07× | 178.0 MiB / 186.2 MiB | 0.21× | 570 | n/a |
|  | npm | 5/5 | 5729 / 5748 ms | 0.02× | 888.4 MiB / 889.5 MiB | 0.04× | 24265 | n/a |
|  | nub | 5/5 | 259 / 261 ms | 0.43× | 153.6 MiB / 163.6 MiB | 0.25× | 26779 | n/a |
|  | deno | 5/5 | 232 / 252 ms | 0.48× | 35.4 MiB / 35.6 MiB | 1.06× | 26832 | n/a |
|  | upm | 5/5 | 349 / 362 ms | 0.32× | 109.5 MiB / 112.7 MiB | 0.34× | 26926 | n/a |
|  | yarn | 5/5 | 339 / 349 ms | 0.33× | 127.4 MiB / 141.8 MiB | 0.30× | 24534 | n/a |
|  | aube | 5/5 | 208 / 227 ms | 0.53× | 103.9 MiB / 106.0 MiB | 0.36× | 26702 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 7 / 7 ms | 1.00× | 14.6 MiB / 14.6 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 7 ms | 1.00× | 16.6 MiB / 16.6 MiB | 0.88× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 17 / 17 ms | 0.41× | 20.7 MiB / 20.8 MiB | 0.71× | 24479 | n/a |
|  | pnpm | 5/5 | 16 / 17 ms | 0.44× | 37.7 MiB / 37.7 MiB | 0.39× | 27170 | n/a |
|  | pnpm13 | 5/5 | 1994 / 2038 ms | 0.00× | 491.1 MiB / 500.1 MiB | 0.03× | 570 | n/a |
|  | npm | 5/5 | 4944 / 5035 ms | 0.00× | 412.2 MiB / 412.4 MiB | 0.04× | 24265 | n/a |
|  | nub | 5/5 | 25 / 26 ms | 0.28× | 37.5 MiB / 37.5 MiB | 0.39× | 26779 | n/a |
|  | deno | 5/5 | 167 / 198 ms | 0.04× | 37.7 MiB / 39.5 MiB | 0.39× | 26832 | n/a |
|  | upm | 5/5 | 39 / 40 ms | 0.18× | 52.2 MiB / 52.4 MiB | 0.28× | 26926 | n/a |
|  | yarn | 5/5 | 703 / 787 ms | 0.01× | 331.1 MiB / 354.9 MiB | 0.04× | 24534 | n/a |
|  | aube | 5/5 | 9 / 9 ms | 0.78× | 26.2 MiB / 26.3 MiB | 0.56× | 26777 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 7 / 7 ms | 1.00× | 14.6 MiB / 14.6 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 7 ms | 1.00× | 16.6 MiB / 16.6 MiB | 0.88× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 16 / 17 ms | 0.44× | 20.7 MiB / 20.8 MiB | 0.71× | 24479 | n/a |
|  | pnpm | 5/5 | 15 / 16 ms | 0.47× | 37.7 MiB / 37.8 MiB | 0.39× | 27170 | n/a |
|  | pnpm13 | 5/5 | 101 / 105 ms | 0.07× | 209.2 MiB / 211.2 MiB | 0.07× | 570 | n/a |
|  | npm | 5/5 | 1472 / 1626 ms | 0.00× | 481.0 MiB / 507.0 MiB | 0.03× | 24265 | n/a |
|  | nub | 5/5 | 23 / 24 ms | 0.30× | 37.5 MiB / 37.5 MiB | 0.39× | 26779 | n/a |
|  | deno | 5/5 | 31 / 34 ms | 0.23× | 31.8 MiB / 32.0 MiB | 0.46× | 26832 | n/a |
|  | upm | 5/5 | 40 / 44 ms | 0.17× | 52.2 MiB / 52.4 MiB | 0.28× | 26926 | n/a |
|  | yarn | 5/5 | 17 / 18 ms | 0.41× | 25.4 MiB / 25.5 MiB | 0.57× | 24534 | n/a |
|  | aube | 5/5 | 9 / 10 ms | 0.78× | 26.3 MiB / 26.3 MiB | 0.56× | 26777 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 5 / 102 ms<br>body 38 / 72 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 4.7 MiB / 4.7 MiB (1.00×) | @esbuild/linux-arm64@0.25.12 ×1, @pkgjs/parseargs@0.11.0 ×1, none ×1 |
| First install, ever | lpm-stable | pipeline 19 / 131 ms<br>body 68.5 / 121 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 5.3 MiB / 5.3 MiB (1.00×) | @rollup/rollup-linux-arm64-musl@4.71.1 ×1, @esbuild/linux-arm64@0.21.5 ×1, none ×1 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 0 / 41 ms<br>body 185 / 208 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 27.3 MiB / 27.3 MiB (1.00×) | lucide-react@0.469.0 ×2, @storybook/core@8.6.20 ×1 |
| CI without a cache | lpm-stable | pipeline 0 / 59 ms<br>body 170 / 189 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 27.3 MiB / 27.3 MiB (1.00×) | lucide-react@0.469.0 ×3 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
