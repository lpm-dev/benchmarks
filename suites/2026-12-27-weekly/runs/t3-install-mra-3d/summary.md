# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Explicit min-release-age override: 3d (259200s; LPM policy: strict). Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Min release age: 3d (259200s; LPM policy: strict)
- Manager order: random per comparison group and reversed in the next sample, seed `83821c483c9c670c4cb7d6b2fec10733` (shuffle-reverse-pairs-v1)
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
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 927 / 1009 ms | 1.00× | 165.1 MiB / 171.4 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 937 / 945 ms | 0.99× | 166.2 MiB / 173.3 MiB | 0.99× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 3440 / 3486 ms | 0.27× | 292.5 MiB / 297.9 MiB | 0.56× | 20159 | n/a |
|  | pnpm | 5/5 | 1743 / 1944 ms | 0.53× | 433.8 MiB / 456.7 MiB | 0.38× | 20710 | n/a |
|  | pnpm13 | 5/5 | 1712 / 1768 ms | 0.54× | 787.8 MiB / 825.8 MiB | 0.21× | 132 | n/a |
|  | npm | 5/5 | 17355 / 17684 ms | 0.05× | 670.9 MiB / 674.0 MiB | 0.25× | 20192 | n/a |
|  | nub | 5/5 | 4567 / 5278 ms | 0.20× | 1054.0 MiB / 1091.6 MiB | 0.16× | 20651 | n/a |
|  | deno | 5/5 | 3640 / 4010 ms | 0.25× | 770.1 MiB / 850.0 MiB | 0.21× | 20799 | n/a |
|  | upm | 5/5 | 3437 / 3558 ms | 0.27× | 807.2 MiB / 829.6 MiB | 0.20× | 21875 | n/a |
|  | yarn | 5/5 | 3189 / 3883 ms | 0.29× | 1054.7 MiB / 1104.9 MiB | 0.16× | 20314 | n/a |
|  | aube | 5/5 | 4020 / 4733 ms | 0.23× | 908.2 MiB / 921.8 MiB | 0.18× | 20808 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 72 / 82 ms | 1.00× | 56.2 MiB / 56.8 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 73 / 87 ms | 0.99× | 56.1 MiB / 56.7 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 115 / 116 ms | 0.63× | 61.3 MiB / 62.0 MiB | 0.92× | 20159 | n/a |
|  | pnpm | 5/5 | 260 / 284 ms | 0.28× | 319.3 MiB / 328.1 MiB | 0.18× | 20710 | n/a |
|  | pnpm13 | 5/5 | 190 / 199 ms | 0.38× | 465.2 MiB / 560.3 MiB | 0.12× | 132 | n/a |
|  | npm | 5/5 | 9795 / 9952 ms | 0.01× | 1106.7 MiB / 1109.1 MiB | 0.05× | 20192 | n/a |
|  | nub | 5/5 | 1368 / 1456 ms | 0.05× | 555.9 MiB / 564.5 MiB | 0.10× | 20651 | n/a |
|  | deno | 5/5 | 307 / 322 ms | 0.23× | 226.8 MiB / 227.6 MiB | 0.25× | 20799 | n/a |
|  | upm | 5/5 | 293 / 301 ms | 0.25× | 133.9 MiB / 136.7 MiB | 0.42× | 21875 | n/a |
|  | yarn | 5/5 | 897 / 927 ms | 0.08× | 461.2 MiB / 496.1 MiB | 0.12× | 20314 | n/a |
|  | aube | 5/5 | 298 / 315 ms | 0.24× | 563.0 MiB / 571.2 MiB | 0.10× | 20808 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 335 / 480 ms | 1.00× | 75.2 MiB / 76.0 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 279 / 437 ms | 1.20× | 76.4 MiB / 76.6 MiB | 0.99× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 244 / 310 ms | 1.37× | 72.7 MiB / 73.8 MiB | 1.03× | 20159 | n/a |
|  | pnpm | 5/5 | 259 / 286 ms | 1.29× | 308.8 MiB / 355.1 MiB | 0.24× | 20710 | n/a |
|  | pnpm13 | 5/5 | 210 / 218 ms | 1.60× | 460.8 MiB / 515.5 MiB | 0.16× | 132 | n/a |
|  | npm | 5/5 | 11436 / 11621 ms | 0.03× | 1107.6 MiB / 1120.2 MiB | 0.07× | 20192 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 365 / 383 ms | 1.00× | 76.8 MiB / 77.3 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 360 / 393 ms | 1.01× | 77.6 MiB / 78.2 MiB | 0.99× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 236 / 293 ms | 1.55× | 72.6 MiB / 73.8 MiB | 1.06× | 20159 | n/a |
|  | pnpm | 5/5 | 342 / 358 ms | 1.07× | 317.8 MiB / 336.9 MiB | 0.24× | 20710 | n/a |
|  | pnpm13 | 5/5 | 268 / 272 ms | 1.36× | 436.6 MiB / 488.5 MiB | 0.18× | 132 | n/a |
|  | npm | 5/5 | 11299 / 11355 ms | 0.03× | 1106.6 MiB / 1108.1 MiB | 0.07× | 20192 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 567 / 643 ms | 1.00× | 92.3 MiB / 94.6 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 584 / 606 ms | 0.97× | 102.1 MiB / 104.8 MiB | 0.90× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 638 / 668 ms | 0.89× | 110.0 MiB / 111.2 MiB | 0.84× | 20159 | n/a |
|  | pnpm | 5/5 | 1450 / 1479 ms | 0.39× | 424.5 MiB / 456.8 MiB | 0.22× | 20710 | n/a |
|  | pnpm13 | 5/5 | 1427 / 1532 ms | 0.40× | 688.2 MiB / 732.2 MiB | 0.13× | 132 | n/a |
|  | npm | 5/5 | 9099 / 9282 ms | 0.06× | 642.2 MiB / 654.6 MiB | 0.14× | 20156 | n/a |
|  | nub | 5/5 | 1183 / 1227 ms | 0.48× | 873.5 MiB / 877.5 MiB | 0.11× | 20651 | n/a |
|  | deno | 5/5 | 1510 / 1607 ms | 0.38× | 525.5 MiB / 544.1 MiB | 0.18× | 20799 | n/a |
|  | upm | 5/5 | 2522 / 2770 ms | 0.22× | 593.2 MiB / 601.2 MiB | 0.16× | 21875 | n/a |
|  | yarn | 5/5 | 1599 / 1624 ms | 0.35× | 671.1 MiB / 672.7 MiB | 0.14× | 20314 | n/a |
|  | aube | 5/5 | 859 / 871 ms | 0.66× | 352.7 MiB / 390.6 MiB | 0.26× | 20618 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 29 / 30 ms | 1.00× | 30.1 MiB / 30.3 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 33 / 35 ms | 0.88× | 31.1 MiB / 31.2 MiB | 0.97× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 89 / 95 ms | 0.33× | 20.8 MiB / 21.0 MiB | 1.44× | 20159 | n/a |
|  | pnpm | 5/5 | 178 / 193 ms | 0.16× | 127.8 MiB / 131.8 MiB | 0.24× | 20710 | n/a |
|  | pnpm13 | 5/5 | 74 / 78 ms | 0.39× | 156.0 MiB / 159.9 MiB | 0.19× | 132 | n/a |
|  | npm | 5/5 | 7203 / 7387 ms | 0.00× | 1044.7 MiB / 1049.4 MiB | 0.03× | 20156 | n/a |
|  | nub | 5/5 | 176 / 179 ms | 0.16× | 115.3 MiB / 127.2 MiB | 0.26× | 20651 | n/a |
|  | deno | 5/5 | 171 / 173 ms | 0.17× | 31.3 MiB / 31.6 MiB | 0.96× | 20799 | n/a |
|  | upm | 5/5 | 207 / 212 ms | 0.14× | 112.6 MiB / 113.6 MiB | 0.27× | 21875 | n/a |
|  | yarn | 5/5 | 366 / 384 ms | 0.08× | 247.2 MiB / 248.7 MiB | 0.12× | 20314 | n/a |
|  | aube | 5/5 | 120 / 122 ms | 0.24× | 96.0 MiB / 108.0 MiB | 0.31× | 20618 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 7 / 7 ms | 1.00× | 16.3 MiB / 16.3 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 7 ms | 1.00× | 16.5 MiB / 16.6 MiB | 0.99× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 9 / 10 ms | 0.78× | 19.7 MiB / 19.7 MiB | 0.83× | 20159 | n/a |
|  | pnpm | 5/5 | 15 / 16 ms | 0.47× | 36.2 MiB / 36.2 MiB | 0.45× | 20710 | n/a |
|  | pnpm13 | 5/5 | 780 / 863 ms | 0.01× | 362.8 MiB / 370.5 MiB | 0.04× | 132 | n/a |
|  | npm | 5/5 | 4025 / 4574 ms | 0.00× | 463.6 MiB / 474.3 MiB | 0.04× | 20157 | n/a |
|  | nub | 5/5 | 17 / 18 ms | 0.41× | 32.9 MiB / 34.2 MiB | 0.50× | 20651 | n/a |
|  | deno | 5/5 | 16 / 17 ms | 0.44× | 26.4 MiB / 26.5 MiB | 0.62× | 20799 | n/a |
|  | upm | 5/5 | 39 / 40 ms | 0.18× | 51.4 MiB / 51.5 MiB | 0.32× | 21875 | n/a |
|  | yarn | 5/5 | 1437 / 1494 ms | 0.00× | 665.3 MiB / 692.1 MiB | 0.02× | 20314 | n/a |
|  | aube | 5/5 | 8 / 9 ms | 0.88× | 24.4 MiB / 26.5 MiB | 0.67× | 20808 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 7 / 7 ms | 1.00× | 16.3 MiB / 16.3 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 7 ms | 1.00× | 16.5 MiB / 16.6 MiB | 0.99× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 9 / 9 ms | 0.78× | 19.4 MiB / 19.6 MiB | 0.84× | 20159 | n/a |
|  | pnpm | 5/5 | 15 / 18 ms | 0.47× | 36.3 MiB / 36.3 MiB | 0.45× | 20710 | n/a |
|  | pnpm13 | 5/5 | 74 / 81 ms | 0.09× | 163.1 MiB / 165.0 MiB | 0.10× | 132 | n/a |
|  | npm | 5/5 | 1161 / 1175 ms | 0.01× | 459.2 MiB / 488.1 MiB | 0.04× | 20157 | n/a |
|  | nub | 5/5 | 18 / 19 ms | 0.39× | 32.9 MiB / 33.5 MiB | 0.50× | 20651 | n/a |
|  | deno | 5/5 | 15 / 16 ms | 0.47× | 26.3 MiB / 26.5 MiB | 0.62× | 20799 | n/a |
|  | upm | 5/5 | 38 / 41 ms | 0.18× | 51.4 MiB / 51.4 MiB | 0.32× | 21875 | n/a |
|  | yarn | 5/5 | 9 / 10 ms | 0.78× | 15.7 MiB / 16.0 MiB | 1.03× | 20314 | n/a |
|  | aube | 5/5 | 8 / 11 ms | 0.88× | 22.7 MiB / 26.3 MiB | 0.72× | 20808 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 454 / 469 ms<br>body 441 / 457 ms | 2 / 2 | 0.0 ms / 454.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| First install, ever | lpm-stable | pipeline 425 / 523 ms<br>body 412 / 510 ms | 2 / 2 | 0.0 ms / 425.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 0 / 0 ms<br>body 503 / 516 ms | 2 / 2 | 0.0 ms / 184.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| CI without a cache | lpm-stable | pipeline 0 / 0 ms<br>body 518 / 524 ms | 2 / 2 | 0.0 ms / 504.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
