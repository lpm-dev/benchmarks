# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Product security and release-age defaults. Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Manager order: random per comparison group and reversed in the next sample, seed `648533951a7e90eb0979ad2826ef2136` (shuffle-reverse-pairs-v1)
- Fixture SHA-256: `5e8b03af750f844f72ee443169b7a427e7cb87df15904bfe478ac661877e1fa8` (tree `5a84cd680607aa7608e04144d1fb295f702c96e8e13cdd97d690a6f24decd365`)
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
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 1167 / 1909 ms | 1.00× | 184.3 MiB / 189.8 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1148 / 1388 ms | 1.02× | 197.2 MiB / 208.9 MiB | 0.93× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 959 / 1045 ms | 1.22× | 242.5 MiB / 266.4 MiB | 0.76× | 24528 | n/a |
|  | pnpm | 5/5 | 2072 / 2186 ms | 0.56× | 518.3 MiB / 559.4 MiB | 0.36× | 27170 | n/a |
|  | pnpm13 | 5/5 | 2161 / 2292 ms | 0.54× | 976.4 MiB / 1113.8 MiB | 0.19× | 570 | n/a |
|  | npm | 5/5 | 26415 / 27338 ms | 0.04× | 574.6 MiB / 582.0 MiB | 0.32× | 24314 | n/a |
|  | nub | 5/5 | 3090 / 8200 ms | 0.38× | 1482.6 MiB / 1762.7 MiB | 0.12× | 26779 | n/a |
|  | deno | 5/5 | 2403 / 2659 ms | 0.49× | 578.1 MiB / 620.7 MiB | 0.32× | 26832 | n/a |
|  | vlt | 5/5 | 7178 / 7360 ms | 0.16× | 981.2 MiB / 1003.0 MiB | 0.19× | 27143 | n/a |
|  | upm | 5/5 | 3823 / 4149 ms | 0.31× | 872.8 MiB / 910.5 MiB | 0.21× | 26926 | n/a |
|  | yarn | 5/5 | 2626 / 2715 ms | 0.44× | 1020.7 MiB / 1025.7 MiB | 0.18× | 24534 | n/a |
|  | aube | 5/5 | 2065 / 12355 ms | 0.57× | 1432.6 MiB / 1491.9 MiB | 0.13× | 26777 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 146 / 152 ms | 1.00× | 63.1 MiB / 64.0 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 145 / 232 ms | 1.01× | 66.0 MiB / 70.4 MiB | 0.96× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 129 / 142 ms | 1.13× | 112.3 MiB / 114.1 MiB | 0.56× | 24528 | n/a |
|  | pnpm | 5/5 | 498 / 506 ms | 0.29× | 541.8 MiB / 561.9 MiB | 0.12× | 27170 | n/a |
|  | pnpm13 | 5/5 | 379 / 404 ms | 0.39× | 717.0 MiB / 798.4 MiB | 0.09× | 570 | n/a |
|  | npm | 5/5 | 12530 / 12793 ms | 0.01× | 759.7 MiB / 762.3 MiB | 0.08× | 24314 | n/a |
|  | nub | 5/5 | 2885 / 3405 ms | 0.05× | 1202.3 MiB / 1230.8 MiB | 0.05× | 26779 | n/a |
|  | deno | 5/5 | 449 / 496 ms | 0.33× | 340.0 MiB / 340.5 MiB | 0.19× | 26832 | n/a |
|  | vlt | 5/5 | 1212 / 1252 ms | 0.12× | 208.0 MiB / 209.0 MiB | 0.30× | 27143 | n/a |
|  | upm | 5/5 | 597 / 638 ms | 0.24× | 198.2 MiB / 205.0 MiB | 0.32× | 26926 | n/a |
|  | yarn | 5/5 | 1021 / 1043 ms | 0.14× | 379.0 MiB / 391.9 MiB | 0.17× | 24534 | n/a |
|  | aube | 5/5 | 645 / 707 ms | 0.23× | 898.8 MiB / 916.8 MiB | 0.07× | 26777 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 421 / 629 ms | 1.00× | 106.2 MiB / 116.5 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 354 / 418 ms | 1.19× | 108.0 MiB / 118.3 MiB | 0.98× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 427 / 472 ms | 0.99× | 135.8 MiB / 145.9 MiB | 0.78× | 24528 | n/a |
|  | pnpm | 5/5 | 496 / 506 ms | 0.85× | 487.9 MiB / 539.3 MiB | 0.22× | 27170 | n/a |
|  | pnpm13 | 5/5 | 386 / 392 ms | 1.09× | 744.5 MiB / 769.8 MiB | 0.14× | 570 | n/a |
|  | npm | 5/5 | 17721 / 18280 ms | 0.02× | 760.8 MiB / 761.7 MiB | 0.14× | 24314 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 324 / 352 ms | 1.00× | 105.5 MiB / 106.4 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 305 / 485 ms | 1.06× | 105.3 MiB / 110.6 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 417 / 1259 ms | 0.78× | 137.5 MiB / 173.1 MiB | 0.77× | 24528 | n/a |
|  | pnpm | 5/5 | 661 / 743 ms | 0.49× | 436.2 MiB / 455.0 MiB | 0.24× | 27170 | n/a |
|  | pnpm13 | 5/5 | 540 / 634 ms | 0.60× | 641.7 MiB / 736.0 MiB | 0.16× | 570 | n/a |
|  | npm | 5/5 | 17693 / 18360 ms | 0.02× | 761.4 MiB / 764.9 MiB | 0.14× | 24314 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 650 / 696 ms | 1.00× | 103.3 MiB / 108.5 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 651 / 668 ms | 1.00× | 100.3 MiB / 104.4 MiB | 1.03× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 473 / 506 ms | 1.37× | 65.6 MiB / 73.1 MiB | 1.57× | 24528 | n/a |
|  | pnpm | 5/5 | 1298 / 1488 ms | 0.50× | 404.2 MiB / 455.1 MiB | 0.26× | 27170 | n/a |
|  | pnpm13 | 5/5 | 1363 / 1390 ms | 0.48× | 719.2 MiB / 810.4 MiB | 0.14× | 570 | n/a |
|  | npm | 5/5 | 10391 / 10631 ms | 0.06× | 432.9 MiB / 459.3 MiB | 0.24× | 24314 | n/a |
|  | nub | 5/5 | 1242 / 1287 ms | 0.52× | 1674.5 MiB / 1705.2 MiB | 0.06× | 26779 | n/a |
|  | deno | 5/5 | 1583 / 1695 ms | 0.41× | 231.5 MiB / 269.9 MiB | 0.45× | 26832 | n/a |
|  | vlt | 5/5 | 1910 / 1922 ms | 0.34× | 432.9 MiB / 457.8 MiB | 0.24× | 27143 | n/a |
|  | upm | 5/5 | 2032 / 2068 ms | 0.32× | 433.3 MiB / 440.0 MiB | 0.24× | 26926 | n/a |
|  | yarn | 5/5 | 894 / 1035 ms | 0.73× | 319.5 MiB / 335.9 MiB | 0.32× | 24534 | n/a |
|  | aube | 5/5 | 705 / 723 ms | 0.92× | 352.8 MiB / 364.8 MiB | 0.29× | 26702 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 67 / 75 ms | 1.00× | 34.0 MiB / 34.1 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 65 / 68 ms | 1.03× | 35.1 MiB / 35.3 MiB | 0.97× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 82 / 85 ms | 0.82× | 22.1 MiB / 22.2 MiB | 1.54× | 24528 | n/a |
|  | pnpm | 5/5 | 298 / 308 ms | 0.22× | 152.1 MiB / 152.2 MiB | 0.22× | 27170 | n/a |
|  | pnpm13 | 5/5 | 108 / 111 ms | 0.62× | 176.1 MiB / 184.2 MiB | 0.19× | 570 | n/a |
|  | npm | 5/5 | 5605 / 5823 ms | 0.01× | 618.6 MiB / 629.2 MiB | 0.05× | 24314 | n/a |
|  | nub | 5/5 | 266 / 268 ms | 0.25× | 133.3 MiB / 147.2 MiB | 0.25× | 26779 | n/a |
|  | deno | 5/5 | 227 / 251 ms | 0.30× | 35.4 MiB / 35.6 MiB | 0.96× | 26832 | n/a |
|  | vlt | 5/5 | 826 / 851 ms | 0.08× | 148.5 MiB / 148.7 MiB | 0.23× | 27143 | n/a |
|  | upm | 5/5 | 366 / 369 ms | 0.18× | 110.1 MiB / 113.1 MiB | 0.31× | 26926 | n/a |
|  | yarn | 5/5 | 364 / 372 ms | 0.18× | 128.5 MiB / 137.6 MiB | 0.26× | 24534 | n/a |
|  | aube | 5/5 | 214 / 216 ms | 0.31× | 116.0 MiB / 125.9 MiB | 0.29× | 26702 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 7 / 8 ms | 1.00× | 14.7 MiB / 14.7 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 7 ms | 1.00× | 15.6 MiB / 15.8 MiB | 0.94× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 18 / 19 ms | 0.39× | 20.7 MiB / 20.8 MiB | 0.71× | 24528 | n/a |
|  | pnpm | 5/5 | 16 / 19 ms | 0.44× | 36.0 MiB / 36.0 MiB | 0.41× | 27170 | n/a |
|  | pnpm13 | 5/5 | 1586 / 1609 ms | 0.00× | 407.6 MiB / 423.1 MiB | 0.04× | 570 | n/a |
|  | npm | 5/5 | 4241 / 4317 ms | 0.00× | 264.7 MiB / 265.0 MiB | 0.06× | 24314 | n/a |
|  | nub | 5/5 | 23 / 25 ms | 0.30× | 39.5 MiB / 39.5 MiB | 0.37× | 26779 | n/a |
|  | deno | 5/5 | 135 / 146 ms | 0.05× | 37.9 MiB / 38.1 MiB | 0.39× | 26832 | n/a |
|  | vlt | 5/5 | 272 / 278 ms | 0.03× | 96.8 MiB / 97.9 MiB | 0.15× | 27143 | n/a |
|  | upm | 5/5 | 42 / 46 ms | 0.17× | 52.1 MiB / 52.2 MiB | 0.28× | 26926 | n/a |
|  | yarn | 5/5 | 679 / 720 ms | 0.01× | 344.5 MiB / 406.1 MiB | 0.04× | 24534 | n/a |
|  | aube | 5/5 | 10 / 10 ms | 0.70× | 24.3 MiB / 26.4 MiB | 0.61× | 26777 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 7 / 7 ms | 1.00× | 14.7 MiB / 14.7 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 7 ms | 1.00× | 15.6 MiB / 15.8 MiB | 0.94× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 17 / 19 ms | 0.41× | 20.6 MiB / 20.7 MiB | 0.72× | 24528 | n/a |
|  | pnpm | 5/5 | 16 / 16 ms | 0.44× | 36.0 MiB / 36.0 MiB | 0.41× | 27170 | n/a |
|  | pnpm13 | 5/5 | 108 / 114 ms | 0.06× | 203.1 MiB / 209.4 MiB | 0.07× | 570 | n/a |
|  | npm | 5/5 | 1230 / 1235 ms | 0.01× | 221.0 MiB / 222.2 MiB | 0.07× | 24314 | n/a |
|  | nub | 5/5 | 23 / 24 ms | 0.30× | 41.5 MiB / 41.5 MiB | 0.36× | 26779 | n/a |
|  | deno | 5/5 | 34 / 35 ms | 0.21× | 31.8 MiB / 31.8 MiB | 0.46× | 26832 | n/a |
|  | vlt | 5/5 | 269 / 272 ms | 0.03× | 96.6 MiB / 97.7 MiB | 0.15× | 27143 | n/a |
|  | upm | 5/5 | 42 / 42 ms | 0.17× | 52.2 MiB / 52.4 MiB | 0.28× | 26926 | n/a |
|  | yarn | 5/5 | 17 / 17 ms | 0.41× | 25.4 MiB / 25.5 MiB | 0.58× | 24534 | n/a |
|  | aube | 5/5 | 10 / 11 ms | 0.70× | 24.0 MiB / 26.2 MiB | 0.61× | 26777 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 77 / 80 ms<br>body 71 / 74 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 9.3 MiB / 9.3 MiB (1.00×) | @esbuild/linux-arm64@0.25.12 ×3 |
| First install, ever | lpm-stable | pipeline 64 / 68 ms<br>body 34 / 62 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 9.3 MiB / 9.3 MiB (1.00×) | @esbuild/linux-arm64@0.25.12 ×2, @rollup/rollup-linux-arm64-gnu@4.71.1 ×1 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 0 / 0 ms<br>body 149 / 156 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 27.3 MiB / 27.3 MiB (1.00×) | lucide-react@0.469.0 ×3 |
| CI without a cache | lpm-stable | pipeline 0 / 0 ms<br>body 170 / 172 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 27.3 MiB / 27.3 MiB (1.00×) | lucide-react@0.469.0 ×3 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
