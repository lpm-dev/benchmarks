# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Product security and release-age defaults. Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Manager order: random per comparison group and reversed in the next sample, seed `964d878f025de5caf9da88d179ac897a` (shuffle-reverse-pairs-v1)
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
- aube: 2.14.0 linux-arm64 (2026-12-27) (`8a55c458cbd12078bb000cb078ba936a9b47d18a05f5053b0f4272efcfdee328`)
- Host: unknown, 15941.5 MiB RAM, linux-arm64, filesystem ext4
- Timing: scored wall/RSS samples omit timing instrumentation; separate LPM-only diagnostics use --timing with trace detail
- Scripts: install scripts disabled for every manager (LPM --policy=deny + staged project install lifecycle scripts stripped)

| Scenario | Manager | Successes / attempts | Wall median / p95 | LPM/manager wall | RSS median / p95 | LPM/manager RSS | node_modules entries (median) | LPM resolve / fetch / link median |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 777 / 851 ms | 1.00× | 102.4 MiB / 106.9 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 743 / 961 ms | 1.05× | 104.2 MiB / 106.6 MiB | 0.98× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 872 / 970 ms | 0.89× | 196.6 MiB / 203.8 MiB | 0.52× | 20159 | n/a |
|  | pnpm | 5/5 | 1659 / 1880 ms | 0.47× | 426.4 MiB / 493.6 MiB | 0.24× | 20710 | n/a |
|  | pnpm13 | 5/5 | 1763 / 1799 ms | 0.44× | 762.6 MiB / 822.4 MiB | 0.13× | 132 | n/a |
|  | npm | 5/5 | 17541 / 17669 ms | 0.04× | 498.2 MiB / 513.5 MiB | 0.21× | 20192 | n/a |
|  | nub | 5/5 | 4813 / 5283 ms | 0.16× | 1177.6 MiB / 1207.5 MiB | 0.09× | 20651 | n/a |
|  | deno | 5/5 | 3190 / 3634 ms | 0.24× | 745.0 MiB / 769.2 MiB | 0.14× | 20799 | n/a |
|  | vlt | 5/5 | 6872 / 7335 ms | 0.11× | 969.0 MiB / 1080.1 MiB | 0.11× | 20674 | n/a |
|  | upm | 5/5 | 4475 / 4600 ms | 0.17× | 786.0 MiB / 814.8 MiB | 0.13× | 21875 | n/a |
|  | yarn | 5/5 | 3197 / 3542 ms | 0.24× | 1009.2 MiB / 1047.2 MiB | 0.10× | 20314 | n/a |
|  | aube | 5/5 | 4053 / 5042 ms | 0.19× | 737.0 MiB / 786.7 MiB | 0.14× | 20808 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 47 / 49 ms | 1.00× | 39.1 MiB / 39.4 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 51 / 55 ms | 0.92× | 39.7 MiB / 40.3 MiB | 0.98× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 115 / 125 ms | 0.41× | 61.2 MiB / 62.3 MiB | 0.64× | 20159 | n/a |
|  | pnpm | 5/5 | 254 / 260 ms | 0.19× | 321.5 MiB / 334.9 MiB | 0.12× | 20710 | n/a |
|  | pnpm13 | 5/5 | 193 / 197 ms | 0.24× | 485.7 MiB / 498.6 MiB | 0.08× | 132 | n/a |
|  | npm | 5/5 | 9348 / 9390 ms | 0.01× | 843.5 MiB / 846.2 MiB | 0.05× | 20192 | n/a |
|  | nub | 5/5 | 996 / 1299 ms | 0.05× | 499.6 MiB / 509.9 MiB | 0.08× | 20651 | n/a |
|  | deno | 5/5 | 294 / 307 ms | 0.16× | 223.1 MiB / 225.2 MiB | 0.18× | 20799 | n/a |
|  | vlt | 5/5 | 635 / 701 ms | 0.07× | 147.1 MiB / 147.3 MiB | 0.27× | 20674 | n/a |
|  | upm | 5/5 | 296 / 306 ms | 0.16× | 135.1 MiB / 138.9 MiB | 0.29× | 21875 | n/a |
|  | yarn | 5/5 | 901 / 953 ms | 0.05× | 470.3 MiB / 492.2 MiB | 0.08× | 20314 | n/a |
|  | aube | 5/5 | 294 / 315 ms | 0.16× | 428.7 MiB / 444.9 MiB | 0.09× | 20808 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 185 / 307 ms | 1.00× | 47.2 MiB / 47.5 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 182 / 253 ms | 1.02× | 48.0 MiB / 48.1 MiB | 0.98× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 265 / 283 ms | 0.70× | 72.8 MiB / 73.6 MiB | 0.65× | 20159 | n/a |
|  | pnpm | 5/5 | 249 / 280 ms | 0.74× | 320.4 MiB / 358.5 MiB | 0.15× | 20710 | n/a |
|  | pnpm13 | 5/5 | 187 / 204 ms | 0.99× | 477.6 MiB / 497.7 MiB | 0.10× | 132 | n/a |
|  | npm | 5/5 | 11331 / 11567 ms | 0.02× | 844.4 MiB / 846.3 MiB | 0.06× | 20192 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 167 / 230 ms | 1.00× | 46.7 MiB / 46.8 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 168 / 299 ms | 0.99× | 48.1 MiB / 48.1 MiB | 0.97× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 255 / 401 ms | 0.65× | 73.5 MiB / 74.1 MiB | 0.64× | 20159 | n/a |
|  | pnpm | 5/5 | 350 / 424 ms | 0.48× | 300.9 MiB / 318.0 MiB | 0.16× | 20710 | n/a |
|  | pnpm13 | 5/5 | 299 / 348 ms | 0.56× | 485.1 MiB / 492.5 MiB | 0.10× | 132 | n/a |
|  | npm | 5/5 | 11482 / 11683 ms | 0.01× | 843.7 MiB / 846.1 MiB | 0.06× | 20192 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 624 / 730 ms | 1.00× | 83.9 MiB / 86.7 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 587 / 602 ms | 1.06× | 90.3 MiB / 94.3 MiB | 0.93× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 704 / 768 ms | 0.89× | 79.1 MiB / 108.8 MiB | 1.06× | 20159 | n/a |
|  | pnpm | 5/5 | 1464 / 1631 ms | 0.43× | 437.2 MiB / 471.3 MiB | 0.19× | 20710 | n/a |
|  | pnpm13 | 5/5 | 1411 / 1542 ms | 0.44× | 680.1 MiB / 708.4 MiB | 0.12× | 132 | n/a |
|  | npm | 5/5 | 8437 / 8720 ms | 0.07× | 449.8 MiB / 460.0 MiB | 0.19× | 20156 | n/a |
|  | nub | 5/5 | 1216 / 1251 ms | 0.51× | 849.3 MiB / 885.2 MiB | 0.10× | 20651 | n/a |
|  | deno | 5/5 | 1938 / 1957 ms | 0.32× | 495.9 MiB / 529.8 MiB | 0.17× | 20799 | n/a |
|  | vlt | 5/5 | 2179 / 2438 ms | 0.29× | 712.7 MiB / 733.0 MiB | 0.12× | 20674 | n/a |
|  | upm | 5/5 | 4160 / 4246 ms | 0.15× | 548.5 MiB / 565.1 MiB | 0.15× | 21875 | n/a |
|  | yarn | 5/5 | 1685 / 1717 ms | 0.37× | 675.1 MiB / 746.2 MiB | 0.12× | 20314 | n/a |
|  | aube | 5/5 | 907 / 943 ms | 0.69× | 361.1 MiB / 393.2 MiB | 0.23× | 20618 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 28 / 30 ms | 1.00× | 29.4 MiB / 29.6 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 33 / 34 ms | 0.85× | 30.3 MiB / 30.4 MiB | 0.97× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 89 / 97 ms | 0.31× | 20.8 MiB / 20.9 MiB | 1.41× | 20159 | n/a |
|  | pnpm | 5/5 | 177 / 180 ms | 0.16× | 123.8 MiB / 125.9 MiB | 0.24× | 20710 | n/a |
|  | pnpm13 | 5/5 | 75 / 78 ms | 0.37× | 154.0 MiB / 155.9 MiB | 0.19× | 132 | n/a |
|  | npm | 5/5 | 6773 / 6974 ms | 0.00× | 755.5 MiB / 787.2 MiB | 0.04× | 20156 | n/a |
|  | nub | 5/5 | 171 / 174 ms | 0.16× | 115.3 MiB / 119.3 MiB | 0.25× | 20651 | n/a |
|  | deno | 5/5 | 166 / 171 ms | 0.17× | 31.4 MiB / 31.6 MiB | 0.94× | 20799 | n/a |
|  | vlt | 5/5 | 527 / 535 ms | 0.05× | 118.1 MiB / 118.6 MiB | 0.25× | 20674 | n/a |
|  | upm | 5/5 | 203 / 210 ms | 0.14× | 113.3 MiB / 114.1 MiB | 0.26× | 21875 | n/a |
|  | yarn | 5/5 | 396 / 408 ms | 0.07× | 247.6 MiB / 250.0 MiB | 0.12× | 20314 | n/a |
|  | aube | 5/5 | 123 / 125 ms | 0.23× | 101.9 MiB / 103.8 MiB | 0.29× | 20618 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 7 / 7 ms | 1.00× | 15.7 MiB / 15.7 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 7 ms | 1.00× | 15.9 MiB / 15.9 MiB | 0.99× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 9 / 10 ms | 0.78× | 19.6 MiB / 19.8 MiB | 0.80× | 20159 | n/a |
|  | pnpm | 5/5 | 16 / 17 ms | 0.44× | 36.1 MiB / 37.8 MiB | 0.44× | 20710 | n/a |
|  | pnpm13 | 5/5 | 815 / 824 ms | 0.01× | 358.6 MiB / 380.4 MiB | 0.04× | 132 | n/a |
|  | npm | 5/5 | 1050 / 1087 ms | 0.01× | 180.2 MiB / 186.1 MiB | 0.09× | 20157 | n/a |
|  | nub | 5/5 | 17 / 18 ms | 0.41× | 33.0 MiB / 34.2 MiB | 0.48× | 20651 | n/a |
|  | deno | 5/5 | 15 / 16 ms | 0.47× | 26.4 MiB / 26.4 MiB | 0.60× | 20799 | n/a |
|  | vlt | 5/5 | 260 / 265 ms | 0.03× | 96.9 MiB / 98.2 MiB | 0.16× | 20674 | n/a |
|  | upm | 5/5 | 39 / 40 ms | 0.18× | 51.4 MiB / 51.5 MiB | 0.31× | 21875 | n/a |
|  | yarn | 5/5 | 1566 / 1585 ms | 0.00× | 682.5 MiB / 690.5 MiB | 0.02× | 20314 | n/a |
|  | aube | 5/5 | 7 / 9 ms | 1.00× | 23.7 MiB / 24.3 MiB | 0.66× | 20808 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 7 / 7 ms | 1.00× | 15.7 MiB / 15.7 MiB | 1.00× | 40 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 7 ms | 1.00× | 15.9 MiB / 15.9 MiB | 0.99× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 9 / 10 ms | 0.78× | 19.3 MiB / 19.6 MiB | 0.81× | 20159 | n/a |
|  | pnpm | 5/5 | 15 / 15 ms | 0.47× | 36.1 MiB / 36.1 MiB | 0.44× | 20710 | n/a |
|  | pnpm13 | 5/5 | 76 / 78 ms | 0.09× | 167.1 MiB / 171.0 MiB | 0.09× | 132 | n/a |
|  | npm | 5/5 | 731 / 742 ms | 0.01× | 155.5 MiB / 156.6 MiB | 0.10× | 20157 | n/a |
|  | nub | 5/5 | 18 / 18 ms | 0.39× | 32.9 MiB / 34.7 MiB | 0.48× | 20651 | n/a |
|  | deno | 5/5 | 16 / 17 ms | 0.44× | 26.3 MiB / 26.5 MiB | 0.60× | 20799 | n/a |
|  | vlt | 5/5 | 259 / 265 ms | 0.03× | 96.8 MiB / 98.1 MiB | 0.16× | 20674 | n/a |
|  | upm | 5/5 | 39 / 40 ms | 0.18× | 51.4 MiB / 51.5 MiB | 0.31× | 21875 | n/a |
|  | yarn | 5/5 | 9 / 10 ms | 0.78× | 15.8 MiB / 15.9 MiB | 0.99× | 20314 | n/a |
|  | aube | 5/5 | 8 / 11 ms | 0.88× | 22.1 MiB / 26.2 MiB | 0.71× | 20808 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 646 / 649 ms<br>body 633 / 635 ms | 2 / 2 | 0.0 ms / 646.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| First install, ever | lpm-stable | pipeline 662 / 672 ms<br>body 647 / 658 ms | 2 / 2 | 0.0 ms / 662.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 0 / 0 ms<br>body 539 / 549 ms | 2 / 2 | 0.0 ms / 531.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| CI without a cache | lpm-stable | pipeline 0 / 0 ms<br>body 539 / 542 ms | 2 / 2 | 0.0 ms / 551.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
