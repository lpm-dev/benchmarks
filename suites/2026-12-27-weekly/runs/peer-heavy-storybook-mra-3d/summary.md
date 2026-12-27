# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Explicit min-release-age override: 3d (259200s; LPM policy: strict). Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Min release age: 3d (259200s; LPM policy: strict)
- Manager order: random per comparison group and reversed in the next sample, seed `1935dcbb79342c66e8ba9fd4480a495e` (shuffle-reverse-pairs-v1)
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
- upm: 1.5.1 (`99f34e8e9ef7cde27d7c82fd7f741f91856f92e0a6b576cfd764ede56d9c6dea`)
- yarn: 6.0.0-rc.25 (`2721bdc55d46879c2d691655f703a6de41067430351c592c3ae59c8ec0e6c6d8`)
- aube: 2.13.0 linux-arm64 (2026-12-20) (`7b32fe235e7ba2201765c779d4d9c7a5cb7442378250dd29f44279d56d54680c`)
- Host: unknown, 15941.5 MiB RAM, linux-arm64, filesystem ext4
- Timing: scored wall/RSS samples omit timing instrumentation; separate LPM-only diagnostics use --timing with trace detail
- Scripts: install scripts disabled for every manager (LPM --policy=deny + staged project install lifecycle scripts stripped)

| Scenario | Manager | Successes / attempts | Wall median / p95 | LPM/manager wall | RSS median / p95 | LPM/manager RSS | node_modules entries (median) | LPM resolve / fetch / link median |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 1456 / 1874 ms | 1.00× | 204.2 MiB / 217.1 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1353 / 1393 ms | 1.08× | 187.2 MiB / 192.6 MiB | 1.09× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 1401 / 1440 ms | 1.04× | 396.6 MiB / 414.0 MiB | 0.51× | 24479 | n/a |
|  | pnpm | 5/5 | 1829 / 1934 ms | 0.80× | 549.4 MiB / 571.4 MiB | 0.37× | 27170 | n/a |
|  | pnpm13 | 5/5 | 2040 / 2066 ms | 0.71× | 929.3 MiB / 1103.4 MiB | 0.22× | 570 | n/a |
|  | npm | 5/5 | 25108 / 26240 ms | 0.06× | 627.5 MiB / 635.5 MiB | 0.33× | 24265 | n/a |
|  | nub | 5/5 | 3105 / 3409 ms | 0.47× | 1697.0 MiB / 1875.8 MiB | 0.12× | 26779 | n/a |
|  | deno | 5/5 | 2267 / 2853 ms | 0.64× | 635.6 MiB / 647.0 MiB | 0.32× | 26832 | n/a |
|  | upm | 5/5 | 3539 / 3601 ms | 0.41× | 866.0 MiB / 877.4 MiB | 0.24× | 26926 | n/a |
|  | yarn | 5/5 | 2581 / 2736 ms | 0.56× | 1024.3 MiB / 1055.5 MiB | 0.20× | 24534 | n/a |
|  | aube | 5/5 | 1868 / 2003 ms | 0.78× | 1475.5 MiB / 1494.4 MiB | 0.14× | 26777 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 147 / 157 ms | 1.00× | 92.0 MiB / 92.3 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 165 / 170 ms | 0.89× | 90.6 MiB / 94.5 MiB | 1.02× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 119 / 129 ms | 1.24× | 111.5 MiB / 112.2 MiB | 0.83× | 24479 | n/a |
|  | pnpm | 5/5 | 482 / 498 ms | 0.30× | 496.9 MiB / 598.6 MiB | 0.19× | 27170 | n/a |
|  | pnpm13 | 5/5 | 367 / 389 ms | 0.40× | 744.6 MiB / 777.1 MiB | 0.12× | 570 | n/a |
|  | npm | 5/5 | 12390 / 12695 ms | 0.01× | 1030.0 MiB / 1036.1 MiB | 0.09× | 24265 | n/a |
|  | nub | 5/5 | 2558 / 2995 ms | 0.06× | 1182.5 MiB / 1256.5 MiB | 0.08× | 26779 | n/a |
|  | deno | 5/5 | 450 / 469 ms | 0.33× | 342.8 MiB / 343.4 MiB | 0.27× | 26832 | n/a |
|  | upm | 5/5 | 564 / 577 ms | 0.26× | 201.7 MiB / 204.0 MiB | 0.46× | 26926 | n/a |
|  | yarn | 5/5 | 975 / 1002 ms | 0.15× | 382.9 MiB / 386.4 MiB | 0.24× | 24534 | n/a |
|  | aube | 5/5 | 554 / 563 ms | 0.27× | 904.9 MiB / 922.9 MiB | 0.10× | 26777 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 371 / 523 ms | 1.00× | 147.2 MiB / 148.1 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 360 / 409 ms | 1.03× | 148.2 MiB / 149.5 MiB | 0.99× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 417 / 473 ms | 0.89× | 135.5 MiB / 142.1 MiB | 1.09× | 24479 | n/a |
|  | pnpm | 5/5 | 484 / 494 ms | 0.77× | 503.3 MiB / 551.3 MiB | 0.29× | 27170 | n/a |
|  | pnpm13 | 5/5 | 373 / 389 ms | 0.99× | 741.5 MiB / 809.8 MiB | 0.20× | 570 | n/a |
|  | npm | 5/5 | 16970 / 17425 ms | 0.02× | 1036.9 MiB / 1043.4 MiB | 0.14× | 24265 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 468 / 579 ms | 1.00× | 149.5 MiB / 150.5 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 492 / 573 ms | 0.95× | 150.8 MiB / 152.8 MiB | 0.99× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 392 / 531 ms | 1.19× | 134.6 MiB / 137.7 MiB | 1.11× | 24479 | n/a |
|  | pnpm | 5/5 | 646 / 682 ms | 0.72× | 426.3 MiB / 459.1 MiB | 0.35× | 27170 | n/a |
|  | pnpm13 | 5/5 | 496 / 539 ms | 0.94× | 659.1 MiB / 670.3 MiB | 0.23× | 570 | n/a |
|  | npm | 5/5 | 17105 / 17269 ms | 0.03× | 1038.8 MiB / 1050.2 MiB | 0.14× | 24265 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 566 / 654 ms | 1.00× | 111.5 MiB / 116.2 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 588 / 594 ms | 0.96× | 101.4 MiB / 116.8 MiB | 1.10× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 432 / 446 ms | 1.31× | 66.9 MiB / 75.5 MiB | 1.67× | 24479 | n/a |
|  | pnpm | 5/5 | 1215 / 1291 ms | 0.47× | 397.8 MiB / 404.7 MiB | 0.28× | 27170 | n/a |
|  | pnpm13 | 5/5 | 1283 / 1321 ms | 0.44× | 760.1 MiB / 805.6 MiB | 0.15× | 570 | n/a |
|  | npm | 5/5 | 10467 / 10727 ms | 0.05× | 606.3 MiB / 607.1 MiB | 0.18× | 24265 | n/a |
|  | nub | 5/5 | 1098 / 1122 ms | 0.52× | 1635.1 MiB / 1673.2 MiB | 0.07× | 26779 | n/a |
|  | deno | 5/5 | 1448 / 1547 ms | 0.39× | 287.8 MiB / 289.2 MiB | 0.39× | 26832 | n/a |
|  | upm | 5/5 | 1770 / 1789 ms | 0.32× | 421.5 MiB / 440.9 MiB | 0.26× | 26926 | n/a |
|  | yarn | 5/5 | 804 / 1025 ms | 0.70× | 330.3 MiB / 336.4 MiB | 0.34× | 24534 | n/a |
|  | aube | 5/5 | 659 / 838 ms | 0.86× | 350.8 MiB / 368.7 MiB | 0.32× | 26702 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 46 / 46 ms | 1.00× | 35.3 MiB / 35.4 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 64 / 65 ms | 0.72× | 35.9 MiB / 36.0 MiB | 0.99× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 80 / 84 ms | 0.57× | 22.1 MiB / 22.3 MiB | 1.60× | 24479 | n/a |
|  | pnpm | 5/5 | 302 / 309 ms | 0.15× | 148.3 MiB / 158.4 MiB | 0.24× | 27170 | n/a |
|  | pnpm13 | 5/5 | 105 / 110 ms | 0.44× | 180.1 MiB / 182.1 MiB | 0.20× | 570 | n/a |
|  | npm | 5/5 | 5761 / 5845 ms | 0.01× | 886.9 MiB / 888.8 MiB | 0.04× | 24265 | n/a |
|  | nub | 5/5 | 250 / 260 ms | 0.18× | 131.3 MiB / 139.2 MiB | 0.27× | 26779 | n/a |
|  | deno | 5/5 | 232 / 255 ms | 0.20× | 35.3 MiB / 35.6 MiB | 1.00× | 26832 | n/a |
|  | upm | 5/5 | 356 / 364 ms | 0.13× | 110.0 MiB / 112.5 MiB | 0.32× | 26926 | n/a |
|  | yarn | 5/5 | 350 / 358 ms | 0.13× | 126.3 MiB / 144.9 MiB | 0.28× | 24534 | n/a |
|  | aube | 5/5 | 209 / 248 ms | 0.22× | 107.8 MiB / 127.9 MiB | 0.33× | 26702 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 7 / 8 ms | 1.00× | 16.2 MiB / 16.3 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 8 ms | 1.00× | 16.4 MiB / 16.4 MiB | 0.99× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 18 / 21 ms | 0.39× | 20.8 MiB / 20.8 MiB | 0.78× | 24479 | n/a |
|  | pnpm | 5/5 | 16 / 20 ms | 0.44× | 36.1 MiB / 36.1 MiB | 0.45× | 27170 | n/a |
|  | pnpm13 | 5/5 | 1489 / 1528 ms | 0.00× | 389.7 MiB / 419.4 MiB | 0.04× | 570 | n/a |
|  | npm | 5/5 | 4839 / 5001 ms | 0.00× | 412.1 MiB / 414.2 MiB | 0.04× | 24265 | n/a |
|  | nub | 5/5 | 22 / 23 ms | 0.32× | 39.5 MiB / 39.5 MiB | 0.41× | 26779 | n/a |
|  | deno | 5/5 | 108 / 115 ms | 0.06× | 37.8 MiB / 39.5 MiB | 0.43× | 26832 | n/a |
|  | upm | 5/5 | 41 / 41 ms | 0.17× | 52.1 MiB / 52.2 MiB | 0.31× | 26926 | n/a |
|  | yarn | 5/5 | 615 / 922 ms | 0.01× | 345.8 MiB / 355.7 MiB | 0.05× | 24534 | n/a |
|  | aube | 5/5 | 10 / 10 ms | 0.70× | 26.3 MiB / 26.3 MiB | 0.62× | 26777 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 7 / 8 ms | 1.00× | 16.2 MiB / 16.2 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 7 ms | 1.00× | 16.4 MiB / 16.4 MiB | 0.99× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 17 / 18 ms | 0.41× | 20.7 MiB / 20.8 MiB | 0.78× | 24479 | n/a |
|  | pnpm | 5/5 | 16 / 17 ms | 0.44× | 36.2 MiB / 36.2 MiB | 0.45× | 27170 | n/a |
|  | pnpm13 | 5/5 | 102 / 123 ms | 0.07× | 209.1 MiB / 213.2 MiB | 0.08× | 570 | n/a |
|  | npm | 5/5 | 1464 / 1501 ms | 0.00× | 482.1 MiB / 507.9 MiB | 0.03× | 24265 | n/a |
|  | nub | 5/5 | 22 / 23 ms | 0.32× | 41.5 MiB / 41.5 MiB | 0.39× | 26779 | n/a |
|  | deno | 5/5 | 33 / 33 ms | 0.21× | 31.9 MiB / 32.0 MiB | 0.51× | 26832 | n/a |
|  | upm | 5/5 | 41 / 42 ms | 0.17× | 52.2 MiB / 52.2 MiB | 0.31× | 26926 | n/a |
|  | yarn | 5/5 | 17 / 18 ms | 0.41× | 25.4 MiB / 25.4 MiB | 0.64× | 24534 | n/a |
|  | aube | 5/5 | 10 / 10 ms | 0.70× | 26.3 MiB / 26.4 MiB | 0.62× | 26777 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 63 / 78 ms<br>body 52 / 75 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 9.3 MiB / 9.3 MiB (1.00×) | none ×1, @esbuild/linux-arm64@0.25.12 ×2 |
| First install, ever | lpm-stable | pipeline 0 / 3 ms<br>body 3 / 3 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 0.1 MiB / 0.1 MiB (1.00×) | @pkgjs/parseargs@0.11.0 ×1, none ×2 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 0 / 0 ms<br>body 129 / 151 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 27.3 MiB / 27.3 MiB (1.00×) | lucide-react@0.469.0 ×3 |
| CI without a cache | lpm-stable | pipeline 0 / 0 ms<br>body 142 / 143 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 27.3 MiB / 27.3 MiB (1.00×) | lucide-react@0.469.0 ×3 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
