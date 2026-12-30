# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Product security and release-age defaults. Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Manager order: random per comparison group and reversed in the next sample, seed `dae3127ff8554f88f67bf5de09bf84fd` (shuffle-reverse-pairs-v1)
- Fixture SHA-256: `fa994042232e39e73fd1c4436c5e90974b47c4656e9c4a742c3988c6097b9871` (tree `f6b4bd260297c11344d1938eb94dab64d8e00528a509fdb274a3313666943a99`)
- lpm: lpm 0.92.0-nightly.20261230.330.90d1e1a (`4f2b86e140f614030f7e4096f4ad951328e2f951138dd6b38d97e8b3306a45f2`)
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
- aube: 2.14.0 linux-arm64 (2026-12-27) (`8a55c458cbd12078bb000cb078ba936a9b47d18a05f5053b0f4272efcfdee328`)
- Host: unknown, 15941.5 MiB RAM, linux-arm64, filesystem ext4
- Timing: scored wall/RSS samples omit timing instrumentation; separate LPM-only diagnostics use --timing with trace detail
- Scripts: install scripts disabled for every manager (LPM --policy=deny + staged project install lifecycle scripts stripped)

| Scenario | Manager | Successes / attempts | Wall median / p95 | LPM/manager wall | RSS median / p95 | LPM/manager RSS | node_modules entries (median) | LPM resolve / fetch / link median |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 702 / 1112 ms | 1.00× | 163.4 MiB / 172.1 MiB | 1.00× | 20640 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 719 / 884 ms | 0.98× | 106.0 MiB / 115.2 MiB | 1.54× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 845 / 880 ms | 0.83× | 197.5 MiB / 225.4 MiB | 0.83× | 20159 | n/a |
|  | pnpm | 5/5 | 1745 / 1836 ms | 0.40× | 447.5 MiB / 454.9 MiB | 0.37× | 20710 | n/a |
|  | pnpm13 | 5/5 | 1740 / 1770 ms | 0.40× | 771.6 MiB / 794.5 MiB | 0.21× | 132 | n/a |
|  | npm | 5/5 | 17095 / 17291 ms | 0.04× | 517.0 MiB / 520.7 MiB | 0.32× | 20192 | n/a |
|  | nub | 5/5 | 4650 / 4962 ms | 0.15× | 1174.1 MiB / 1192.3 MiB | 0.14× | 20651 | n/a |
|  | deno | 5/5 | 3365 / 3409 ms | 0.21× | 765.9 MiB / 830.0 MiB | 0.21× | 20799 | n/a |
|  | vlt | 5/5 | 6679 / 6982 ms | 0.11× | 1071.5 MiB / 1130.4 MiB | 0.15× | 20674 | n/a |
|  | upm | 5/5 | 3495 / 3706 ms | 0.20× | 796.3 MiB / 818.3 MiB | 0.21× | 21875 | n/a |
|  | yarn | 5/5 | 3297 / 3731 ms | 0.21× | 1051.4 MiB / 1076.6 MiB | 0.16× | 20314 | n/a |
|  | aube | 5/5 | 4133 / 4584 ms | 0.17× | 904.6 MiB / 932.6 MiB | 0.18× | 20808 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 89 / 97 ms | 1.00× | 37.1 MiB / 37.4 MiB | 1.00× | 20640 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 48 / 50 ms | 1.85× | 39.4 MiB / 39.6 MiB | 0.94× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 117 / 117 ms | 0.76× | 61.3 MiB / 61.5 MiB | 0.61× | 20159 | n/a |
|  | pnpm | 5/5 | 251 / 260 ms | 0.35× | 315.8 MiB / 333.8 MiB | 0.12× | 20710 | n/a |
|  | pnpm13 | 5/5 | 186 / 188 ms | 0.48× | 448.2 MiB / 494.6 MiB | 0.08× | 132 | n/a |
|  | npm | 5/5 | 9136 / 9181 ms | 0.01× | 844.1 MiB / 846.5 MiB | 0.04× | 20192 | n/a |
|  | nub | 5/5 | 968 / 1635 ms | 0.09× | 497.5 MiB / 507.8 MiB | 0.07× | 20651 | n/a |
|  | deno | 5/5 | 296 / 302 ms | 0.30× | 223.1 MiB / 223.3 MiB | 0.17× | 20799 | n/a |
|  | vlt | 5/5 | 613 / 672 ms | 0.15× | 147.0 MiB / 147.1 MiB | 0.25× | 20674 | n/a |
|  | upm | 5/5 | 292 / 320 ms | 0.30× | 133.8 MiB / 136.4 MiB | 0.28× | 21875 | n/a |
|  | yarn | 5/5 | 893 / 906 ms | 0.10× | 491.9 MiB / 496.7 MiB | 0.08× | 20314 | n/a |
|  | aube | 5/5 | 287 / 302 ms | 0.31× | 563.3 MiB / 579.2 MiB | 0.07× | 20808 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 182 / 197 ms | 1.00× | 46.9 MiB / 47.9 MiB | 1.00× | 20640 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 150 / 199 ms | 1.21× | 47.6 MiB / 47.9 MiB | 0.99× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 254 / 369 ms | 0.72× | 73.9 MiB / 74.8 MiB | 0.64× | 20159 | n/a |
|  | pnpm | 5/5 | 251 / 258 ms | 0.73× | 311.2 MiB / 334.2 MiB | 0.15× | 20710 | n/a |
|  | pnpm13 | 5/5 | 184 / 191 ms | 0.99× | 486.6 MiB / 501.4 MiB | 0.10× | 132 | n/a |
|  | npm | 5/5 | 10837 / 11037 ms | 0.02× | 843.9 MiB / 844.4 MiB | 0.06× | 20192 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 201 / 274 ms | 1.00× | 46.4 MiB / 47.2 MiB | 1.00× | 20640 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 182 / 204 ms | 1.10× | 47.5 MiB / 48.1 MiB | 0.98× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 252 / 264 ms | 0.80× | 73.8 MiB / 75.2 MiB | 0.63× | 20159 | n/a |
|  | pnpm | 5/5 | 368 / 389 ms | 0.55× | 299.3 MiB / 326.0 MiB | 0.16× | 20710 | n/a |
|  | pnpm13 | 5/5 | 270 / 283 ms | 0.74× | 441.6 MiB / 486.1 MiB | 0.11× | 132 | n/a |
|  | npm | 5/5 | 10969 / 11267 ms | 0.02× | 844.1 MiB / 844.9 MiB | 0.06× | 20192 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 600 / 608 ms | 1.00× | 227.7 MiB / 231.6 MiB | 1.00× | 20640 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 584 / 589 ms | 1.03× | 89.3 MiB / 93.9 MiB | 2.55× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 620 / 718 ms | 0.97× | 85.7 MiB / 100.8 MiB | 2.66× | 20159 | n/a |
|  | pnpm | 5/5 | 1543 / 1629 ms | 0.39× | 395.2 MiB / 423.9 MiB | 0.58× | 20710 | n/a |
|  | pnpm13 | 5/5 | 1376 / 1425 ms | 0.44× | 720.3 MiB / 762.1 MiB | 0.32× | 132 | n/a |
|  | npm | 5/5 | 8250 / 8415 ms | 0.07× | 460.1 MiB / 465.7 MiB | 0.49× | 20156 | n/a |
|  | nub | 5/5 | 1166 / 1185 ms | 0.51× | 881.4 MiB / 923.9 MiB | 0.26× | 20651 | n/a |
|  | deno | 5/5 | 1472 / 2039 ms | 0.41× | 517.4 MiB / 541.0 MiB | 0.44× | 20799 | n/a |
|  | vlt | 5/5 | 2195 / 2266 ms | 0.27× | 708.2 MiB / 722.2 MiB | 0.32× | 20674 | n/a |
|  | upm | 5/5 | 2534 / 2646 ms | 0.24× | 543.6 MiB / 593.9 MiB | 0.42× | 21875 | n/a |
|  | yarn | 5/5 | 1628 / 1675 ms | 0.37× | 682.8 MiB / 694.5 MiB | 0.33× | 20314 | n/a |
|  | aube | 5/5 | 884 / 930 ms | 0.68× | 363.3 MiB / 373.1 MiB | 0.63× | 20618 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 72 / 116 ms | 1.00× | 29.5 MiB / 29.8 MiB | 1.00× | 20640 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 32 / 33 ms | 2.25× | 30.3 MiB / 30.5 MiB | 0.97× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 84 / 100 ms | 0.86× | 20.7 MiB / 20.8 MiB | 1.43× | 20159 | n/a |
|  | pnpm | 5/5 | 179 / 181 ms | 0.40× | 124.0 MiB / 125.8 MiB | 0.24× | 20710 | n/a |
|  | pnpm13 | 5/5 | 71 / 74 ms | 1.01× | 153.9 MiB / 158.0 MiB | 0.19× | 132 | n/a |
|  | npm | 5/5 | 6575 / 6604 ms | 0.01× | 753.8 MiB / 787.4 MiB | 0.04× | 20156 | n/a |
|  | nub | 5/5 | 175 / 196 ms | 0.41× | 121.3 MiB / 127.3 MiB | 0.24× | 20651 | n/a |
|  | deno | 5/5 | 172 / 174 ms | 0.42× | 31.3 MiB / 31.6 MiB | 0.94× | 20799 | n/a |
|  | vlt | 5/5 | 521 / 531 ms | 0.14× | 118.3 MiB / 118.6 MiB | 0.25× | 20674 | n/a |
|  | upm | 5/5 | 206 / 209 ms | 0.35× | 110.6 MiB / 112.4 MiB | 0.27× | 21875 | n/a |
|  | yarn | 5/5 | 388 / 402 ms | 0.19× | 246.6 MiB / 251.2 MiB | 0.12× | 20314 | n/a |
|  | aube | 5/5 | 115 / 122 ms | 0.63× | 103.9 MiB / 113.8 MiB | 0.28× | 20618 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 7 / 8 ms | 1.00× | 15.8 MiB / 15.8 MiB | 1.00× | 20640 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 7 ms | 1.00× | 15.9 MiB / 15.9 MiB | 0.99× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 9 / 10 ms | 0.78× | 19.6 MiB / 19.6 MiB | 0.81× | 20159 | n/a |
|  | pnpm | 5/5 | 15 / 17 ms | 0.47× | 36.1 MiB / 36.1 MiB | 0.44× | 20710 | n/a |
|  | pnpm13 | 5/5 | 790 / 820 ms | 0.01× | 352.4 MiB / 378.5 MiB | 0.04× | 132 | n/a |
|  | npm | 5/5 | 1002 / 1012 ms | 0.01× | 180.8 MiB / 182.5 MiB | 0.09× | 20157 | n/a |
|  | nub | 5/5 | 17 / 17 ms | 0.41× | 32.9 MiB / 33.6 MiB | 0.48× | 20651 | n/a |
|  | deno | 5/5 | 15 / 16 ms | 0.47× | 26.4 MiB / 26.5 MiB | 0.60× | 20799 | n/a |
|  | vlt | 5/5 | 257 / 265 ms | 0.03× | 96.8 MiB / 97.0 MiB | 0.16× | 20674 | n/a |
|  | upm | 5/5 | 38 / 39 ms | 0.18× | 51.4 MiB / 51.6 MiB | 0.31× | 21875 | n/a |
|  | yarn | 5/5 | 1449 / 1590 ms | 0.00× | 671.3 MiB / 686.8 MiB | 0.02× | 20314 | n/a |
|  | aube | 5/5 | 8 / 8 ms | 0.88× | 23.8 MiB / 24.4 MiB | 0.67× | 20808 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 7 / 7 ms | 1.00× | 15.8 MiB / 15.8 MiB | 1.00× | 20640 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 6 / 7 ms | 1.17× | 15.9 MiB / 15.9 MiB | 0.99× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 8 / 10 ms | 0.88× | 19.6 MiB / 19.6 MiB | 0.81× | 20159 | n/a |
|  | pnpm | 5/5 | 15 / 15 ms | 0.47× | 36.1 MiB / 36.1 MiB | 0.44× | 20710 | n/a |
|  | pnpm13 | 5/5 | 73 / 74 ms | 0.10× | 164.9 MiB / 172.9 MiB | 0.10× | 132 | n/a |
|  | npm | 5/5 | 664 / 674 ms | 0.01× | 155.8 MiB / 157.6 MiB | 0.10× | 20157 | n/a |
|  | nub | 5/5 | 17 / 21 ms | 0.41× | 32.9 MiB / 35.0 MiB | 0.48× | 20651 | n/a |
|  | deno | 5/5 | 15 / 17 ms | 0.47× | 26.4 MiB / 26.5 MiB | 0.60× | 20799 | n/a |
|  | vlt | 5/5 | 258 / 259 ms | 0.03× | 97.3 MiB / 98.1 MiB | 0.16× | 20674 | n/a |
|  | upm | 5/5 | 38 / 40 ms | 0.18× | 51.4 MiB / 51.6 MiB | 0.31× | 21875 | n/a |
|  | yarn | 5/5 | 9 / 10 ms | 0.78× | 15.8 MiB / 15.9 MiB | 1.00× | 20314 | n/a |
|  | aube | 5/5 | 8 / 10 ms | 0.88× | 24.4 MiB / 26.3 MiB | 0.65× | 20808 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 594 / 608 ms<br>body 583 / 596 ms | 2 / 2 | 0.0 ms / 594.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| First install, ever | lpm-stable | pipeline 601 / 603 ms<br>body 585 / 591 ms | 2 / 2 | 0.0 ms / 601.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 283 / 321 ms<br>body 487 / 524 ms | 2 / 2 | 0.0 ms / 492.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| CI without a cache | lpm-stable | pipeline 0 / 0 ms<br>body 522 / 535 ms | 2 / 2 | 2.0 ms / 232.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
