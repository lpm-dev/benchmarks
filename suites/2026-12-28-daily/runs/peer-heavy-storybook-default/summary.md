# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Product security and release-age defaults. Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Manager order: random per comparison group and reversed in the next sample, seed `58bbc024948aa21067e7d10af07d4fed` (shuffle-reverse-pairs-v1)
- Fixture SHA-256: `5e8b03af750f844f72ee443169b7a427e7cb87df15904bfe478ac661877e1fa8` (tree `5a84cd680607aa7608e04144d1fb295f702c96e8e13cdd97d690a6f24decd365`)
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
- Host: unknown, 15941.4 MiB RAM, linux-arm64, filesystem ext4
- Timing: scored wall/RSS samples omit timing instrumentation; separate LPM-only diagnostics use --timing with trace detail
- Scripts: install scripts disabled for every manager (LPM --policy=deny + staged project install lifecycle scripts stripped)

| Scenario | Manager | Successes / attempts | Wall median / p95 | LPM/manager wall | RSS median / p95 | LPM/manager RSS | node_modules entries (median) | LPM resolve / fetch / link median |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 1193 / 1261 ms | 1.00× | 172.0 MiB / 181.8 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1191 / 1266 ms | 1.00× | 187.5 MiB / 198.2 MiB | 0.92× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 953 / 1014 ms | 1.25× | 249.5 MiB / 256.5 MiB | 0.69× | 24528 | n/a |
|  | pnpm | 5/5 | 1618 / 2182 ms | 0.74× | 554.9 MiB / 588.4 MiB | 0.31× | 27230 | n/a |
|  | pnpm13 | 5/5 | 1734 / 1819 ms | 0.69× | 994.2 MiB / 1008.7 MiB | 0.17× | 570 | n/a |
|  | npm | 5/5 | 26118 / 26507 ms | 0.05× | 573.3 MiB / 613.6 MiB | 0.30× | 24314 | n/a |
|  | nub | 5/5 | 3858 / 4024 ms | 0.31× | 2324.4 MiB / 2457.2 MiB | 0.07× | 26839 | n/a |
|  | deno | 5/5 | 2520 / 2873 ms | 0.47× | 524.9 MiB / 547.5 MiB | 0.33× | 26892 | n/a |
|  | vlt | 5/5 | 6697 / 7176 ms | 0.18× | 988.2 MiB / 1014.8 MiB | 0.17× | 27143 | n/a |
|  | upm | 5/5 | 3824 / 3942 ms | 0.31× | 886.5 MiB / 892.0 MiB | 0.19× | 26986 | n/a |
|  | yarn | 5/5 | 2604 / 2637 ms | 0.46× | 1028.0 MiB / 1048.7 MiB | 0.17× | 25015 | n/a |
|  | aube | 5/5 | 1359 / 1420 ms | 0.88× | 901.8 MiB / 953.9 MiB | 0.19× | 26837 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 123 / 125 ms | 1.00× | 63.8 MiB / 64.4 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 139 / 142 ms | 0.88× | 64.3 MiB / 64.8 MiB | 0.99× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 130 / 134 ms | 0.95× | 111.0 MiB / 113.0 MiB | 0.58× | 24528 | n/a |
|  | pnpm | 5/5 | 464 / 498 ms | 0.27× | 493.1 MiB / 582.7 MiB | 0.13× | 27230 | n/a |
|  | pnpm13 | 5/5 | 337 / 370 ms | 0.36× | 690.5 MiB / 733.9 MiB | 0.09× | 570 | n/a |
|  | npm | 5/5 | 12280 / 12639 ms | 0.01× | 762.2 MiB / 766.5 MiB | 0.08× | 24314 | n/a |
|  | nub | 5/5 | 1751 / 1863 ms | 0.07× | 1006.2 MiB / 1020.1 MiB | 0.06× | 26839 | n/a |
|  | deno | 5/5 | 426 / 444 ms | 0.29× | 333.8 MiB / 334.5 MiB | 0.19× | 26892 | n/a |
|  | vlt | 5/5 | 1144 / 1248 ms | 0.11× | 209.3 MiB / 212.6 MiB | 0.30× | 27143 | n/a |
|  | upm | 5/5 | 571 / 611 ms | 0.22× | 199.7 MiB / 202.9 MiB | 0.32× | 26986 | n/a |
|  | yarn | 5/5 | 981 / 991 ms | 0.13× | 383.8 MiB / 387.0 MiB | 0.17× | 25015 | n/a |
|  | aube | 5/5 | 448 / 485 ms | 0.27× | 560.9 MiB / 568.8 MiB | 0.11× | 26837 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 304 / 5290 ms | 1.00× | 104.4 MiB / 106.1 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 299 / 338 ms | 1.02× | 104.7 MiB / 106.2 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 483 / 503 ms | 0.63× | 139.2 MiB / 141.1 MiB | 0.75× | 24528 | n/a |
|  | pnpm | 5/5 | 459 / 476 ms | 0.66× | 462.8 MiB / 483.5 MiB | 0.23× | 27230 | n/a |
|  | pnpm13 | 5/5 | 344 / 363 ms | 0.88× | 683.9 MiB / 747.9 MiB | 0.15× | 570 | n/a |
|  | npm | 5/5 | 18110 / 18607 ms | 0.02× | 764.3 MiB / 766.8 MiB | 0.14× | 24314 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 295 / 359 ms | 1.00× | 104.8 MiB / 105.6 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 292 / 375 ms | 1.01× | 106.0 MiB / 106.1 MiB | 0.99× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 451 / 517 ms | 0.65× | 138.4 MiB / 141.1 MiB | 0.76× | 24528 | n/a |
|  | pnpm | 5/5 | 653 / 678 ms | 0.45× | 428.7 MiB / 449.1 MiB | 0.24× | 27230 | n/a |
|  | pnpm13 | 5/5 | 511 / 620 ms | 0.58× | 607.5 MiB / 658.6 MiB | 0.17× | 570 | n/a |
|  | npm | 5/5 | 17950 / 19032 ms | 0.02× | 762.8 MiB / 771.3 MiB | 0.14× | 24314 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 617 / 653 ms | 1.00× | 98.3 MiB / 105.9 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 634 / 664 ms | 0.97× | 100.1 MiB / 104.2 MiB | 0.98× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 464 / 539 ms | 1.33× | 63.6 MiB / 72.7 MiB | 1.55× | 24528 | n/a |
|  | pnpm | 5/5 | 1431 / 1526 ms | 0.43× | 449.4 MiB / 494.9 MiB | 0.22× | 27230 | n/a |
|  | pnpm13 | 5/5 | 1503 / 1640 ms | 0.41× | 755.6 MiB / 796.1 MiB | 0.13× | 570 | n/a |
|  | npm | 5/5 | 10073 / 10552 ms | 0.06× | 458.8 MiB / 464.3 MiB | 0.21× | 24314 | n/a |
|  | nub | 5/5 | 1203 / 1217 ms | 0.51× | 1669.1 MiB / 1681.2 MiB | 0.06× | 26839 | n/a |
|  | deno | 5/5 | 1529 / 1555 ms | 0.40× | 213.8 MiB / 249.8 MiB | 0.46× | 26892 | n/a |
|  | vlt | 5/5 | 1863 / 1912 ms | 0.33× | 455.2 MiB / 468.2 MiB | 0.22× | 27143 | n/a |
|  | upm | 5/5 | 1998 / 2049 ms | 0.31× | 412.4 MiB / 455.0 MiB | 0.24× | 26986 | n/a |
|  | yarn | 5/5 | 975 / 1153 ms | 0.63× | 314.2 MiB / 348.1 MiB | 0.31× | 25015 | n/a |
|  | aube | 5/5 | 674 / 699 ms | 0.92× | 359.3 MiB / 367.3 MiB | 0.27× | 26762 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 45 / 48 ms | 1.00× | 34.9 MiB / 35.0 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 65 / 71 ms | 0.69× | 35.1 MiB / 35.2 MiB | 0.99× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 86 / 91 ms | 0.52× | 22.1 MiB / 22.2 MiB | 1.58× | 24528 | n/a |
|  | pnpm | 5/5 | 299 / 319 ms | 0.15× | 150.3 MiB / 154.1 MiB | 0.23× | 27230 | n/a |
|  | pnpm13 | 5/5 | 103 / 115 ms | 0.44× | 180.2 MiB / 190.2 MiB | 0.19× | 570 | n/a |
|  | npm | 5/5 | 5440 / 6048 ms | 0.01× | 625.1 MiB / 626.1 MiB | 0.06× | 24314 | n/a |
|  | nub | 5/5 | 260 / 281 ms | 0.17× | 131.3 MiB / 137.3 MiB | 0.27× | 26839 | n/a |
|  | deno | 5/5 | 243 / 339 ms | 0.19× | 35.5 MiB / 35.6 MiB | 0.98× | 26892 | n/a |
|  | vlt | 5/5 | 810 / 865 ms | 0.06× | 149.3 MiB / 152.4 MiB | 0.23× | 27143 | n/a |
|  | upm | 5/5 | 343 / 366 ms | 0.13× | 109.7 MiB / 110.5 MiB | 0.32× | 26986 | n/a |
|  | yarn | 5/5 | 345 / 379 ms | 0.13× | 124.0 MiB / 129.1 MiB | 0.28× | 25015 | n/a |
|  | aube | 5/5 | 206 / 216 ms | 0.22× | 113.7 MiB / 125.8 MiB | 0.31× | 26762 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 7 / 7 ms | 1.00× | 15.5 MiB / 15.5 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 7 ms | 1.00× | 15.6 MiB / 15.8 MiB | 0.99× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 17 / 18 ms | 0.41× | 20.7 MiB / 20.8 MiB | 0.75× | 24528 | n/a |
|  | pnpm | 5/5 | 16 / 17 ms | 0.44× | 36.0 MiB / 38.0 MiB | 0.43× | 27230 | n/a |
|  | pnpm13 | 5/5 | 1918 / 1981 ms | 0.00× | 477.9 MiB / 484.5 MiB | 0.03× | 570 | n/a |
|  | npm | 5/5 | 4098 / 4181 ms | 0.00× | 264.9 MiB / 268.7 MiB | 0.06× | 24314 | n/a |
|  | nub | 5/5 | 23 / 26 ms | 0.30× | 39.5 MiB / 39.5 MiB | 0.39× | 26839 | n/a |
|  | deno | 5/5 | 137 / 146 ms | 0.05× | 37.9 MiB / 38.0 MiB | 0.41× | 26892 | n/a |
|  | vlt | 5/5 | 258 / 264 ms | 0.03× | 96.8 MiB / 97.9 MiB | 0.16× | 27143 | n/a |
|  | upm | 5/5 | 40 / 42 ms | 0.17× | 52.2 MiB / 52.4 MiB | 0.30× | 26986 | n/a |
|  | yarn | 5/5 | 726 / 904 ms | 0.01× | 339.3 MiB / 388.1 MiB | 0.05× | 25015 | n/a |
|  | aube | 5/5 | 10 / 10 ms | 0.70× | 26.1 MiB / 26.3 MiB | 0.59× | 26837 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 7 / 7 ms | 1.00× | 15.4 MiB / 15.4 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 7 ms | 1.00× | 15.8 MiB / 15.8 MiB | 0.98× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 17 / 20 ms | 0.41× | 20.6 MiB / 20.7 MiB | 0.75× | 24528 | n/a |
|  | pnpm | 5/5 | 15 / 17 ms | 0.47× | 36.0 MiB / 36.0 MiB | 0.43× | 27230 | n/a |
|  | pnpm13 | 5/5 | 104 / 109 ms | 0.07× | 203.2 MiB / 209.1 MiB | 0.08× | 570 | n/a |
|  | npm | 5/5 | 1155 / 1222 ms | 0.01× | 219.7 MiB / 224.1 MiB | 0.07× | 24314 | n/a |
|  | nub | 5/5 | 23 / 27 ms | 0.30× | 41.5 MiB / 41.6 MiB | 0.37× | 26839 | n/a |
|  | deno | 5/5 | 32 / 36 ms | 0.22× | 31.9 MiB / 32.1 MiB | 0.48× | 26892 | n/a |
|  | vlt | 5/5 | 256 / 259 ms | 0.03× | 97.3 MiB / 97.9 MiB | 0.16× | 27143 | n/a |
|  | upm | 5/5 | 39 / 41 ms | 0.18× | 52.2 MiB / 52.3 MiB | 0.29× | 26986 | n/a |
|  | yarn | 5/5 | 17 / 17 ms | 0.41× | 25.5 MiB / 25.6 MiB | 0.60× | 25015 | n/a |
|  | aube | 5/5 | 10 / 10 ms | 0.70× | 26.1 MiB / 26.2 MiB | 0.59× | 26837 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 71 / 78 ms<br>body 56 / 61 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 9.3 MiB / 9.3 MiB (1.00×) | @esbuild/linux-arm64@0.25.12 ×3 |
| First install, ever | lpm-stable | pipeline 62 / 110 ms<br>body 55 / 61 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 9.3 MiB / 9.3 MiB (1.00×) | @esbuild/linux-arm64@0.25.12 ×3 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 0 / 0 ms<br>body 140 / 148 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 27.3 MiB / 27.3 MiB (1.00×) | lucide-react@0.469.0 ×3 |
| CI without a cache | lpm-stable | pipeline 0 / 0 ms<br>body 149 / 161 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 27.3 MiB / 27.3 MiB (1.00×) | lucide-react@0.469.0 ×3 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
