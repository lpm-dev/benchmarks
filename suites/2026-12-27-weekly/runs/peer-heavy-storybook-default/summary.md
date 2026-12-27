# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Product security and release-age defaults. Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Manager order: random per comparison group and reversed in the next sample, seed `fe49c2282edf4a507bb866e67cc2c1b9` (shuffle-reverse-pairs-v1)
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
- aube: 2.13.0 linux-arm64 (2026-12-20) (`7b32fe235e7ba2201765c779d4d9c7a5cb7442378250dd29f44279d56d54680c`)
- Host: unknown, 15941.4 MiB RAM, linux-arm64, filesystem ext4
- Timing: scored wall/RSS samples omit timing instrumentation; separate LPM-only diagnostics use --timing with trace detail
- Scripts: install scripts disabled for every manager (LPM --policy=deny + staged project install lifecycle scripts stripped)

| Scenario | Manager | Successes / attempts | Wall median / p95 | LPM/manager wall | RSS median / p95 | LPM/manager RSS | node_modules entries (median) | LPM resolve / fetch / link median |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 1142 / 1590 ms | 1.00× | 176.2 MiB / 180.4 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1143 / 1267 ms | 1.00× | 181.0 MiB / 199.1 MiB | 0.97× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 1004 / 1030 ms | 1.14× | 242.9 MiB / 274.9 MiB | 0.73× | 24528 | n/a |
|  | pnpm | 5/5 | 1565 / 1611 ms | 0.73× | 502.9 MiB / 522.9 MiB | 0.35× | 27230 | n/a |
|  | pnpm13 | 5/5 | 1683 / 1839 ms | 0.68× | 882.1 MiB / 929.3 MiB | 0.20× | 570 | n/a |
|  | npm | 5/5 | 26640 / 27036 ms | 0.04× | 576.4 MiB / 597.7 MiB | 0.31× | 24314 | n/a |
|  | nub | 5/5 | 4102 / 5075 ms | 0.28× | 2177.3 MiB / 2339.1 MiB | 0.08× | 26839 | n/a |
|  | deno | 5/5 | 1929 / 2116 ms | 0.59× | 537.9 MiB / 539.2 MiB | 0.33× | 26892 | n/a |
|  | vlt | 5/5 | 7017 / 7305 ms | 0.16× | 945.6 MiB / 1003.1 MiB | 0.19× | 27143 | n/a |
|  | upm | 5/5 | 3522 / 3760 ms | 0.32× | 780.6 MiB / 785.5 MiB | 0.23× | 26986 | n/a |
|  | yarn | 5/5 | 2655 / 2723 ms | 0.43× | 1029.0 MiB / 1057.1 MiB | 0.17× | 25015 | n/a |
|  | aube | 5/5 | 1894 / 1932 ms | 0.60× | 1467.1 MiB / 1480.1 MiB | 0.12× | 26837 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 128 / 130 ms | 1.00× | 64.6 MiB / 65.5 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 139 / 147 ms | 0.92× | 65.2 MiB / 65.5 MiB | 0.99× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 129 / 132 ms | 0.99× | 111.2 MiB / 112.2 MiB | 0.58× | 24528 | n/a |
|  | pnpm | 5/5 | 457 / 474 ms | 0.28× | 491.4 MiB / 537.2 MiB | 0.13× | 27230 | n/a |
|  | pnpm13 | 5/5 | 345 / 354 ms | 0.37× | 682.7 MiB / 771.5 MiB | 0.09× | 570 | n/a |
|  | npm | 5/5 | 13135 / 13748 ms | 0.01× | 733.3 MiB / 760.7 MiB | 0.09× | 24314 | n/a |
|  | nub | 5/5 | 1609 / 2037 ms | 0.08× | 996.0 MiB / 1032.4 MiB | 0.06× | 26839 | n/a |
|  | deno | 5/5 | 445 / 4020 ms | 0.29× | 330.5 MiB / 332.2 MiB | 0.20× | 26892 | n/a |
|  | vlt | 5/5 | 1253 / 1343 ms | 0.10× | 210.3 MiB / 211.7 MiB | 0.31× | 27143 | n/a |
|  | upm | 5/5 | 590 / 633 ms | 0.22× | 196.7 MiB / 198.2 MiB | 0.33× | 26986 | n/a |
|  | yarn | 5/5 | 1014 / 1022 ms | 0.13× | 378.3 MiB / 378.8 MiB | 0.17× | 25015 | n/a |
|  | aube | 5/5 | 628 / 658 ms | 0.20× | 903.1 MiB / 918.8 MiB | 0.07× | 26837 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 367 / 417 ms | 1.00× | 106.0 MiB / 112.1 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 402 / 707 ms | 0.91× | 107.4 MiB / 114.1 MiB | 0.99× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 423 / 454 ms | 0.87× | 137.4 MiB / 140.6 MiB | 0.77× | 24528 | n/a |
|  | pnpm | 5/5 | 462 / 463 ms | 0.79× | 521.6 MiB / 567.0 MiB | 0.20× | 27230 | n/a |
|  | pnpm13 | 5/5 | 353 / 377 ms | 1.04× | 667.7 MiB / 680.0 MiB | 0.16× | 570 | n/a |
|  | npm | 5/5 | 18264 / 18315 ms | 0.02× | 763.5 MiB / 764.5 MiB | 0.14× | 24314 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 274 / 366 ms | 1.00× | 104.3 MiB / 109.9 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 309 / 423 ms | 0.89× | 105.5 MiB / 107.9 MiB | 0.99× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 403 / 435 ms | 0.68× | 136.0 MiB / 141.9 MiB | 0.77× | 24528 | n/a |
|  | pnpm | 5/5 | 651 / 721 ms | 0.42× | 422.4 MiB / 449.6 MiB | 0.25× | 27230 | n/a |
|  | pnpm13 | 5/5 | 518 / 534 ms | 0.53× | 594.0 MiB / 662.5 MiB | 0.18× | 570 | n/a |
|  | npm | 5/5 | 18202 / 18719 ms | 0.02× | 761.6 MiB / 763.6 MiB | 0.14× | 24314 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 632 / 640 ms | 1.00× | 94.4 MiB / 115.4 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 646 / 665 ms | 0.98× | 103.9 MiB / 124.4 MiB | 0.91× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 475 / 482 ms | 1.33× | 63.2 MiB / 69.9 MiB | 1.49× | 24528 | n/a |
|  | pnpm | 5/5 | 1110 / 1139 ms | 0.57× | 388.1 MiB / 392.4 MiB | 0.24× | 27230 | n/a |
|  | pnpm13 | 5/5 | 1174 / 1234 ms | 0.54× | 672.2 MiB / 732.9 MiB | 0.14× | 570 | n/a |
|  | npm | 5/5 | 10625 / 10721 ms | 0.06× | 460.2 MiB / 467.0 MiB | 0.21× | 24314 | n/a |
|  | nub | 5/5 | 1198 / 1263 ms | 0.53× | 1633.1 MiB / 1731.2 MiB | 0.06× | 26839 | n/a |
|  | deno | 5/5 | 1572 / 1671 ms | 0.40× | 194.8 MiB / 286.4 MiB | 0.48× | 26892 | n/a |
|  | vlt | 5/5 | 1975 / 2024 ms | 0.32× | 441.3 MiB / 462.5 MiB | 0.21× | 27143 | n/a |
|  | upm | 5/5 | 2055 / 2073 ms | 0.31× | 426.5 MiB / 440.6 MiB | 0.22× | 26986 | n/a |
|  | yarn | 5/5 | 888 / 1019 ms | 0.71× | 319.6 MiB / 350.1 MiB | 0.30× | 25015 | n/a |
|  | aube | 5/5 | 689 / 701 ms | 0.92× | 356.8 MiB / 360.8 MiB | 0.26× | 26762 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 47 / 48 ms | 1.00× | 34.9 MiB / 35.0 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 68 / 69 ms | 0.69× | 35.1 MiB / 35.3 MiB | 0.99× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 85 / 88 ms | 0.55× | 22.1 MiB / 22.2 MiB | 1.58× | 24528 | n/a |
|  | pnpm | 5/5 | 281 / 306 ms | 0.17× | 150.1 MiB / 154.1 MiB | 0.23× | 27230 | n/a |
|  | pnpm13 | 5/5 | 105 / 109 ms | 0.45× | 182.3 MiB / 188.1 MiB | 0.19× | 570 | n/a |
|  | npm | 5/5 | 5931 / 6002 ms | 0.01× | 613.4 MiB / 628.9 MiB | 0.06× | 24314 | n/a |
|  | nub | 5/5 | 260 / 269 ms | 0.18× | 135.3 MiB / 139.4 MiB | 0.26× | 26839 | n/a |
|  | deno | 5/5 | 228 / 239 ms | 0.21× | 35.4 MiB / 35.7 MiB | 0.99× | 26892 | n/a |
|  | vlt | 5/5 | 849 / 866 ms | 0.06× | 150.8 MiB / 152.3 MiB | 0.23× | 27143 | n/a |
|  | upm | 5/5 | 359 / 388 ms | 0.13× | 110.2 MiB / 112.2 MiB | 0.32× | 26986 | n/a |
|  | yarn | 5/5 | 365 / 369 ms | 0.13× | 126.1 MiB / 143.7 MiB | 0.28× | 25015 | n/a |
|  | aube | 5/5 | 215 / 216 ms | 0.22× | 107.9 MiB / 110.1 MiB | 0.32× | 26762 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 8 / 8 ms | 1.00× | 15.4 MiB / 15.5 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 8 / 8 ms | 1.00× | 15.6 MiB / 15.8 MiB | 0.99× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 18 / 21 ms | 0.44× | 20.7 MiB / 20.8 MiB | 0.74× | 24528 | n/a |
|  | pnpm | 5/5 | 17 / 17 ms | 0.47× | 36.0 MiB / 36.0 MiB | 0.43× | 27230 | n/a |
|  | pnpm13 | 5/5 | 1568 / 1599 ms | 0.01× | 401.9 MiB / 415.9 MiB | 0.04× | 570 | n/a |
|  | npm | 5/5 | 4226 / 4320 ms | 0.00× | 264.9 MiB / 265.0 MiB | 0.06× | 24314 | n/a |
|  | nub | 5/5 | 25 / 25 ms | 0.32× | 39.4 MiB / 39.5 MiB | 0.39× | 26839 | n/a |
|  | deno | 5/5 | 138 / 147 ms | 0.06× | 37.9 MiB / 37.9 MiB | 0.41× | 26892 | n/a |
|  | vlt | 5/5 | 271 / 275 ms | 0.03× | 96.7 MiB / 97.4 MiB | 0.16× | 27143 | n/a |
|  | upm | 5/5 | 44 / 45 ms | 0.18× | 52.2 MiB / 52.4 MiB | 0.30× | 26986 | n/a |
|  | yarn | 5/5 | 738 / 933 ms | 0.01× | 358.7 MiB / 387.5 MiB | 0.04× | 25015 | n/a |
|  | aube | 5/5 | 10 / 12 ms | 0.80× | 26.3 MiB / 26.3 MiB | 0.59× | 26837 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 8 / 8 ms | 1.00× | 15.4 MiB / 15.4 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 8 / 8 ms | 1.00× | 15.6 MiB / 15.8 MiB | 0.99× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 19 / 21 ms | 0.42× | 20.7 MiB / 20.8 MiB | 0.74× | 24528 | n/a |
|  | pnpm | 5/5 | 18 / 19 ms | 0.44× | 36.0 MiB / 36.0 MiB | 0.43× | 27230 | n/a |
|  | pnpm13 | 5/5 | 107 / 111 ms | 0.07× | 205.2 MiB / 209.3 MiB | 0.08× | 570 | n/a |
|  | npm | 5/5 | 1241 / 1251 ms | 0.01× | 221.4 MiB / 222.4 MiB | 0.07× | 24314 | n/a |
|  | nub | 5/5 | 24 / 25 ms | 0.33× | 41.4 MiB / 41.6 MiB | 0.37× | 26839 | n/a |
|  | deno | 5/5 | 34 / 36 ms | 0.24× | 31.9 MiB / 32.0 MiB | 0.48× | 26892 | n/a |
|  | vlt | 5/5 | 268 / 273 ms | 0.03× | 96.5 MiB / 96.9 MiB | 0.16× | 27143 | n/a |
|  | upm | 5/5 | 43 / 44 ms | 0.19× | 52.2 MiB / 52.5 MiB | 0.30× | 26986 | n/a |
|  | yarn | 5/5 | 18 / 19 ms | 0.44× | 25.5 MiB / 25.6 MiB | 0.60× | 25015 | n/a |
|  | aube | 5/5 | 11 / 13 ms | 0.73× | 24.3 MiB / 26.2 MiB | 0.64× | 26837 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 58 / 68 ms<br>body 54 / 66 ms | 1 / 1 | 3.0 ms / 0.0 ms | 0 | 9.3 MiB / 9.3 MiB (1.00×) | @esbuild/linux-arm64@0.25.12 ×3 |
| First install, ever | lpm-stable | pipeline 67 / 69 ms<br>body 63 / 66 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 9.3 MiB / 9.3 MiB (1.00×) | @esbuild/linux-arm64@0.21.5 ×1, @esbuild/linux-arm64@0.25.12 ×2 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 0 / 0 ms<br>body 159 / 163 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 27.3 MiB / 27.3 MiB (1.00×) | lucide-react@0.469.0 ×3 |
| CI without a cache | lpm-stable | pipeline 0 / 0 ms<br>body 166 / 178 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 27.3 MiB / 27.3 MiB (1.00×) | lucide-react@0.469.0 ×3 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
