# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Product security and release-age defaults. Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Manager order: random per comparison group and reversed in the next sample, seed `275ef91ae40121d8ccbe218f69f264ab` (shuffle-reverse-pairs-v1)
- Fixture SHA-256: `fa994042232e39e73fd1c4436c5e90974b47c4656e9c4a742c3988c6097b9871` (tree `f6b4bd260297c11344d1938eb94dab64d8e00528a509fdb274a3313666943a99`)
- lpm: lpm 0.91.0-nightly.20261225.321.dd2c1a7 (`30c9572bce8503776055b60d5a4889526b4f7e5c723e0a895ad205e0ddb889dc`)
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
- Host: unknown, 15941.5 MiB RAM, linux-arm64, filesystem ext4
- Timing: scored wall/RSS samples omit timing instrumentation; separate LPM-only diagnostics use --timing with trace detail
- Scripts: install scripts disabled for every manager (LPM --policy=deny + staged project install lifecycle scripts stripped)

| Scenario | Manager | Successes / attempts | Wall median / p95 | LPM/manager wall | RSS median / p95 | LPM/manager RSS | node_modules entries (median) | LPM resolve / fetch / link median |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 707 / 741 ms | 1.00× | 100.4 MiB / 100.9 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1101 / 1624 ms | 0.64× | 119.7 MiB / 124.6 MiB | 0.84× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 745 / 1413 ms | 0.95× | 192.6 MiB / 209.6 MiB | 0.52× | 20159 | n/a |
|  | pnpm | 5/5 | 1600 / 2751 ms | 0.44× | 725.7 MiB / 774.2 MiB | 0.14× | 20710 | n/a |
|  | pnpm13 | 5/5 | 1599 / 1898 ms | 0.44× | 758.7 MiB / 800.8 MiB | 0.13× | 132 | n/a |
|  | npm | 5/5 | 12167 / 12509 ms | 0.06× | 513.2 MiB / 522.1 MiB | 0.20× | 20192 | n/a |
|  | nub | 5/5 | 4104 / 4246 ms | 0.17× | 1096.5 MiB / 1142.0 MiB | 0.09× | 20651 | n/a |
|  | deno | 5/5 | 3407 / 4444 ms | 0.21× | 713.7 MiB / 753.7 MiB | 0.14× | 20799 | n/a |
|  | vlt | 5/5 | 5269 / 5766 ms | 0.13× | 1014.6 MiB / 1101.9 MiB | 0.10× | 20674 | n/a |
|  | upm | 5/5 | 6670 / 7588 ms | 0.11× | 806.2 MiB / 828.5 MiB | 0.12× | 21875 | n/a |
|  | yarn | 5/5 | 3066 / 3468 ms | 0.23× | 1041.0 MiB / 1104.9 MiB | 0.10× | 20314 | n/a |
|  | aube | 5/5 | 3791 / 3869 ms | 0.19× | 916.2 MiB / 942.1 MiB | 0.11× | 20808 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 35 / 42 ms | 1.00× | 38.6 MiB / 38.6 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 48 / 50 ms | 0.73× | 53.4 MiB / 53.5 MiB | 0.72× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 85 / 91 ms | 0.41× | 61.8 MiB / 62.0 MiB | 0.62× | 20159 | n/a |
|  | pnpm | 5/5 | 189 / 196 ms | 0.19× | 427.2 MiB / 471.4 MiB | 0.09× | 20710 | n/a |
|  | pnpm13 | 5/5 | 133 / 138 ms | 0.26× | 515.6 MiB / 540.8 MiB | 0.07× | 132 | n/a |
|  | npm | 5/5 | 5571 / 5602 ms | 0.01× | 834.9 MiB / 845.4 MiB | 0.05× | 20192 | n/a |
|  | nub | 5/5 | 954 / 1021 ms | 0.04× | 499.8 MiB / 511.9 MiB | 0.08× | 20651 | n/a |
|  | deno | 5/5 | 217 / 224 ms | 0.16× | 223.2 MiB / 223.8 MiB | 0.17× | 20799 | n/a |
|  | vlt | 5/5 | 405 / 417 ms | 0.09× | 146.4 MiB / 147.1 MiB | 0.26× | 20674 | n/a |
|  | upm | 5/5 | 189 / 192 ms | 0.19× | 132.6 MiB / 137.6 MiB | 0.29× | 21875 | n/a |
|  | yarn | 5/5 | 739 / 756 ms | 0.05× | 484.8 MiB / 490.8 MiB | 0.08× | 20314 | n/a |
|  | aube | 5/5 | 232 / 233 ms | 0.15× | 555.3 MiB / 561.2 MiB | 0.07× | 20808 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 166 / 221 ms | 1.00× | 47.2 MiB / 47.4 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 479 / 743 ms | 0.35× | 61.7 MiB / 65.3 MiB | 0.76× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 266 / 293 ms | 0.62× | 72.3 MiB / 76.0 MiB | 0.65× | 20159 | n/a |
|  | pnpm | 5/5 | 190 / 193 ms | 0.87× | 454.8 MiB / 483.9 MiB | 0.10× | 20710 | n/a |
|  | pnpm13 | 5/5 | 126 / 130 ms | 1.32× | 440.6 MiB / 460.8 MiB | 0.11× | 132 | n/a |
|  | npm | 5/5 | 7951 / 8047 ms | 0.02× | 809.1 MiB / 845.8 MiB | 0.06× | 20192 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 164 / 308 ms | 1.00× | 47.3 MiB / 47.6 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 507 / 592 ms | 0.32× | 61.6 MiB / 68.4 MiB | 0.77× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 275 / 314 ms | 0.60× | 72.6 MiB / 74.5 MiB | 0.65× | 20159 | n/a |
|  | pnpm | 5/5 | 325 / 333 ms | 0.50× | 421.8 MiB / 464.4 MiB | 0.11× | 20710 | n/a |
|  | pnpm13 | 5/5 | 270 / 298 ms | 0.61× | 449.9 MiB / 476.6 MiB | 0.11× | 132 | n/a |
|  | npm | 5/5 | 7925 / 8238 ms | 0.02× | 835.7 MiB / 846.5 MiB | 0.06× | 20192 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 547 / 575 ms | 1.00× | 86.1 MiB / 88.5 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 776 / 816 ms | 0.70× | 88.5 MiB / 93.7 MiB | 0.97× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 540 / 594 ms | 1.01× | 91.0 MiB / 121.9 MiB | 0.95× | 20159 | n/a |
|  | pnpm | 5/5 | 1429 / 1596 ms | 0.38× | 669.0 MiB / 732.8 MiB | 0.13× | 20710 | n/a |
|  | pnpm13 | 5/5 | 1219 / 1260 ms | 0.45× | 714.1 MiB / 790.2 MiB | 0.12× | 132 | n/a |
|  | npm | 5/5 | 4489 / 4543 ms | 0.12× | 459.7 MiB / 467.5 MiB | 0.19× | 20156 | n/a |
|  | nub | 5/5 | 1039 / 1156 ms | 0.53× | 797.6 MiB / 836.0 MiB | 0.11× | 20651 | n/a |
|  | deno | 5/5 | 1929 / 2052 ms | 0.28× | 444.4 MiB / 485.4 MiB | 0.19× | 20799 | n/a |
|  | vlt | 5/5 | 1443 / 1568 ms | 0.38× | 699.3 MiB / 747.9 MiB | 0.12× | 20674 | n/a |
|  | upm | 5/5 | 7207 / 7752 ms | 0.08× | 544.2 MiB / 561.2 MiB | 0.16× | 21875 | n/a |
|  | yarn | 5/5 | 1538 / 1710 ms | 0.36× | 660.5 MiB / 700.0 MiB | 0.13× | 20314 | n/a |
|  | aube | 5/5 | 776 / 792 ms | 0.70× | 366.7 MiB / 376.7 MiB | 0.23× | 20618 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 23 / 23 ms | 1.00× | 29.2 MiB / 29.3 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 33 / 38 ms | 0.70× | 40.5 MiB / 40.5 MiB | 0.72× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 71 / 73 ms | 0.32× | 20.7 MiB / 20.9 MiB | 1.41× | 20159 | n/a |
|  | pnpm | 5/5 | 133 / 134 ms | 0.17× | 162.9 MiB / 164.8 MiB | 0.18× | 20710 | n/a |
|  | pnpm13 | 5/5 | 49 / 51 ms | 0.47× | 153.9 MiB / 155.9 MiB | 0.19× | 132 | n/a |
|  | npm | 5/5 | 3818 / 3863 ms | 0.01× | 754.7 MiB / 791.7 MiB | 0.04× | 20156 | n/a |
|  | nub | 5/5 | 134 / 139 ms | 0.17× | 137.5 MiB / 141.6 MiB | 0.21× | 20651 | n/a |
|  | deno | 5/5 | 132 / 135 ms | 0.17× | 31.2 MiB / 31.6 MiB | 0.94× | 20799 | n/a |
|  | vlt | 5/5 | 353 / 362 ms | 0.07× | 118.0 MiB / 118.4 MiB | 0.25× | 20674 | n/a |
|  | upm | 5/5 | 139 / 141 ms | 0.17× | 111.8 MiB / 112.4 MiB | 0.26× | 21875 | n/a |
|  | yarn | 5/5 | 330 / 418 ms | 0.07× | 247.4 MiB / 247.9 MiB | 0.12× | 20314 | n/a |
|  | aube | 5/5 | 95 / 113 ms | 0.24× | 100.1 MiB / 104.2 MiB | 0.29× | 20618 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 5 / 5 ms | 1.00× | 14.7 MiB / 14.7 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 4 / 7 ms | 1.25× | 16.0 MiB / 16.0 MiB | 0.92× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 6 / 8 ms | 0.83× | 19.4 MiB / 19.7 MiB | 0.76× | 20159 | n/a |
|  | pnpm | 5/5 | 10 / 11 ms | 0.50× | 37.6 MiB / 37.7 MiB | 0.39× | 20710 | n/a |
|  | pnpm13 | 5/5 | 678 / 809 ms | 0.01× | 342.5 MiB / 350.8 MiB | 0.04× | 132 | n/a |
|  | npm | 5/5 | 719 / 749 ms | 0.01× | 180.6 MiB / 192.6 MiB | 0.08× | 20157 | n/a |
|  | nub | 5/5 | 14 / 15 ms | 0.36× | 35.4 MiB / 36.3 MiB | 0.42× | 20651 | n/a |
|  | deno | 5/5 | 11 / 11 ms | 0.45× | 26.4 MiB / 26.4 MiB | 0.56× | 20799 | n/a |
|  | vlt | 5/5 | 175 / 179 ms | 0.03× | 97.8 MiB / 98.3 MiB | 0.15× | 20674 | n/a |
|  | upm | 5/5 | 25 / 26 ms | 0.20× | 51.5 MiB / 51.6 MiB | 0.29× | 21875 | n/a |
|  | yarn | 5/5 | 1390 / 1422 ms | 0.00× | 656.5 MiB / 666.6 MiB | 0.02× | 20314 | n/a |
|  | aube | 5/5 | 6 / 6 ms | 0.83× | 21.5 MiB / 26.3 MiB | 0.68× | 20808 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 5 / 5 ms | 1.00× | 14.7 MiB / 14.7 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 4 / 4 ms | 1.25× | 16.0 MiB / 16.0 MiB | 0.92× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 7 / 10 ms | 0.71× | 19.4 MiB / 19.6 MiB | 0.76× | 20159 | n/a |
|  | pnpm | 5/5 | 11 / 13 ms | 0.45× | 37.7 MiB / 37.8 MiB | 0.39× | 20710 | n/a |
|  | pnpm13 | 5/5 | 53 / 58 ms | 0.09× | 160.9 MiB / 173.0 MiB | 0.09× | 132 | n/a |
|  | npm | 5/5 | 429 / 440 ms | 0.01× | 157.7 MiB / 158.5 MiB | 0.09× | 20157 | n/a |
|  | nub | 5/5 | 15 / 16 ms | 0.33× | 36.5 MiB / 37.3 MiB | 0.40× | 20651 | n/a |
|  | deno | 5/5 | 10 / 11 ms | 0.50× | 26.4 MiB / 26.6 MiB | 0.56× | 20799 | n/a |
|  | vlt | 5/5 | 176 / 179 ms | 0.03× | 97.1 MiB / 97.4 MiB | 0.15× | 20674 | n/a |
|  | upm | 5/5 | 25 / 26 ms | 0.20× | 51.5 MiB / 51.5 MiB | 0.29× | 21875 | n/a |
|  | yarn | 5/5 | 7 / 7 ms | 0.71× | 15.7 MiB / 15.9 MiB | 0.94× | 20314 | n/a |
|  | aube | 5/5 | 6 / 7 ms | 0.83× | 26.4 MiB / 26.4 MiB | 0.56× | 20808 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 467 / 471 ms<br>body 453 / 461 ms | 2 / 2 | 0.0 ms / 467.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| First install, ever | lpm-stable | pipeline 506 / 523 ms<br>body 475 / 496 ms | 2 / 2 | 0.0 ms / 506.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 0 / 0 ms<br>body 466 / 474 ms | 2 / 2 | 0.0 ms / 419.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| CI without a cache | lpm-stable | pipeline 519 / 521 ms<br>body 486 / 488 ms | 2 / 2 | 0.0 ms / 519.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
