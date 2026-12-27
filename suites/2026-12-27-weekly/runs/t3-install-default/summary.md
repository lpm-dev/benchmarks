# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Product security and release-age defaults. Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Manager order: random per comparison group and reversed in the next sample, seed `9dbedec9ba1d86559101648203a3cd1f` (shuffle-reverse-pairs-v1)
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
- vlt: 1.10.1 (`d7af940e3d1cb87fb6843b21220e6d5e8243a752c6c1f07176c88c3912f11b35`)
- upm: 1.5.1 (`99f34e8e9ef7cde27d7c82fd7f741f91856f92e0a6b576cfd764ede56d9c6dea`)
- yarn: 6.0.0-rc.25 (`2721bdc55d46879c2d691655f703a6de41067430351c592c3ae59c8ec0e6c6d8`)
- aube: 2.13.0 linux-arm64 (2026-12-20) (`7b32fe235e7ba2201765c779d4d9c7a5cb7442378250dd29f44279d56d54680c`)
- Host: unknown, 15941.5 MiB RAM, linux-arm64, filesystem ext4
- Timing: scored wall/RSS samples omit timing instrumentation; separate LPM-only diagnostics use --timing with trace detail
- Scripts: install scripts disabled for every manager (LPM --policy=deny + staged project install lifecycle scripts stripped)

| Scenario | Manager | Successes / attempts | Wall median / p95 | LPM/manager wall | RSS median / p95 | LPM/manager RSS | node_modules entries (median) | LPM resolve / fetch / link median |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 732 / 976 ms | 1.00× | 105.0 MiB / 107.9 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 766 / 861 ms | 0.96× | 102.0 MiB / 106.0 MiB | 1.03× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 921 / 1047 ms | 0.79× | 198.5 MiB / 225.7 MiB | 0.53× | 20159 | n/a |
|  | pnpm | 5/5 | 1702 / 1976 ms | 0.43× | 420.9 MiB / 463.1 MiB | 0.25× | 20710 | n/a |
|  | pnpm13 | 5/5 | 1804 / 1998 ms | 0.41× | 764.5 MiB / 798.7 MiB | 0.14× | 132 | n/a |
|  | npm | 5/5 | 17071 / 17349 ms | 0.04× | 487.8 MiB / 511.6 MiB | 0.22× | 20192 | n/a |
|  | nub | 5/5 | 4656 / 4726 ms | 0.16× | 1221.3 MiB / 1273.7 MiB | 0.09× | 20651 | n/a |
|  | deno | 5/5 | 3929 / 4350 ms | 0.19× | 741.5 MiB / 841.8 MiB | 0.14× | 20799 | n/a |
|  | vlt | 5/5 | 6540 / 6688 ms | 0.11× | 982.0 MiB / 1043.6 MiB | 0.11× | 20674 | n/a |
|  | upm | 5/5 | 4522 / 4761 ms | 0.16× | 791.3 MiB / 801.7 MiB | 0.13× | 21875 | n/a |
|  | yarn | 5/5 | 3259 / 3268 ms | 0.22× | 1071.8 MiB / 1106.0 MiB | 0.10× | 20314 | n/a |
|  | aube | 5/5 | 4215 / 5029 ms | 0.17× | 910.9 MiB / 917.4 MiB | 0.12× | 20808 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 46 / 50 ms | 1.00× | 38.5 MiB / 39.2 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 51 / 52 ms | 0.90× | 39.4 MiB / 39.4 MiB | 0.98× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 119 / 120 ms | 0.39× | 61.3 MiB / 61.8 MiB | 0.63× | 20159 | n/a |
|  | pnpm | 5/5 | 265 / 275 ms | 0.17× | 310.3 MiB / 357.9 MiB | 0.12× | 20710 | n/a |
|  | pnpm13 | 5/5 | 200 / 202 ms | 0.23× | 461.5 MiB / 486.1 MiB | 0.08× | 132 | n/a |
|  | npm | 5/5 | 9170 / 9286 ms | 0.01× | 842.5 MiB / 843.8 MiB | 0.05× | 20192 | n/a |
|  | nub | 5/5 | 1072 / 1362 ms | 0.04× | 496.0 MiB / 514.2 MiB | 0.08× | 20651 | n/a |
|  | deno | 5/5 | 300 / 316 ms | 0.15× | 225.6 MiB / 226.9 MiB | 0.17× | 20799 | n/a |
|  | vlt | 5/5 | 651 / 674 ms | 0.07× | 147.0 MiB / 147.5 MiB | 0.26× | 20674 | n/a |
|  | upm | 5/5 | 310 / 317 ms | 0.15× | 135.1 MiB / 137.6 MiB | 0.28× | 21875 | n/a |
|  | yarn | 5/5 | 918 / 934 ms | 0.05× | 470.0 MiB / 494.8 MiB | 0.08× | 20314 | n/a |
|  | aube | 5/5 | 287 / 299 ms | 0.16× | 558.9 MiB / 569.0 MiB | 0.07× | 20808 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 156 / 299 ms | 1.00× | 46.9 MiB / 47.1 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 162 / 202 ms | 0.96× | 47.9 MiB / 48.1 MiB | 0.98× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 260 / 267 ms | 0.60× | 72.5 MiB / 75.5 MiB | 0.65× | 20159 | n/a |
|  | pnpm | 5/5 | 261 / 270 ms | 0.60× | 328.8 MiB / 339.2 MiB | 0.14× | 20710 | n/a |
|  | pnpm13 | 5/5 | 195 / 207 ms | 0.80× | 443.3 MiB / 463.4 MiB | 0.11× | 132 | n/a |
|  | npm | 5/5 | 11046 / 11305 ms | 0.01× | 845.6 MiB / 846.5 MiB | 0.06× | 20192 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 154 / 213 ms | 1.00× | 46.9 MiB / 47.3 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 222 / 250 ms | 0.69× | 47.8 MiB / 48.1 MiB | 0.98× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 259 / 274 ms | 0.59× | 72.7 MiB / 73.7 MiB | 0.64× | 20159 | n/a |
|  | pnpm | 5/5 | 359 / 414 ms | 0.43× | 293.9 MiB / 317.4 MiB | 0.16× | 20710 | n/a |
|  | pnpm13 | 5/5 | 295 / 304 ms | 0.52× | 450.3 MiB / 508.8 MiB | 0.10× | 132 | n/a |
|  | npm | 5/5 | 10980 / 11453 ms | 0.01× | 843.5 MiB / 845.2 MiB | 0.06× | 20192 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 613 / 624 ms | 1.00× | 85.2 MiB / 92.9 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 592 / 626 ms | 1.04× | 94.6 MiB / 99.3 MiB | 0.90× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 732 / 758 ms | 0.84× | 84.4 MiB / 103.5 MiB | 1.01× | 20159 | n/a |
|  | pnpm | 5/5 | 1566 / 1989 ms | 0.39× | 428.7 MiB / 438.1 MiB | 0.20× | 20710 | n/a |
|  | pnpm13 | 5/5 | 1444 / 2022 ms | 0.42× | 714.3 MiB / 716.5 MiB | 0.12× | 132 | n/a |
|  | npm | 5/5 | 8365 / 8669 ms | 0.07× | 432.9 MiB / 455.0 MiB | 0.20× | 20156 | n/a |
|  | nub | 5/5 | 1192 / 1246 ms | 0.51× | 833.1 MiB / 875.6 MiB | 0.10× | 20651 | n/a |
|  | deno | 5/5 | 1942 / 1991 ms | 0.32× | 518.2 MiB / 529.8 MiB | 0.16× | 20799 | n/a |
|  | vlt | 5/5 | 2243 / 2449 ms | 0.27× | 704.2 MiB / 733.7 MiB | 0.12× | 20674 | n/a |
|  | upm | 5/5 | 4275 / 4486 ms | 0.14× | 559.7 MiB / 580.9 MiB | 0.15× | 21875 | n/a |
|  | yarn | 5/5 | 1736 / 1746 ms | 0.35× | 669.9 MiB / 681.1 MiB | 0.13× | 20314 | n/a |
|  | aube | 5/5 | 883 / 931 ms | 0.69× | 368.7 MiB / 374.7 MiB | 0.23× | 20618 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 28 / 29 ms | 1.00× | 29.3 MiB / 29.6 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 33 / 37 ms | 0.85× | 30.4 MiB / 30.6 MiB | 0.96× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 84 / 96 ms | 0.33× | 20.8 MiB / 20.8 MiB | 1.41× | 20159 | n/a |
|  | pnpm | 5/5 | 179 / 192 ms | 0.16× | 123.6 MiB / 125.8 MiB | 0.24× | 20710 | n/a |
|  | pnpm13 | 5/5 | 75 / 76 ms | 0.37× | 154.0 MiB / 159.9 MiB | 0.19× | 132 | n/a |
|  | npm | 5/5 | 6603 / 6805 ms | 0.00× | 755.5 MiB / 772.9 MiB | 0.04× | 20156 | n/a |
|  | nub | 5/5 | 182 / 184 ms | 0.15× | 115.3 MiB / 121.3 MiB | 0.25× | 20651 | n/a |
|  | deno | 5/5 | 166 / 172 ms | 0.17× | 31.2 MiB / 31.4 MiB | 0.94× | 20799 | n/a |
|  | vlt | 5/5 | 518 / 552 ms | 0.05× | 118.3 MiB / 118.7 MiB | 0.25× | 20674 | n/a |
|  | upm | 5/5 | 219 / 221 ms | 0.13× | 113.1 MiB / 114.4 MiB | 0.26× | 21875 | n/a |
|  | yarn | 5/5 | 390 / 403 ms | 0.07× | 246.8 MiB / 247.5 MiB | 0.12× | 20314 | n/a |
|  | aube | 5/5 | 120 / 126 ms | 0.23× | 100.1 MiB / 104.0 MiB | 0.29× | 20618 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 7 / 7 ms | 1.00× | 15.7 MiB / 15.7 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 6 / 7 ms | 1.17× | 15.9 MiB / 15.9 MiB | 0.99× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 9 / 12 ms | 0.78× | 19.6 MiB / 19.6 MiB | 0.80× | 20159 | n/a |
|  | pnpm | 5/5 | 16 / 19 ms | 0.44× | 36.1 MiB / 39.8 MiB | 0.44× | 20710 | n/a |
|  | pnpm13 | 5/5 | 866 / 889 ms | 0.01× | 356.7 MiB / 384.5 MiB | 0.04× | 132 | n/a |
|  | npm | 5/5 | 1071 / 1084 ms | 0.01× | 184.3 MiB / 184.6 MiB | 0.09× | 20157 | n/a |
|  | nub | 5/5 | 17 / 20 ms | 0.41× | 32.9 MiB / 33.4 MiB | 0.48× | 20651 | n/a |
|  | deno | 5/5 | 17 / 18 ms | 0.41× | 26.4 MiB / 26.4 MiB | 0.60× | 20799 | n/a |
|  | vlt | 5/5 | 254 / 261 ms | 0.03× | 97.0 MiB / 97.6 MiB | 0.16× | 20674 | n/a |
|  | upm | 5/5 | 40 / 41 ms | 0.17× | 51.4 MiB / 51.6 MiB | 0.31× | 21875 | n/a |
|  | yarn | 5/5 | 1588 / 1607 ms | 0.00× | 663.7 MiB / 673.0 MiB | 0.02× | 20314 | n/a |
|  | aube | 5/5 | 8 / 9 ms | 0.88× | 24.4 MiB / 26.4 MiB | 0.65× | 20808 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 7 / 7 ms | 1.00× | 15.7 MiB / 15.7 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 6 / 7 ms | 1.17× | 15.9 MiB / 15.9 MiB | 0.99× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 9 / 10 ms | 0.78× | 19.6 MiB / 19.6 MiB | 0.80× | 20159 | n/a |
|  | pnpm | 5/5 | 16 / 16 ms | 0.44× | 36.1 MiB / 36.1 MiB | 0.44× | 20710 | n/a |
|  | pnpm13 | 5/5 | 74 / 84 ms | 0.09× | 163.0 MiB / 169.1 MiB | 0.10× | 132 | n/a |
|  | npm | 5/5 | 708 / 736 ms | 0.01× | 156.7 MiB / 158.7 MiB | 0.10× | 20157 | n/a |
|  | nub | 5/5 | 17 / 19 ms | 0.41× | 33.0 MiB / 34.9 MiB | 0.48× | 20651 | n/a |
|  | deno | 5/5 | 16 / 18 ms | 0.44× | 26.3 MiB / 26.4 MiB | 0.60× | 20799 | n/a |
|  | vlt | 5/5 | 261 / 272 ms | 0.03× | 96.7 MiB / 97.4 MiB | 0.16× | 20674 | n/a |
|  | upm | 5/5 | 39 / 40 ms | 0.18× | 51.3 MiB / 51.4 MiB | 0.31× | 21875 | n/a |
|  | yarn | 5/5 | 9 / 10 ms | 0.78× | 15.7 MiB / 15.8 MiB | 1.00× | 20314 | n/a |
|  | aube | 5/5 | 7 / 8 ms | 1.00× | 21.6 MiB / 26.4 MiB | 0.73× | 20808 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 646 / 657 ms<br>body 633 / 644 ms | 2 / 2 | 0.0 ms / 646.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| First install, ever | lpm-stable | pipeline 611 / 628 ms<br>body 598 / 610 ms | 2 / 2 | 0.0 ms / 611.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 0 / 0 ms<br>body 538 / 541 ms | 2 / 2 | 0.0 ms / 525.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| CI without a cache | lpm-stable | pipeline 0 / 0 ms<br>body 523 / 525 ms | 2 / 2 | 0.0 ms / 535.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
