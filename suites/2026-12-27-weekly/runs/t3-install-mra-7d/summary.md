# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Explicit min-release-age override: 7d (604800s; LPM policy: strict). Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Min release age: 7d (604800s; LPM policy: strict)
- Manager order: random per comparison group and reversed in the next sample, seed `70a322606833370d3d5e503b7940d13e` (shuffle-reverse-pairs-v1)
- Fixture SHA-256: `fa994042232e39e73fd1c4436c5e90974b47c4656e9c4a742c3988c6097b9871` (tree `f6b4bd260297c11344d1938eb94dab64d8e00528a509fdb274a3313666943a99`)
- lpm: lpm 0.92.0-nightly.20261227.327.1db9551 (`c28e7a1ed6778fce7632afc2a81c68b5e194c906d592539b1f498f20dfc41a9d`)
- lpm-stable: lpm 0.91.0 (`a42fe02b72dcc0acc702946fdca174a2128c5b2a2c80f2025da0bdf73d800485`)
- bun: 1.5.0 (`7f88e16aa5cf5a683d25b6896d10f1c9bd3d3c060055f668c309904da4d04a29`)
- pnpm: 12.31.0 (`aa00bf6bf915f96dcfa1569cbb91f0e4c36eccc68aa3e53b903bf77d20c992ce`)
- pnpm13: 13.0.0-alpha.0 (`50f5500681ec5f09a914c854860986b968dcaa3f894a0b99b470b8a3d38becc2`)
- npm: 12.2.3 (`8e5f6f3429f8cdbe693cdc29904e9d5a7b127a494bd15c804bd54c7403bfcbe7`)
- nub: v0.11.9 (`2e914ecbe61449bccf1a65254f71a2d1f4740b0d93b7e80a4ac1d59a2a9513a6`)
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
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 988 / 1124 ms | 1.00× | 153.4 MiB / 160.9 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 834 / 1041 ms | 1.18× | 148.1 MiB / 160.6 MiB | 1.04× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 3424 / 3537 ms | 0.29× | 288.4 MiB / 314.2 MiB | 0.53× | 20159 | n/a |
|  | pnpm | 5/5 | 1611 / 1622 ms | 0.61× | 417.1 MiB / 437.7 MiB | 0.37× | 20710 | n/a |
|  | pnpm13 | 5/5 | 1618 / 1808 ms | 0.61× | 759.8 MiB / 829.9 MiB | 0.20× | 132 | n/a |
|  | npm | 5/5 | 12665 / 13703 ms | 0.08× | 665.7 MiB / 674.4 MiB | 0.23× | 20192 | n/a |
|  | nub | 5/5 | 4020 / 4375 ms | 0.25× | 1023.9 MiB / 1035.0 MiB | 0.15× | 20651 | n/a |
|  | deno | 5/5 | 3797 / 3839 ms | 0.26× | 713.3 MiB / 737.3 MiB | 0.22× | 20799 | n/a |
|  | upm | 5/5 | 5075 / 5337 ms | 0.19× | 833.4 MiB / 848.8 MiB | 0.18× | 21863 | n/a |
|  | yarn | 5/5 | 3218 / 3304 ms | 0.31× | 1074.4 MiB / 1105.0 MiB | 0.14× | 20303 | n/a |
|  | aube | 5/5 | 3900 / 3953 ms | 0.25× | 922.3 MiB / 949.2 MiB | 0.17× | 20808 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 49 / 52 ms | 1.00× | 56.6 MiB / 57.7 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 50 / 54 ms | 0.98× | 56.9 MiB / 57.6 MiB | 0.99× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 87 / 90 ms | 0.56× | 62.0 MiB / 62.1 MiB | 0.91× | 20159 | n/a |
|  | pnpm | 5/5 | 185 / 196 ms | 0.26× | 330.0 MiB / 363.8 MiB | 0.17× | 20710 | n/a |
|  | pnpm13 | 5/5 | 130 / 139 ms | 0.38× | 465.8 MiB / 499.7 MiB | 0.12× | 132 | n/a |
|  | npm | 5/5 | 5842 / 5911 ms | 0.01× | 1102.5 MiB / 1117.9 MiB | 0.05× | 20192 | n/a |
|  | nub | 5/5 | 1470 / 1749 ms | 0.03× | 568.2 MiB / 580.0 MiB | 0.10× | 20651 | n/a |
|  | deno | 5/5 | 224 / 225 ms | 0.22× | 229.9 MiB / 230.3 MiB | 0.25× | 20799 | n/a |
|  | upm | 5/5 | 194 / 196 ms | 0.25× | 133.9 MiB / 139.5 MiB | 0.42× | 21863 | n/a |
|  | yarn | 5/5 | 737 / 752 ms | 0.07× | 482.8 MiB / 485.6 MiB | 0.12× | 20303 | n/a |
|  | aube | 5/5 | 223 / 242 ms | 0.22× | 549.2 MiB / 559.3 MiB | 0.10× | 20808 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 311 / 445 ms | 1.00× | 76.1 MiB / 76.7 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 313 / 366 ms | 0.99× | 77.4 MiB / 77.6 MiB | 0.98× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 259 / 403 ms | 1.20× | 73.5 MiB / 75.2 MiB | 1.03× | 20159 | n/a |
|  | pnpm | 5/5 | 184 / 186 ms | 1.69× | 341.0 MiB / 379.8 MiB | 0.22× | 20710 | n/a |
|  | pnpm13 | 5/5 | 127 / 132 ms | 2.45× | 491.8 MiB / 504.6 MiB | 0.15× | 132 | n/a |
|  | npm | 5/5 | 8005 / 8175 ms | 0.04× | 1102.8 MiB / 1105.6 MiB | 0.07× | 20192 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 439 / 504 ms | 1.00× | 77.6 MiB / 78.5 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 460 / 475 ms | 0.95× | 78.7 MiB / 79.4 MiB | 0.99× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 262 / 292 ms | 1.68× | 73.6 MiB / 74.4 MiB | 1.05× | 20159 | n/a |
|  | pnpm | 5/5 | 298 / 314 ms | 1.47× | 337.7 MiB / 356.0 MiB | 0.23× | 20710 | n/a |
|  | pnpm13 | 5/5 | 236 / 296 ms | 1.86× | 473.6 MiB / 539.4 MiB | 0.16× | 132 | n/a |
|  | npm | 5/5 | 8132 / 8316 ms | 0.05× | 1105.4 MiB / 1116.5 MiB | 0.07× | 20192 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 657 / 679 ms | 1.00× | 82.7 MiB / 87.8 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 507 / 519 ms | 1.30× | 91.4 MiB / 95.1 MiB | 0.91× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 509 / 527 ms | 1.29× | 122.4 MiB / 132.6 MiB | 0.68× | 20159 | n/a |
|  | pnpm | 5/5 | 1333 / 1380 ms | 0.49× | 406.6 MiB / 419.1 MiB | 0.20× | 20710 | n/a |
|  | pnpm13 | 5/5 | 1190 / 1255 ms | 0.55× | 694.5 MiB / 734.3 MiB | 0.12× | 132 | n/a |
|  | npm | 5/5 | 4892 / 4987 ms | 0.13× | 638.5 MiB / 682.4 MiB | 0.13× | 20156 | n/a |
|  | nub | 5/5 | 904 / 980 ms | 0.73× | 771.0 MiB / 793.2 MiB | 0.11× | 20651 | n/a |
|  | deno | 5/5 | 2030 / 2229 ms | 0.32× | 459.6 MiB / 488.0 MiB | 0.18× | 20799 | n/a |
|  | upm | 5/5 | 4865 / 5136 ms | 0.14× | 557.5 MiB / 579.7 MiB | 0.15× | 21863 | n/a |
|  | yarn | 5/5 | 1519 / 1559 ms | 0.43× | 661.6 MiB / 687.4 MiB | 0.12× | 20303 | n/a |
|  | aube | 5/5 | 746 / 795 ms | 0.88× | 352.6 MiB / 360.7 MiB | 0.23× | 20618 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 19 / 19 ms | 1.00× | 30.1 MiB / 30.3 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 22 / 22 ms | 0.86× | 31.1 MiB / 31.2 MiB | 0.97× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 65 / 75 ms | 0.29× | 21.0 MiB / 21.1 MiB | 1.44× | 20159 | n/a |
|  | pnpm | 5/5 | 131 / 133 ms | 0.15× | 124.0 MiB / 127.9 MiB | 0.24× | 20710 | n/a |
|  | pnpm13 | 5/5 | 47 / 52 ms | 0.40× | 155.9 MiB / 158.0 MiB | 0.19× | 132 | n/a |
|  | npm | 5/5 | 4143 / 4190 ms | 0.00× | 1037.9 MiB / 1051.1 MiB | 0.03× | 20156 | n/a |
|  | nub | 5/5 | 131 / 132 ms | 0.15× | 115.4 MiB / 123.4 MiB | 0.26× | 20651 | n/a |
|  | deno | 5/5 | 124 / 136 ms | 0.15× | 31.4 MiB / 31.5 MiB | 0.96× | 20799 | n/a |
|  | upm | 5/5 | 140 / 144 ms | 0.14× | 112.5 MiB / 114.4 MiB | 0.27× | 21863 | n/a |
|  | yarn | 5/5 | 332 / 354 ms | 0.06× | 246.2 MiB / 248.2 MiB | 0.12× | 20303 | n/a |
|  | aube | 5/5 | 93 / 95 ms | 0.20× | 100.1 MiB / 112.0 MiB | 0.30× | 20618 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 5 / 5 ms | 1.00× | 16.3 MiB / 16.3 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 4 / 5 ms | 1.25× | 16.6 MiB / 16.6 MiB | 0.98× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 6 / 8 ms | 0.83× | 19.6 MiB / 19.7 MiB | 0.83× | 20159 | n/a |
|  | pnpm | 5/5 | 11 / 12 ms | 0.45× | 36.2 MiB / 36.2 MiB | 0.45× | 20710 | n/a |
|  | pnpm13 | 5/5 | 680 / 807 ms | 0.01× | 344.5 MiB / 352.7 MiB | 0.05× | 132 | n/a |
|  | npm | 5/5 | 3596 / 3920 ms | 0.00× | 461.7 MiB / 463.3 MiB | 0.04× | 20157 | n/a |
|  | nub | 5/5 | 13 / 13 ms | 0.38× | 32.8 MiB / 32.9 MiB | 0.50× | 20651 | n/a |
|  | deno | 5/5 | 10 / 12 ms | 0.50× | 26.4 MiB / 26.4 MiB | 0.62× | 20799 | n/a |
|  | upm | 5/5 | 25 / 26 ms | 0.20× | 51.4 MiB / 51.5 MiB | 0.32× | 21863 | n/a |
|  | yarn | 5/5 | 1367 / 1429 ms | 0.00× | 652.1 MiB / 677.6 MiB | 0.02× | 20303 | n/a |
|  | aube | 5/5 | 5 / 6 ms | 1.00× | 22.2 MiB / 25.4 MiB | 0.73× | 20808 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 5 / 5 ms | 1.00× | 16.3 MiB / 16.3 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 4 / 5 ms | 1.25× | 16.5 MiB / 16.6 MiB | 0.99× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 6 / 7 ms | 0.83× | 19.6 MiB / 19.7 MiB | 0.83× | 20159 | n/a |
|  | pnpm | 5/5 | 10 / 11 ms | 0.50× | 36.3 MiB / 36.4 MiB | 0.45× | 20710 | n/a |
|  | pnpm13 | 5/5 | 52 / 55 ms | 0.10× | 158.9 MiB / 164.9 MiB | 0.10× | 132 | n/a |
|  | npm | 5/5 | 737 / 741 ms | 0.01× | 461.5 MiB / 486.4 MiB | 0.04× | 20157 | n/a |
|  | nub | 5/5 | 13 / 14 ms | 0.38× | 33.0 MiB / 35.4 MiB | 0.49× | 20651 | n/a |
|  | deno | 5/5 | 10 / 10 ms | 0.50× | 26.4 MiB / 26.5 MiB | 0.62× | 20799 | n/a |
|  | upm | 5/5 | 25 / 26 ms | 0.20× | 51.4 MiB / 51.6 MiB | 0.32× | 21863 | n/a |
|  | yarn | 5/5 | 7 / 7 ms | 0.71× | 15.8 MiB / 16.0 MiB | 1.03× | 20303 | n/a |
|  | aube | 5/5 | 6 / 8 ms | 0.83× | 24.3 MiB / 26.4 MiB | 0.67× | 20808 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 543 / 562 ms<br>body 534 / 550 ms | 2 / 2 | 0.0 ms / 543.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| First install, ever | lpm-stable | pipeline 358 / 359 ms<br>body 348 / 350 ms | 2 / 2 | 0.0 ms / 358.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 0 / 0 ms<br>body 577 / 587 ms | 2 / 2 | 0.0 ms / 586.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| CI without a cache | lpm-stable | pipeline 0 / 0 ms<br>body 419 / 426 ms | 2 / 2 | 0.0 ms / 428.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
