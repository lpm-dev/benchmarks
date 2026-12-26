# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Product security and release-age defaults. Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Manager order: random per comparison group and reversed in the next sample, seed `e1e02deeb0840c5fcfa920ce56e5d823` (shuffle-reverse-pairs-v1)
- Fixture SHA-256: `fa994042232e39e73fd1c4436c5e90974b47c4656e9c4a742c3988c6097b9871` (tree `f6b4bd260297c11344d1938eb94dab64d8e00528a509fdb274a3313666943a99`)
- lpm: lpm 0.91.0-nightly.20261225.321.dd2c1a7 (`30c9572bce8503776055b60d5a4889526b4f7e5c723e0a895ad205e0ddb889dc`)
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
- Host: unknown, 15941.4 MiB RAM, linux-arm64, filesystem ext4
- Timing: scored wall/RSS samples omit timing instrumentation; separate LPM-only diagnostics use --timing with trace detail
- Scripts: install scripts disabled for every manager (LPM --policy=deny + staged project install lifecycle scripts stripped)

| Scenario | Manager | Successes / attempts | Wall median / p95 | LPM/manager wall | RSS median / p95 | LPM/manager RSS | node_modules entries (median) | LPM resolve / fetch / link median |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 740 / 876 ms | 1.00× | 103.1 MiB / 108.7 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 738 / 832 ms | 1.00× | 104.8 MiB / 108.0 MiB | 0.98× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 875 / 912 ms | 0.85× | 195.2 MiB / 205.6 MiB | 0.53× | 20159 | n/a |
|  | pnpm | 5/5 | 1712 / 2029 ms | 0.43× | 425.7 MiB / 458.9 MiB | 0.24× | 20710 | n/a |
|  | pnpm13 | 5/5 | 1755 / 1791 ms | 0.42× | 756.8 MiB / 786.8 MiB | 0.14× | 132 | n/a |
|  | npm | 5/5 | 16840 / 17551 ms | 0.04× | 513.3 MiB / 518.7 MiB | 0.20× | 20192 | n/a |
|  | nub | 5/5 | 4831 / 4941 ms | 0.15× | 1061.8 MiB / 1070.5 MiB | 0.10× | 20651 | n/a |
|  | deno | 5/5 | 3233 / 3706 ms | 0.23× | 743.3 MiB / 822.4 MiB | 0.14× | 20799 | n/a |
|  | vlt | 5/5 | 6633 / 7279 ms | 0.11× | 1039.9 MiB / 1057.2 MiB | 0.10× | 20674 | n/a |
|  | upm | 5/5 | 4561 / 4846 ms | 0.16× | 807.4 MiB / 813.7 MiB | 0.13× | 21875 | n/a |
|  | yarn | 5/5 | 3143 / 3685 ms | 0.24× | 1051.5 MiB / 1095.7 MiB | 0.10× | 20314 | n/a |
|  | aube | 5/5 | 3936 / 4458 ms | 0.19× | 912.6 MiB / 963.7 MiB | 0.11× | 20808 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 50 / 53 ms | 1.00× | 38.2 MiB / 39.6 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 51 / 56 ms | 0.98× | 39.7 MiB / 40.0 MiB | 0.96× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 114 / 121 ms | 0.44× | 61.3 MiB / 62.1 MiB | 0.62× | 20159 | n/a |
|  | pnpm | 5/5 | 264 / 277 ms | 0.19× | 320.3 MiB / 370.7 MiB | 0.12× | 20710 | n/a |
|  | pnpm13 | 5/5 | 187 / 198 ms | 0.27× | 491.5 MiB / 555.5 MiB | 0.08× | 132 | n/a |
|  | npm | 5/5 | 9303 / 9554 ms | 0.01× | 843.0 MiB / 844.9 MiB | 0.05× | 20192 | n/a |
|  | nub | 5/5 | 1457 / 1514 ms | 0.03× | 564.6 MiB / 598.6 MiB | 0.07× | 20651 | n/a |
|  | deno | 5/5 | 309 / 322 ms | 0.16× | 223.8 MiB / 226.3 MiB | 0.17× | 20799 | n/a |
|  | vlt | 5/5 | 645 / 680 ms | 0.08× | 146.8 MiB / 146.8 MiB | 0.26× | 20674 | n/a |
|  | upm | 5/5 | 307 / 340 ms | 0.16× | 136.7 MiB / 137.7 MiB | 0.28× | 21875 | n/a |
|  | yarn | 5/5 | 917 / 936 ms | 0.05× | 471.8 MiB / 492.2 MiB | 0.08× | 20314 | n/a |
|  | aube | 5/5 | 314 / 357 ms | 0.16× | 554.9 MiB / 557.1 MiB | 0.07× | 20808 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 201 / 206 ms | 1.00× | 47.6 MiB / 47.8 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 207 / 280 ms | 0.97× | 47.5 MiB / 48.1 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 258 / 260 ms | 0.78× | 74.7 MiB / 75.5 MiB | 0.64× | 20159 | n/a |
|  | pnpm | 5/5 | 255 / 275 ms | 0.79× | 316.5 MiB / 345.6 MiB | 0.15× | 20710 | n/a |
|  | pnpm13 | 5/5 | 200 / 203 ms | 1.00× | 466.2 MiB / 541.0 MiB | 0.10× | 132 | n/a |
|  | npm | 5/5 | 11264 / 11535 ms | 0.02× | 845.0 MiB / 845.9 MiB | 0.06× | 20192 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 191 / 195 ms | 1.00× | 46.9 MiB / 47.7 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 199 / 217 ms | 0.96× | 47.8 MiB / 48.2 MiB | 0.98× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 264 / 372 ms | 0.72× | 74.6 MiB / 79.0 MiB | 0.63× | 20159 | n/a |
|  | pnpm | 5/5 | 378 / 424 ms | 0.51× | 317.5 MiB / 334.1 MiB | 0.15× | 20710 | n/a |
|  | pnpm13 | 5/5 | 286 / 295 ms | 0.67× | 485.9 MiB / 503.5 MiB | 0.10× | 132 | n/a |
|  | npm | 5/5 | 11292 / 11610 ms | 0.02× | 844.5 MiB / 844.9 MiB | 0.06× | 20192 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 623 / 643 ms | 1.00× | 102.0 MiB / 103.8 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 617 / 663 ms | 1.01× | 93.4 MiB / 103.0 MiB | 1.09× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 699 / 737 ms | 0.89× | 81.1 MiB / 114.2 MiB | 1.26× | 20159 | n/a |
|  | pnpm | 5/5 | 1510 / 1567 ms | 0.41× | 418.7 MiB / 482.4 MiB | 0.24× | 20710 | n/a |
|  | pnpm13 | 5/5 | 1472 / 1510 ms | 0.42× | 737.7 MiB / 776.0 MiB | 0.14× | 132 | n/a |
|  | npm | 5/5 | 8470 / 8563 ms | 0.07× | 446.3 MiB / 466.5 MiB | 0.23× | 20156 | n/a |
|  | nub | 5/5 | 1207 / 1251 ms | 0.52× | 833.2 MiB / 879.7 MiB | 0.12× | 20651 | n/a |
|  | deno | 5/5 | 1985 / 3640 ms | 0.31× | 483.7 MiB / 517.2 MiB | 0.21× | 20799 | n/a |
|  | vlt | 5/5 | 2131 / 2209 ms | 0.29× | 710.3 MiB / 739.4 MiB | 0.14× | 20674 | n/a |
|  | upm | 5/5 | 4128 / 4641 ms | 0.15× | 540.2 MiB / 553.2 MiB | 0.19× | 21875 | n/a |
|  | yarn | 5/5 | 1740 / 2050 ms | 0.36× | 675.6 MiB / 691.1 MiB | 0.15× | 20314 | n/a |
|  | aube | 5/5 | 901 / 948 ms | 0.69× | 366.7 MiB / 370.7 MiB | 0.28× | 20618 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 33 / 36 ms | 1.00× | 29.0 MiB / 29.1 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 32 / 33 ms | 1.03× | 30.3 MiB / 30.5 MiB | 0.96× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 94 / 98 ms | 0.35× | 20.8 MiB / 21.0 MiB | 1.39× | 20159 | n/a |
|  | pnpm | 5/5 | 181 / 185 ms | 0.18× | 125.8 MiB / 129.8 MiB | 0.23× | 20710 | n/a |
|  | pnpm13 | 5/5 | 71 / 80 ms | 0.46× | 152.0 MiB / 157.8 MiB | 0.19× | 132 | n/a |
|  | npm | 5/5 | 6782 / 6891 ms | 0.00× | 754.1 MiB / 788.0 MiB | 0.04× | 20156 | n/a |
|  | nub | 5/5 | 174 / 179 ms | 0.19× | 117.4 MiB / 127.3 MiB | 0.25× | 20651 | n/a |
|  | deno | 5/5 | 170 / 182 ms | 0.19× | 31.5 MiB / 31.6 MiB | 0.92× | 20799 | n/a |
|  | vlt | 5/5 | 516 / 581 ms | 0.06× | 117.7 MiB / 118.3 MiB | 0.25× | 20674 | n/a |
|  | upm | 5/5 | 206 / 212 ms | 0.16× | 112.2 MiB / 114.1 MiB | 0.26× | 21875 | n/a |
|  | yarn | 5/5 | 392 / 405 ms | 0.08× | 246.6 MiB / 248.2 MiB | 0.12× | 20314 | n/a |
|  | aube | 5/5 | 120 / 123 ms | 0.28× | 102.0 MiB / 108.2 MiB | 0.28× | 20618 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 7 / 7 ms | 1.00× | 14.7 MiB / 14.7 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 6 / 7 ms | 1.17× | 15.9 MiB / 15.9 MiB | 0.92× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 9 / 11 ms | 0.78× | 19.3 MiB / 19.7 MiB | 0.76× | 20159 | n/a |
|  | pnpm | 5/5 | 14 / 15 ms | 0.50× | 36.1 MiB / 36.1 MiB | 0.41× | 20710 | n/a |
|  | pnpm13 | 5/5 | 827 / 828 ms | 0.01× | 366.4 MiB / 372.5 MiB | 0.04× | 132 | n/a |
|  | npm | 5/5 | 1021 / 1119 ms | 0.01× | 183.1 MiB / 186.5 MiB | 0.08× | 20157 | n/a |
|  | nub | 5/5 | 17 / 18 ms | 0.41× | 32.9 MiB / 33.5 MiB | 0.45× | 20651 | n/a |
|  | deno | 5/5 | 15 / 17 ms | 0.47× | 26.4 MiB / 26.4 MiB | 0.56× | 20799 | n/a |
|  | vlt | 5/5 | 253 / 267 ms | 0.03× | 96.5 MiB / 97.2 MiB | 0.15× | 20674 | n/a |
|  | upm | 5/5 | 38 / 40 ms | 0.18× | 51.4 MiB / 51.6 MiB | 0.29× | 21875 | n/a |
|  | yarn | 5/5 | 1541 / 1610 ms | 0.00× | 679.9 MiB / 692.8 MiB | 0.02× | 20314 | n/a |
|  | aube | 5/5 | 7 / 12 ms | 1.00× | 24.3 MiB / 24.4 MiB | 0.61× | 20808 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 6 / 7 ms | 1.00× | 14.7 MiB / 14.7 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 6 / 7 ms | 1.00× | 15.9 MiB / 15.9 MiB | 0.92× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 9 / 10 ms | 0.67× | 19.6 MiB / 19.8 MiB | 0.75× | 20159 | n/a |
|  | pnpm | 5/5 | 15 / 16 ms | 0.40× | 36.1 MiB / 36.1 MiB | 0.41× | 20710 | n/a |
|  | pnpm13 | 5/5 | 74 / 80 ms | 0.08× | 169.0 MiB / 173.1 MiB | 0.09× | 132 | n/a |
|  | npm | 5/5 | 690 / 717 ms | 0.01× | 156.9 MiB / 158.1 MiB | 0.09× | 20157 | n/a |
|  | nub | 5/5 | 17 / 17 ms | 0.35× | 32.9 MiB / 33.3 MiB | 0.45× | 20651 | n/a |
|  | deno | 5/5 | 15 / 18 ms | 0.40× | 26.3 MiB / 26.4 MiB | 0.56× | 20799 | n/a |
|  | vlt | 5/5 | 254 / 263 ms | 0.02× | 96.4 MiB / 97.1 MiB | 0.15× | 20674 | n/a |
|  | upm | 5/5 | 38 / 40 ms | 0.16× | 51.4 MiB / 51.5 MiB | 0.29× | 21875 | n/a |
|  | yarn | 5/5 | 9 / 10 ms | 0.67× | 15.7 MiB / 15.9 MiB | 0.94× | 20314 | n/a |
|  | aube | 5/5 | 8 / 9 ms | 0.75× | 24.4 MiB / 26.4 MiB | 0.60× | 20808 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 621 / 628 ms<br>body 609 / 614 ms | 2 / 2 | 0.0 ms / 621.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| First install, ever | lpm-stable | pipeline 591 / 645 ms<br>body 579 / 631 ms | 2 / 2 | 0.0 ms / 591.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 0 / 0 ms<br>body 544 / 560 ms | 2 / 2 | 0.0 ms / 556.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| CI without a cache | lpm-stable | pipeline 0 / 0 ms<br>body 544 / 567 ms | 2 / 2 | 0.0 ms / 213.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
