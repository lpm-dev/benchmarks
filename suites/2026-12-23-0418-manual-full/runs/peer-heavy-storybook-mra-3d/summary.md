# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Explicit min-release-age override: 3d (259200s; LPM policy: strict). Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Min release age: 3d (259200s; LPM policy: strict)
- Manager order: random per comparison group and reversed in the next sample, seed `d388c6658b0c4e2e9b3b7a1253ad4861` (shuffle-reverse-pairs-v1)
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
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 1298 / 1698 ms | 1.00× | 174.0 MiB / 188.8 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1724 / 2044 ms | 0.75× | 299.9 MiB / 304.4 MiB | 0.58× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 1364 / 1500 ms | 0.95× | 317.7 MiB / 341.9 MiB | 0.55× | 24469 | n/a |
|  | pnpm | 5/5 | 2113 / 6877 ms | 0.61× | 966.3 MiB / 1078.9 MiB | 0.18× | 27160 | n/a |
|  | pnpm13 | 5/5 | 2279 / 6253 ms | 0.57× | 1110.6 MiB / 1124.4 MiB | 0.16× | 570 | n/a |
|  | npm | 5/5 | 19665 / 22795 ms | 0.07× | 623.3 MiB / 626.6 MiB | 0.28× | 24255 | n/a |
|  | nub | 5/5 | 7710 / 8637 ms | 0.17× | 1067.6 MiB / 1081.9 MiB | 0.16× | 26769 | n/a |
|  | deno | 5/5 | 2925 / 5515 ms | 0.44× | 632.8 MiB / 674.2 MiB | 0.27× | 26822 | n/a |
|  | upm | 5/5 | 2823 / 3901 ms | 0.46× | 1005.9 MiB / 1019.6 MiB | 0.17× | 26916 | n/a |
|  | yarn | 5/5 | 2128 / 2787 ms | 0.61× | 1027.4 MiB / 1059.1 MiB | 0.17× | 24524 | n/a |
|  | aube | 5/5 | 1725 / 11955 ms | 0.75× | 1432.0 MiB / 1482.5 MiB | 0.12× | 26767 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 143 / 150 ms | 1.00× | 94.8 MiB / 98.2 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 158 / 165 ms | 0.91× | 172.4 MiB / 174.4 MiB | 0.55× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 94 / 106 ms | 1.52× | 112.3 MiB / 113.3 MiB | 0.84× | 24469 | n/a |
|  | pnpm | 5/5 | 345 / 374 ms | 0.41× | 734.5 MiB / 760.5 MiB | 0.13× | 27160 | n/a |
|  | pnpm13 | 5/5 | 272 / 299 ms | 0.53× | 758.2 MiB / 853.6 MiB | 0.13× | 570 | n/a |
|  | npm | 5/5 | 7760 / 7874 ms | 0.02× | 1037.0 MiB / 1044.4 MiB | 0.09× | 24255 | n/a |
|  | nub | 5/5 | 2659 / 3741 ms | 0.05× | 1131.1 MiB / 1187.1 MiB | 0.08× | 26769 | n/a |
|  | deno | 5/5 | 325 / 332 ms | 0.44× | 352.2 MiB / 352.7 MiB | 0.27× | 26822 | n/a |
|  | upm | 5/5 | 385 / 391 ms | 0.37× | 213.8 MiB / 218.0 MiB | 0.44× | 26916 | n/a |
|  | yarn | 5/5 | 768 / 774 ms | 0.19× | 368.8 MiB / 386.9 MiB | 0.26× | 24524 | n/a |
|  | aube | 5/5 | 456 / 468 ms | 0.31× | 895.5 MiB / 915.3 MiB | 0.11× | 26767 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 420 / 441 ms | 1.00× | 154.9 MiB / 155.2 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 634 / 651 ms | 0.66× | 174.1 MiB / 176.7 MiB | 0.89× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 397 / 466 ms | 1.06× | 135.3 MiB / 136.9 MiB | 1.14× | 24469 | n/a |
|  | pnpm | 5/5 | 359 / 366 ms | 1.17× | 776.0 MiB / 843.3 MiB | 0.20× | 27160 | n/a |
|  | pnpm13 | 5/5 | 284 / 296 ms | 1.48× | 867.4 MiB / 928.1 MiB | 0.18× | 570 | n/a |
|  | npm | 5/5 | 13314 / 14220 ms | 0.03× | 1032.8 MiB / 1035.4 MiB | 0.15× | 24255 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 515 / 794 ms | 1.00× | 156.0 MiB / 156.1 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 633 / 695 ms | 0.81× | 176.4 MiB / 176.6 MiB | 0.88× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 418 / 462 ms | 1.23× | 132.5 MiB / 140.3 MiB | 1.18× | 24469 | n/a |
|  | pnpm | 5/5 | 535 / 601 ms | 0.96× | 662.4 MiB / 716.8 MiB | 0.24× | 27160 | n/a |
|  | pnpm13 | 5/5 | 454 / 523 ms | 1.13× | 717.5 MiB / 773.3 MiB | 0.22× | 570 | n/a |
|  | npm | 5/5 | 13623 / 14039 ms | 0.04× | 1034.6 MiB / 1047.0 MiB | 0.15× | 24255 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 588 / 607 ms | 1.00× | 76.1 MiB / 80.0 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 622 / 647 ms | 0.95× | 99.6 MiB / 101.4 MiB | 0.76× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 336 / 352 ms | 1.75× | 50.9 MiB / 57.4 MiB | 1.50× | 24469 | n/a |
|  | pnpm | 5/5 | 1557 / 1653 ms | 0.38× | 765.2 MiB / 826.3 MiB | 0.10× | 27160 | n/a |
|  | pnpm13 | 5/5 | 1666 / 1723 ms | 0.35× | 749.6 MiB / 783.3 MiB | 0.10× | 570 | n/a |
|  | npm | 5/5 | 6180 / 6204 ms | 0.10× | 594.5 MiB / 605.2 MiB | 0.13× | 24255 | n/a |
|  | nub | 5/5 | 888 / 898 ms | 0.66× | 1638.4 MiB / 1662.3 MiB | 0.05× | 26769 | n/a |
|  | deno | 5/5 | 1133 / 1216 ms | 0.52× | 200.8 MiB / 220.1 MiB | 0.38× | 26822 | n/a |
|  | upm | 5/5 | 1506 / 4278 ms | 0.39× | 413.0 MiB / 438.3 MiB | 0.18× | 26916 | n/a |
|  | yarn | 5/5 | 786 / 901 ms | 0.75× | 314.0 MiB / 322.7 MiB | 0.24× | 24524 | n/a |
|  | aube | 5/5 | 518 / 535 ms | 1.14× | 354.8 MiB / 358.7 MiB | 0.21× | 26692 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 74 / 77 ms | 1.00× | 37.9 MiB / 37.9 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 77 / 77 ms | 0.96× | 46.3 MiB / 46.4 MiB | 0.82× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 67 / 72 ms | 1.10× | 22.2 MiB / 22.3 MiB | 1.71× | 24469 | n/a |
|  | pnpm | 5/5 | 204 / 224 ms | 0.36× | 191.4 MiB / 201.4 MiB | 0.20× | 27160 | n/a |
|  | pnpm13 | 5/5 | 72 / 75 ms | 1.03× | 182.0 MiB / 182.1 MiB | 0.21× | 570 | n/a |
|  | npm | 5/5 | 3140 / 3249 ms | 0.02× | 887.8 MiB / 889.8 MiB | 0.04× | 24255 | n/a |
|  | nub | 5/5 | 197 / 202 ms | 0.38× | 145.7 MiB / 153.5 MiB | 0.26× | 26769 | n/a |
|  | deno | 5/5 | 160 / 170 ms | 0.46× | 35.3 MiB / 35.6 MiB | 1.07× | 26822 | n/a |
|  | upm | 5/5 | 236 / 242 ms | 0.31× | 110.6 MiB / 113.8 MiB | 0.34× | 26916 | n/a |
|  | yarn | 5/5 | 264 / 271 ms | 0.28× | 126.4 MiB / 136.8 MiB | 0.30× | 24524 | n/a |
|  | aube | 5/5 | 167 / 181 ms | 0.44× | 119.9 MiB / 123.9 MiB | 0.32× | 26692 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 5 / 5 ms | 1.00× | 14.6 MiB / 14.6 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 5 / 6 ms | 1.00× | 16.6 MiB / 16.6 MiB | 0.88× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 15 / 17 ms | 0.33× | 20.6 MiB / 20.7 MiB | 0.71× | 24469 | n/a |
|  | pnpm | 5/5 | 12 / 12 ms | 0.42× | 37.6 MiB / 37.6 MiB | 0.39× | 27160 | n/a |
|  | pnpm13 | 5/5 | 1561 / 1672 ms | 0.00× | 451.9 MiB / 493.0 MiB | 0.03× | 570 | n/a |
|  | npm | 5/5 | 3979 / 4025 ms | 0.00× | 414.4 MiB / 436.8 MiB | 0.04× | 24255 | n/a |
|  | nub | 5/5 | 19 / 20 ms | 0.26× | 37.5 MiB / 37.5 MiB | 0.39× | 26769 | n/a |
|  | deno | 5/5 | 164 / 164 ms | 0.03× | 37.9 MiB / 38.1 MiB | 0.39× | 26822 | n/a |
|  | upm | 5/5 | 29 / 31 ms | 0.17× | 52.1 MiB / 52.2 MiB | 0.28× | 26916 | n/a |
|  | yarn | 5/5 | 717 / 808 ms | 0.01× | 312.1 MiB / 333.6 MiB | 0.05× | 24524 | n/a |
|  | aube | 5/5 | 7 / 8 ms | 0.71× | 26.2 MiB / 26.3 MiB | 0.56× | 26767 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 5 / 6 ms | 1.00× | 14.6 MiB / 14.6 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 5 / 5 ms | 1.00× | 16.6 MiB / 16.6 MiB | 0.88× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 13 / 14 ms | 0.38× | 20.6 MiB / 20.8 MiB | 0.71× | 24469 | n/a |
|  | pnpm | 5/5 | 12 / 12 ms | 0.42× | 37.6 MiB / 37.7 MiB | 0.39× | 27160 | n/a |
|  | pnpm13 | 5/5 | 77 / 80 ms | 0.06× | 195.6 MiB / 207.3 MiB | 0.07× | 570 | n/a |
|  | npm | 5/5 | 931 / 1035 ms | 0.01× | 480.0 MiB / 489.3 MiB | 0.03× | 24255 | n/a |
|  | nub | 5/5 | 19 / 20 ms | 0.26× | 37.4 MiB / 37.5 MiB | 0.39× | 26769 | n/a |
|  | deno | 5/5 | 22 / 23 ms | 0.23× | 31.9 MiB / 32.1 MiB | 0.46× | 26822 | n/a |
|  | upm | 5/5 | 28 / 28 ms | 0.18× | 52.2 MiB / 52.3 MiB | 0.28× | 26916 | n/a |
|  | yarn | 5/5 | 13 / 13 ms | 0.38× | 25.4 MiB / 25.5 MiB | 0.58× | 24524 | n/a |
|  | aube | 5/5 | 7 / 8 ms | 0.71× | 24.8 MiB / 26.3 MiB | 0.59× | 26767 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| First install, ever | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 48 / 78 ms<br>body 127 / 142 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 27.3 MiB / 27.3 MiB (1.00×) | lucide-react@0.469.0 ×3 |
| CI without a cache | lpm-stable | pipeline 72 / 127 ms<br>body 112 / 118 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 27.3 MiB / 27.3 MiB (1.00×) | lucide-react@0.469.0 ×2, typescript@5.9.3 ×1 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
