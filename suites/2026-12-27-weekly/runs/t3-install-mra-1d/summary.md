# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Explicit min-release-age override: 1d (86400s; LPM policy: strict). Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Min release age: 1d (86400s; LPM policy: strict)
- Manager order: random per comparison group and reversed in the next sample, seed `1ac9b2e0ddf2afdbce223a2640f05690` (shuffle-reverse-pairs-v1)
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
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 1152 / 1245 ms | 1.00× | 158.1 MiB / 162.9 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1107 / 1174 ms | 1.04× | 153.8 MiB / 172.9 MiB | 1.03× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 3492 / 4134 ms | 0.33× | 290.6 MiB / 305.4 MiB | 0.54× | 20159 | n/a |
|  | pnpm | 5/5 | 1661 / 1754 ms | 0.69× | 420.4 MiB / 463.4 MiB | 0.38× | 20710 | n/a |
|  | pnpm13 | 5/5 | 1732 / 1829 ms | 0.67× | 783.9 MiB / 816.6 MiB | 0.20× | 132 | n/a |
|  | npm | 5/5 | 17924 / 19033 ms | 0.06× | 636.4 MiB / 670.6 MiB | 0.25× | 20192 | n/a |
|  | nub | 5/5 | 4475 / 4656 ms | 0.26× | 1143.8 MiB / 1197.4 MiB | 0.14× | 20651 | n/a |
|  | deno | 5/5 | 4021 / 4388 ms | 0.29× | 688.8 MiB / 764.2 MiB | 0.23× | 20799 | n/a |
|  | upm | 5/5 | 7423 / 7829 ms | 0.16× | 801.0 MiB / 814.6 MiB | 0.20× | 21875 | n/a |
|  | yarn | 5/5 | 3132 / 3494 ms | 0.37× | 1041.3 MiB / 1098.9 MiB | 0.15× | 20314 | n/a |
|  | aube | 5/5 | 3980 / 4045 ms | 0.29× | 906.1 MiB / 947.3 MiB | 0.17× | 20808 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 72 / 76 ms | 1.00× | 55.6 MiB / 56.9 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 72 / 77 ms | 1.00× | 56.2 MiB / 56.9 MiB | 0.99× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 116 / 123 ms | 0.62× | 61.4 MiB / 61.8 MiB | 0.91× | 20159 | n/a |
|  | pnpm | 5/5 | 265 / 276 ms | 0.27× | 303.8 MiB / 332.3 MiB | 0.18× | 20710 | n/a |
|  | pnpm13 | 5/5 | 188 / 197 ms | 0.38× | 478.0 MiB / 499.2 MiB | 0.12× | 132 | n/a |
|  | npm | 5/5 | 9886 / 10046 ms | 0.01× | 1105.5 MiB / 1108.7 MiB | 0.05× | 20192 | n/a |
|  | nub | 5/5 | 1088 / 1284 ms | 0.07× | 501.8 MiB / 505.8 MiB | 0.11× | 20651 | n/a |
|  | deno | 5/5 | 315 / 319 ms | 0.23× | 226.1 MiB / 227.2 MiB | 0.25× | 20799 | n/a |
|  | upm | 5/5 | 303 / 316 ms | 0.24× | 133.1 MiB / 134.3 MiB | 0.42× | 21875 | n/a |
|  | yarn | 5/5 | 918 / 933 ms | 0.08× | 475.2 MiB / 486.2 MiB | 0.12× | 20314 | n/a |
|  | aube | 5/5 | 283 / 294 ms | 0.25× | 547.2 MiB / 553.1 MiB | 0.10× | 20808 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 371 / 480 ms | 1.00× | 75.1 MiB / 75.7 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 387 / 424 ms | 0.96× | 76.2 MiB / 76.5 MiB | 0.99× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 300 / 329 ms | 1.24× | 74.1 MiB / 76.3 MiB | 1.01× | 20159 | n/a |
|  | pnpm | 5/5 | 266 / 273 ms | 1.39× | 314.6 MiB / 362.2 MiB | 0.24× | 20710 | n/a |
|  | pnpm13 | 5/5 | 195 / 195 ms | 1.90× | 479.6 MiB / 490.7 MiB | 0.16× | 132 | n/a |
|  | npm | 5/5 | 12373 / 12458 ms | 0.03× | 1104.9 MiB / 1107.8 MiB | 0.07× | 20192 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 456 / 470 ms | 1.00× | 76.7 MiB / 76.9 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 481 / 539 ms | 0.95× | 77.8 MiB / 78.1 MiB | 0.99× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 283 / 341 ms | 1.61× | 73.5 MiB / 75.6 MiB | 1.04× | 20159 | n/a |
|  | pnpm | 5/5 | 392 / 465 ms | 1.16× | 328.3 MiB / 354.9 MiB | 0.23× | 20710 | n/a |
|  | pnpm13 | 5/5 | 326 / 361 ms | 1.40× | 424.4 MiB / 429.7 MiB | 0.18× | 132 | n/a |
|  | npm | 5/5 | 12510 / 12558 ms | 0.04× | 1107.7 MiB / 1129.2 MiB | 0.07× | 20192 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 813 / 859 ms | 1.00× | 85.0 MiB / 87.6 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 618 / 645 ms | 1.32× | 95.7 MiB / 107.7 MiB | 0.89× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 683 / 952 ms | 1.19× | 123.1 MiB / 134.6 MiB | 0.69× | 20159 | n/a |
|  | pnpm | 5/5 | 1649 / 1802 ms | 0.49× | 409.7 MiB / 445.5 MiB | 0.21× | 20710 | n/a |
|  | pnpm13 | 5/5 | 1437 / 1556 ms | 0.57× | 698.2 MiB / 734.2 MiB | 0.12× | 132 | n/a |
|  | npm | 5/5 | 9544 / 9695 ms | 0.09× | 636.7 MiB / 650.7 MiB | 0.13× | 20156 | n/a |
|  | nub | 5/5 | 1245 / 1301 ms | 0.65× | 827.0 MiB / 869.1 MiB | 0.10× | 20651 | n/a |
|  | deno | 5/5 | 2395 / 2483 ms | 0.34× | 480.4 MiB / 494.6 MiB | 0.18× | 20799 | n/a |
|  | upm | 5/5 | 7425 / 7773 ms | 0.11× | 549.4 MiB / 562.1 MiB | 0.15× | 21875 | n/a |
|  | yarn | 5/5 | 1822 / 1909 ms | 0.45× | 671.0 MiB / 684.6 MiB | 0.13× | 20314 | n/a |
|  | aube | 5/5 | 919 / 930 ms | 0.88× | 368.7 MiB / 372.8 MiB | 0.23× | 20618 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 29 / 29 ms | 1.00× | 30.2 MiB / 30.2 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 33 / 34 ms | 0.88× | 31.1 MiB / 31.2 MiB | 0.97× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 92 / 96 ms | 0.32× | 20.8 MiB / 20.8 MiB | 1.45× | 20159 | n/a |
|  | pnpm | 5/5 | 186 / 188 ms | 0.16× | 125.9 MiB / 127.9 MiB | 0.24× | 20710 | n/a |
|  | pnpm13 | 5/5 | 73 / 77 ms | 0.40× | 152.0 MiB / 158.0 MiB | 0.20× | 132 | n/a |
|  | npm | 5/5 | 7394 / 7477 ms | 0.00× | 1046.5 MiB / 1064.0 MiB | 0.03× | 20156 | n/a |
|  | nub | 5/5 | 175 / 180 ms | 0.17× | 117.4 MiB / 121.1 MiB | 0.26× | 20651 | n/a |
|  | deno | 5/5 | 175 / 179 ms | 0.17× | 31.5 MiB / 31.5 MiB | 0.96× | 20799 | n/a |
|  | upm | 5/5 | 213 / 230 ms | 0.14× | 110.4 MiB / 113.9 MiB | 0.27× | 21875 | n/a |
|  | yarn | 5/5 | 390 / 405 ms | 0.07× | 247.3 MiB / 249.3 MiB | 0.12× | 20314 | n/a |
|  | aube | 5/5 | 123 / 131 ms | 0.24× | 105.9 MiB / 122.1 MiB | 0.29× | 20618 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 7 / 8 ms | 1.00× | 16.3 MiB / 16.3 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 7 ms | 1.00× | 16.6 MiB / 16.6 MiB | 0.98× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 9 / 10 ms | 0.78× | 19.6 MiB / 19.7 MiB | 0.83× | 20159 | n/a |
|  | pnpm | 5/5 | 18 / 19 ms | 0.39× | 36.2 MiB / 38.2 MiB | 0.45× | 20710 | n/a |
|  | pnpm13 | 5/5 | 870 / 1074 ms | 0.01× | 352.5 MiB / 374.3 MiB | 0.05× | 132 | n/a |
|  | npm | 5/5 | 4048 / 4506 ms | 0.00× | 468.1 MiB / 476.6 MiB | 0.03× | 20157 | n/a |
|  | nub | 5/5 | 18 / 19 ms | 0.39× | 32.8 MiB / 35.4 MiB | 0.50× | 20651 | n/a |
|  | deno | 5/5 | 16 / 18 ms | 0.44× | 26.4 MiB / 26.4 MiB | 0.62× | 20799 | n/a |
|  | upm | 5/5 | 38 / 40 ms | 0.18× | 51.3 MiB / 51.6 MiB | 0.32× | 21875 | n/a |
|  | yarn | 5/5 | 1729 / 1753 ms | 0.00× | 664.9 MiB / 688.7 MiB | 0.02× | 20314 | n/a |
|  | aube | 5/5 | 7 / 10 ms | 1.00× | 24.4 MiB / 26.4 MiB | 0.67× | 20808 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 7 / 8 ms | 1.00× | 16.3 MiB / 16.3 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 7 ms | 1.00× | 16.5 MiB / 16.5 MiB | 0.99× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 10 / 11 ms | 0.70× | 19.6 MiB / 19.7 MiB | 0.83× | 20159 | n/a |
|  | pnpm | 5/5 | 15 / 16 ms | 0.47× | 36.3 MiB / 36.4 MiB | 0.45× | 20710 | n/a |
|  | pnpm13 | 5/5 | 76 / 77 ms | 0.09× | 161.0 MiB / 165.0 MiB | 0.10× | 132 | n/a |
|  | npm | 5/5 | 1170 / 1194 ms | 0.01× | 472.5 MiB / 486.2 MiB | 0.03× | 20157 | n/a |
|  | nub | 5/5 | 18 / 18 ms | 0.39× | 32.9 MiB / 33.6 MiB | 0.50× | 20651 | n/a |
|  | deno | 5/5 | 17 / 18 ms | 0.41× | 26.5 MiB / 26.5 MiB | 0.62× | 20799 | n/a |
|  | upm | 5/5 | 39 / 40 ms | 0.18× | 51.3 MiB / 51.4 MiB | 0.32× | 21875 | n/a |
|  | yarn | 5/5 | 10 / 10 ms | 0.70× | 15.8 MiB / 15.9 MiB | 1.03× | 20314 | n/a |
|  | aube | 5/5 | 8 / 10 ms | 0.88× | 22.5 MiB / 24.4 MiB | 0.72× | 20808 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 617 / 736 ms<br>body 675 / 722 ms | 2 / 2 | 0.0 ms / 643.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| First install, ever | lpm-stable | pipeline 415 / 442 ms<br>body 427 / 486 ms | 2 / 2 | 0.0 ms / 442.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 0 / 0 ms<br>body 697 / 747 ms | 2 / 2 | 0.0 ms / 664.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| CI without a cache | lpm-stable | pipeline 0 / 0 ms<br>body 525 / 547 ms | 2 / 2 | 0.0 ms / 537.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
