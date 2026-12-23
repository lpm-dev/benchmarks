# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Explicit min-release-age override: 1d (86400s; LPM policy: strict). Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Min release age: 1d (86400s; LPM policy: strict)
- Manager order: random per comparison group and reversed in the next sample, seed `43e68239058e9dc8d02429ff1b487837` (shuffle-reverse-pairs-v1)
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
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 1280 / 1374 ms | 1.00× | 154.1 MiB / 159.3 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1647 / 1813 ms | 0.78× | 235.5 MiB / 241.4 MiB | 0.65× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 3785 / 3898 ms | 0.34× | 289.8 MiB / 292.7 MiB | 0.53× | 20159 | n/a |
|  | pnpm | 5/5 | 1787 / 1869 ms | 0.72× | 747.7 MiB / 769.4 MiB | 0.21× | 20710 | n/a |
|  | pnpm13 | 5/5 | 1817 / 2004 ms | 0.70× | 768.9 MiB / 843.5 MiB | 0.20× | 132 | n/a |
|  | npm | 5/5 | 18583 / 19932 ms | 0.07× | 635.6 MiB / 658.1 MiB | 0.24× | 20192 | n/a |
|  | nub | 5/5 | 5067 / 5510 ms | 0.25× | 847.2 MiB / 879.2 MiB | 0.18× | 20651 | n/a |
|  | deno | 5/5 | 2986 / 3172 ms | 0.43× | 811.7 MiB / 822.8 MiB | 0.19× | 20799 | n/a |
|  | upm | 5/5 | 3438 / 3579 ms | 0.37× | 819.2 MiB / 860.3 MiB | 0.19× | 21863 | n/a |
|  | yarn | 5/5 | 3666 / 4247 ms | 0.35× | 1037.6 MiB / 1078.2 MiB | 0.15× | 20303 | n/a |
|  | aube | 5/5 | 4401 / 4672 ms | 0.29× | 907.0 MiB / 937.3 MiB | 0.17× | 20808 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 91 / 95 ms | 1.00× | 57.1 MiB / 58.3 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 110 / 169 ms | 0.83× | 108.5 MiB / 111.1 MiB | 0.53× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 111 / 118 ms | 0.82× | 61.4 MiB / 61.7 MiB | 0.93× | 20159 | n/a |
|  | pnpm | 5/5 | 256 / 275 ms | 0.36× | 455.0 MiB / 467.9 MiB | 0.13× | 20710 | n/a |
|  | pnpm13 | 5/5 | 180 / 195 ms | 0.51× | 446.9 MiB / 495.7 MiB | 0.13× | 132 | n/a |
|  | npm | 5/5 | 9576 / 9636 ms | 0.01× | 1108.3 MiB / 1109.2 MiB | 0.05× | 20192 | n/a |
|  | nub | 5/5 | 1880 / 2001 ms | 0.05× | 543.0 MiB / 585.1 MiB | 0.11× | 20651 | n/a |
|  | deno | 5/5 | 309 / 337 ms | 0.29× | 226.4 MiB / 229.7 MiB | 0.25× | 20799 | n/a |
|  | upm | 5/5 | 304 / 323 ms | 0.30× | 138.5 MiB / 139.3 MiB | 0.41× | 21863 | n/a |
|  | yarn | 5/5 | 912 / 934 ms | 0.10× | 469.7 MiB / 476.3 MiB | 0.12× | 20303 | n/a |
|  | aube | 5/5 | 277 / 286 ms | 0.33× | 549.0 MiB / 560.9 MiB | 0.10× | 20808 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 346 / 396 ms | 1.00× | 79.1 MiB / 79.7 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 418 / 609 ms | 0.83× | 110.8 MiB / 111.8 MiB | 0.71× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 278 / 341 ms | 1.24× | 73.0 MiB / 75.0 MiB | 1.08× | 20159 | n/a |
|  | pnpm | 5/5 | 259 / 274 ms | 1.34× | 428.5 MiB / 460.0 MiB | 0.18× | 20710 | n/a |
|  | pnpm13 | 5/5 | 194 / 201 ms | 1.78× | 448.8 MiB / 484.9 MiB | 0.18× | 132 | n/a |
|  | npm | 5/5 | 11597 / 12095 ms | 0.03× | 1107.0 MiB / 1122.0 MiB | 0.07× | 20192 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 514 / 548 ms | 1.00× | 80.1 MiB / 80.4 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 416 / 542 ms | 1.24× | 110.8 MiB / 112.2 MiB | 0.72× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 293 / 309 ms | 1.75× | 72.2 MiB / 75.3 MiB | 1.11× | 20159 | n/a |
|  | pnpm | 5/5 | 365 / 383 ms | 1.41× | 423.4 MiB / 455.6 MiB | 0.19× | 20710 | n/a |
|  | pnpm13 | 5/5 | 298 / 400 ms | 1.72× | 453.3 MiB / 476.4 MiB | 0.18× | 132 | n/a |
|  | npm | 5/5 | 11919 / 12124 ms | 0.04× | 1109.4 MiB / 1119.8 MiB | 0.07× | 20192 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 957 / 1076 ms | 1.00× | 77.3 MiB / 80.9 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1112 / 1128 ms | 0.86× | 97.3 MiB / 98.9 MiB | 0.79× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 605 / 679 ms | 1.58× | 102.2 MiB / 115.4 MiB | 0.76× | 20159 | n/a |
|  | pnpm | 5/5 | 1542 / 1595 ms | 0.62× | 673.2 MiB / 712.9 MiB | 0.11× | 20710 | n/a |
|  | pnpm13 | 5/5 | 1362 / 1553 ms | 0.70× | 690.2 MiB / 752.1 MiB | 0.11× | 132 | n/a |
|  | npm | 5/5 | 9053 / 9119 ms | 0.11× | 632.0 MiB / 649.1 MiB | 0.12× | 20156 | n/a |
|  | nub | 5/5 | 1204 / 1233 ms | 0.79× | 880.2 MiB / 914.2 MiB | 0.09× | 20651 | n/a |
|  | deno | 5/5 | 1535 / 1683 ms | 0.62× | 528.3 MiB / 554.3 MiB | 0.15× | 20799 | n/a |
|  | upm | 5/5 | 2274 / 2377 ms | 0.42× | 572.7 MiB / 590.0 MiB | 0.14× | 21863 | n/a |
|  | yarn | 5/5 | 1635 / 1870 ms | 0.59× | 684.8 MiB / 729.3 MiB | 0.11× | 20303 | n/a |
|  | aube | 5/5 | 878 / 893 ms | 1.09× | 358.6 MiB / 370.5 MiB | 0.22× | 20618 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 51 / 52 ms | 1.00× | 32.0 MiB / 32.1 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 51 / 53 ms | 1.00× | 40.6 MiB / 40.8 MiB | 0.79× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 88 / 97 ms | 0.58× | 20.8 MiB / 20.9 MiB | 1.54× | 20159 | n/a |
|  | pnpm | 5/5 | 175 / 179 ms | 0.29× | 166.9 MiB / 168.9 MiB | 0.19× | 20710 | n/a |
|  | pnpm13 | 5/5 | 73 / 88 ms | 0.70× | 155.9 MiB / 158.0 MiB | 0.20× | 132 | n/a |
|  | npm | 5/5 | 7049 / 7156 ms | 0.01× | 1046.3 MiB / 1061.9 MiB | 0.03× | 20156 | n/a |
|  | nub | 5/5 | 184 / 188 ms | 0.28× | 133.6 MiB / 143.5 MiB | 0.24× | 20651 | n/a |
|  | deno | 5/5 | 163 / 173 ms | 0.31× | 31.5 MiB / 31.6 MiB | 1.02× | 20799 | n/a |
|  | upm | 5/5 | 208 / 212 ms | 0.25× | 112.7 MiB / 113.8 MiB | 0.28× | 21863 | n/a |
|  | yarn | 5/5 | 400 / 408 ms | 0.13× | 245.6 MiB / 246.3 MiB | 0.13× | 20303 | n/a |
|  | aube | 5/5 | 119 / 125 ms | 0.43× | 108.0 MiB / 108.1 MiB | 0.30× | 20618 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 7 / 7 ms | 1.00× | 14.9 MiB / 14.9 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 7 ms | 1.00× | 16.6 MiB / 16.6 MiB | 0.90× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 9 / 10 ms | 0.78× | 19.6 MiB / 19.7 MiB | 0.76× | 20159 | n/a |
|  | pnpm | 5/5 | 15 / 15 ms | 0.47× | 37.7 MiB / 37.8 MiB | 0.40× | 20710 | n/a |
|  | pnpm13 | 5/5 | 822 / 862 ms | 0.01× | 356.4 MiB / 360.5 MiB | 0.04× | 132 | n/a |
|  | npm | 5/5 | 4443 / 4541 ms | 0.00× | 463.0 MiB / 464.1 MiB | 0.03× | 20157 | n/a |
|  | nub | 5/5 | 20 / 24 ms | 0.35× | 37.4 MiB / 37.5 MiB | 0.40× | 20651 | n/a |
|  | deno | 5/5 | 16 / 16 ms | 0.44× | 26.4 MiB / 26.6 MiB | 0.56× | 20799 | n/a |
|  | upm | 5/5 | 38 / 41 ms | 0.18× | 51.4 MiB / 51.5 MiB | 0.29× | 21863 | n/a |
|  | yarn | 5/5 | 1513 / 1545 ms | 0.00× | 669.9 MiB / 671.5 MiB | 0.02× | 20303 | n/a |
|  | aube | 5/5 | 8 / 9 ms | 0.88× | 23.5 MiB / 24.5 MiB | 0.64× | 20808 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 7 / 8 ms | 1.00× | 14.9 MiB / 14.9 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 6 / 7 ms | 1.17× | 16.6 MiB / 16.6 MiB | 0.90× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 9 / 11 ms | 0.78× | 19.7 MiB / 19.8 MiB | 0.76× | 20159 | n/a |
|  | pnpm | 5/5 | 15 / 16 ms | 0.47× | 37.8 MiB / 37.8 MiB | 0.39× | 20710 | n/a |
|  | pnpm13 | 5/5 | 78 / 81 ms | 0.09× | 165.0 MiB / 175.1 MiB | 0.09× | 132 | n/a |
|  | npm | 5/5 | 1124 / 1149 ms | 0.01× | 474.9 MiB / 481.3 MiB | 0.03× | 20157 | n/a |
|  | nub | 5/5 | 19 / 20 ms | 0.37× | 34.8 MiB / 37.5 MiB | 0.43× | 20651 | n/a |
|  | deno | 5/5 | 15 / 16 ms | 0.47× | 26.4 MiB / 26.5 MiB | 0.56× | 20799 | n/a |
|  | upm | 5/5 | 38 / 47 ms | 0.18× | 51.2 MiB / 51.5 MiB | 0.29× | 21863 | n/a |
|  | yarn | 5/5 | 10 / 11 ms | 0.70× | 15.7 MiB / 15.9 MiB | 0.95× | 20303 | n/a |
|  | aube | 5/5 | 8 / 8 ms | 0.88× | 24.3 MiB / 24.3 MiB | 0.61× | 20808 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 554 / 635 ms<br>body 601 / 618 ms | 2 / 2 | 0.0 ms / 464.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| First install, ever | lpm-stable | pipeline 888 / 901 ms<br>body 820 / 847 ms | 2 / 2 | 0.0 ms / 871.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 432 / 435 ms<br>body 709 / 755 ms | 2 / 2 | 0.0 ms / 198.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| CI without a cache | lpm-stable | pipeline 702 / 729 ms<br>body 661 / 689 ms | 2 / 2 | 8.0 ms / 702.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
