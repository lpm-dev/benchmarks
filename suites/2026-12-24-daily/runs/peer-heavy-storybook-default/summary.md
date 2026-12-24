# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Product security and release-age defaults. Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Manager order: random per comparison group and reversed in the next sample, seed `64e42c405b9e35ad5ff9a486fbfa46ee` (shuffle-reverse-pairs-v1)
- Fixture SHA-256: `5e8b03af750f844f72ee443169b7a427e7cb87df15904bfe478ac661877e1fa8` (tree `5a84cd680607aa7608e04144d1fb295f702c96e8e13cdd97d690a6f24decd365`)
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
- Host: unknown, 15941.4 MiB RAM, linux-arm64, filesystem ext4
- Timing: scored wall/RSS samples omit timing instrumentation; separate LPM-only diagnostics use --timing with trace detail
- Scripts: install scripts disabled for every manager (LPM --policy=deny + staged project install lifecycle scripts stripped)

| Scenario | Manager | Successes / attempts | Wall median / p95 | LPM/manager wall | RSS median / p95 | LPM/manager RSS | node_modules entries (median) | LPM resolve / fetch / link median |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 1163 / 1411 ms | 1.00× | 156.7 MiB / 157.6 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1368 / 1664 ms | 0.85× | 189.6 MiB / 200.8 MiB | 0.83× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 798 / 1330 ms | 1.46× | 230.1 MiB / 270.8 MiB | 0.68× | 24479 | n/a |
|  | pnpm | 5/5 | 1837 / 1891 ms | 0.63× | 986.3 MiB / 1055.6 MiB | 0.16× | 27170 | n/a |
|  | pnpm13 | 5/5 | 1955 / 2124 ms | 0.59× | 1052.6 MiB / 1101.8 MiB | 0.15× | 570 | n/a |
|  | npm | 5/5 | 19432 / 19759 ms | 0.06× | 586.5 MiB / 591.8 MiB | 0.27× | 24265 | n/a |
|  | nub | 5/5 | 3658 / 3853 ms | 0.32× | 2185.3 MiB / 2226.7 MiB | 0.07× | 26779 | n/a |
|  | deno | 5/5 | 2776 / 2874 ms | 0.42× | 560.5 MiB / 610.1 MiB | 0.28× | 26832 | n/a |
|  | vlt | 5/5 | 4857 / 4898 ms | 0.24× | 994.9 MiB / 1026.4 MiB | 0.16× | 27083 | n/a |
|  | upm | 5/5 | 2478 / 2497 ms | 0.47× | 876.3 MiB / 918.8 MiB | 0.18× | 26926 | n/a |
|  | yarn | 5/5 | 2148 / 2291 ms | 0.54× | 1030.1 MiB / 1035.9 MiB | 0.15× | 24534 | n/a |
|  | aube | 5/5 | 1732 / 1843 ms | 0.67× | 1469.6 MiB / 1479.9 MiB | 0.11× | 26777 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 130 / 436 ms | 1.00× | 67.2 MiB / 103.7 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 134 / 244 ms | 0.97× | 95.1 MiB / 98.1 MiB | 0.71× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 95 / 109 ms | 1.37× | 112.3 MiB / 113.1 MiB | 0.60× | 24479 | n/a |
|  | pnpm | 5/5 | 345 / 367 ms | 0.38× | 711.7 MiB / 837.0 MiB | 0.09× | 27170 | n/a |
|  | pnpm13 | 5/5 | 251 / 267 ms | 0.52× | 730.0 MiB / 796.9 MiB | 0.09× | 570 | n/a |
|  | npm | 5/5 | 7590 / 7629 ms | 0.02× | 761.9 MiB / 767.3 MiB | 0.09× | 24265 | n/a |
|  | nub | 5/5 | 1644 / 1811 ms | 0.08× | 964.9 MiB / 973.7 MiB | 0.07× | 26779 | n/a |
|  | deno | 5/5 | 315 / 326 ms | 0.41× | 339.0 MiB / 342.0 MiB | 0.20× | 26832 | n/a |
|  | vlt | 5/5 | 742 / 766 ms | 0.18× | 206.1 MiB / 207.1 MiB | 0.33× | 27083 | n/a |
|  | upm | 5/5 | 362 / 364 ms | 0.36× | 200.6 MiB / 207.5 MiB | 0.34× | 26926 | n/a |
|  | yarn | 5/5 | 748 / 771 ms | 0.17× | 380.6 MiB / 390.2 MiB | 0.18× | 24534 | n/a |
|  | aube | 5/5 | 465 / 472 ms | 0.28× | 899.6 MiB / 905.7 MiB | 0.07× | 26777 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 303 / 355 ms | 1.00× | 112.4 MiB / 124.4 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 462 / 563 ms | 0.66× | 105.2 MiB / 130.0 MiB | 1.07× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 374 / 448 ms | 0.81× | 134.8 MiB / 137.6 MiB | 0.83× | 24479 | n/a |
|  | pnpm | 5/5 | 352 / 367 ms | 0.86× | 785.1 MiB / 820.3 MiB | 0.14× | 27170 | n/a |
|  | pnpm13 | 5/5 | 264 / 284 ms | 1.15× | 774.9 MiB / 886.9 MiB | 0.15× | 570 | n/a |
|  | npm | 5/5 | 12752 / 13030 ms | 0.02× | 755.3 MiB / 758.0 MiB | 0.15× | 24265 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 262 / 302 ms | 1.00× | 111.8 MiB / 113.2 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 503 / 519 ms | 0.52× | 103.8 MiB / 105.3 MiB | 1.08× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 367 / 379 ms | 0.71× | 132.1 MiB / 136.5 MiB | 0.85× | 24479 | n/a |
|  | pnpm | 5/5 | 537 / 551 ms | 0.49× | 636.4 MiB / 679.0 MiB | 0.18× | 27170 | n/a |
|  | pnpm13 | 5/5 | 470 / 641 ms | 0.56× | 681.0 MiB / 788.1 MiB | 0.16× | 570 | n/a |
|  | npm | 5/5 | 12707 / 13017 ms | 0.02× | 759.5 MiB / 761.2 MiB | 0.15× | 24265 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 559 / 565 ms | 1.00× | 78.7 MiB / 79.6 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 618 / 652 ms | 0.90× | 97.8 MiB / 102.0 MiB | 0.80× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 324 / 387 ms | 1.73× | 54.7 MiB / 56.8 MiB | 1.44× | 24479 | n/a |
|  | pnpm | 5/5 | 1054 / 1135 ms | 0.53× | 723.9 MiB / 812.0 MiB | 0.11× | 27170 | n/a |
|  | pnpm13 | 5/5 | 1068 / 1113 ms | 0.52× | 700.5 MiB / 745.0 MiB | 0.11× | 570 | n/a |
|  | npm | 5/5 | 5959 / 6070 ms | 0.09× | 447.4 MiB / 449.6 MiB | 0.18× | 24265 | n/a |
|  | nub | 5/5 | 860 / 917 ms | 0.65× | 1676.3 MiB / 1692.5 MiB | 0.05× | 26779 | n/a |
|  | deno | 5/5 | 1131 / 1187 ms | 0.49× | 195.2 MiB / 219.3 MiB | 0.40× | 26832 | n/a |
|  | vlt | 5/5 | 1243 / 1257 ms | 0.45× | 435.5 MiB / 451.6 MiB | 0.18× | 27083 | n/a |
|  | upm | 5/5 | 1500 / 1547 ms | 0.37× | 418.9 MiB / 425.8 MiB | 0.19× | 26926 | n/a |
|  | yarn | 5/5 | 742 / 798 ms | 0.75× | 309.1 MiB / 316.3 MiB | 0.25× | 24534 | n/a |
|  | aube | 5/5 | 511 / 533 ms | 1.09× | 354.8 MiB / 362.8 MiB | 0.22× | 26702 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 80 / 129 ms | 1.00× | 37.9 MiB / 38.1 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 82 / 85 ms | 0.98× | 45.9 MiB / 46.5 MiB | 0.83× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 65 / 66 ms | 1.23× | 22.1 MiB / 22.2 MiB | 1.72× | 24479 | n/a |
|  | pnpm | 5/5 | 206 / 234 ms | 0.39× | 201.3 MiB / 203.2 MiB | 0.19× | 27170 | n/a |
|  | pnpm13 | 5/5 | 74 / 75 ms | 1.08× | 174.1 MiB / 188.1 MiB | 0.22× | 570 | n/a |
|  | npm | 5/5 | 2964 / 2975 ms | 0.03× | 614.5 MiB / 620.4 MiB | 0.06× | 24265 | n/a |
|  | nub | 5/5 | 198 / 201 ms | 0.40× | 147.6 MiB / 157.6 MiB | 0.26× | 26779 | n/a |
|  | deno | 5/5 | 171 / 175 ms | 0.47× | 35.5 MiB / 35.6 MiB | 1.07× | 26832 | n/a |
|  | vlt | 5/5 | 537 / 554 ms | 0.15× | 150.6 MiB / 151.6 MiB | 0.25× | 27083 | n/a |
|  | upm | 5/5 | 241 / 243 ms | 0.33× | 111.7 MiB / 113.0 MiB | 0.34× | 26926 | n/a |
|  | yarn | 5/5 | 266 / 277 ms | 0.30× | 126.5 MiB / 130.7 MiB | 0.30× | 24534 | n/a |
|  | aube | 5/5 | 164 / 176 ms | 0.49× | 110.0 MiB / 125.9 MiB | 0.34× | 26702 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 5 / 8 ms | 1.00× | 14.4 MiB / 14.4 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 5 / 5 ms | 1.00× | 16.0 MiB / 16.0 MiB | 0.90× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 13 / 14 ms | 0.38× | 20.4 MiB / 20.7 MiB | 0.70× | 24479 | n/a |
|  | pnpm | 5/5 | 12 / 14 ms | 0.42× | 37.6 MiB / 37.6 MiB | 0.38× | 27170 | n/a |
|  | pnpm13 | 5/5 | 1169 / 1190 ms | 0.00× | 400.9 MiB / 433.9 MiB | 0.04× | 570 | n/a |
|  | npm | 5/5 | 3129 / 3190 ms | 0.00× | 263.8 MiB / 265.0 MiB | 0.05× | 24265 | n/a |
|  | nub | 5/5 | 19 / 20 ms | 0.26× | 37.2 MiB / 37.3 MiB | 0.39× | 26779 | n/a |
|  | deno | 5/5 | 115 / 146 ms | 0.04× | 37.8 MiB / 37.9 MiB | 0.38× | 26832 | n/a |
|  | vlt | 5/5 | 179 / 182 ms | 0.03× | 97.2 MiB / 98.2 MiB | 0.15× | 27083 | n/a |
|  | upm | 5/5 | 28 / 29 ms | 0.18× | 52.1 MiB / 52.2 MiB | 0.28× | 26926 | n/a |
|  | yarn | 5/5 | 677 / 926 ms | 0.01× | 316.6 MiB / 339.1 MiB | 0.05× | 24534 | n/a |
|  | aube | 5/5 | 8 / 9 ms | 0.63× | 26.2 MiB / 26.3 MiB | 0.55× | 26777 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 5 / 11 ms | 1.00× | 14.4 MiB / 14.4 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 5 / 5 ms | 1.00× | 16.0 MiB / 16.0 MiB | 0.90× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 13 / 14 ms | 0.38× | 20.6 MiB / 20.7 MiB | 0.70× | 24479 | n/a |
|  | pnpm | 5/5 | 12 / 12 ms | 0.42× | 37.6 MiB / 37.7 MiB | 0.38× | 27170 | n/a |
|  | pnpm13 | 5/5 | 77 / 82 ms | 0.06× | 201.3 MiB / 205.4 MiB | 0.07× | 570 | n/a |
|  | npm | 5/5 | 737 / 870 ms | 0.01× | 217.1 MiB / 222.0 MiB | 0.07× | 24265 | n/a |
|  | nub | 5/5 | 19 / 19 ms | 0.26× | 37.2 MiB / 37.3 MiB | 0.39× | 26779 | n/a |
|  | deno | 5/5 | 24 / 25 ms | 0.21× | 31.9 MiB / 32.0 MiB | 0.45× | 26832 | n/a |
|  | vlt | 5/5 | 178 / 180 ms | 0.03× | 97.2 MiB / 97.6 MiB | 0.15× | 27083 | n/a |
|  | upm | 5/5 | 28 / 29 ms | 0.18× | 52.1 MiB / 52.3 MiB | 0.28× | 26926 | n/a |
|  | yarn | 5/5 | 13 / 13 ms | 0.38× | 25.4 MiB / 25.5 MiB | 0.57× | 24534 | n/a |
|  | aube | 5/5 | 7 / 8 ms | 0.71× | 26.2 MiB / 26.3 MiB | 0.55× | 26777 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 73 / 84 ms<br>body 78 / 83 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 8.6 MiB / 8.6 MiB (1.00×) | @esbuild/linux-arm64@0.21.5 ×2, none ×1 |
| First install, ever | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 45 / 61 ms<br>body 133 / 142 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 27.3 MiB / 27.3 MiB (1.00×) | lucide-react@0.469.0 ×3 |
| CI without a cache | lpm-stable | pipeline 0 / 0 ms<br>body 119 / 124 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 27.3 MiB / 27.3 MiB (1.00×) | lucide-react@0.469.0 ×3 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
