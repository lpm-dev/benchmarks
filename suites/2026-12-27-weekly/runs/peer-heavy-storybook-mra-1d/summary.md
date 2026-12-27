# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Explicit min-release-age override: 1d (86400s; LPM policy: strict). Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Min release age: 1d (86400s; LPM policy: strict)
- Manager order: random per comparison group and reversed in the next sample, seed `5338c48f18d9badfe44a3bf56c0d8aba` (shuffle-reverse-pairs-v1)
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
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 1346 / 1457 ms | 1.00× | 209.6 MiB / 226.1 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1317 / 1577 ms | 1.02× | 192.3 MiB / 204.7 MiB | 1.09× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 1332 / 1489 ms | 1.01× | 345.5 MiB / 395.7 MiB | 0.61× | 24528 | n/a |
|  | pnpm | 5/5 | 1461 / 1499 ms | 0.92× | 477.2 MiB / 501.2 MiB | 0.44× | 27230 | n/a |
|  | pnpm13 | 5/5 | 1606 / 1713 ms | 0.84× | 899.3 MiB / 924.4 MiB | 0.23× | 570 | n/a |
|  | npm | 5/5 | 24880 / 25526 ms | 0.05× | 629.2 MiB / 653.4 MiB | 0.33× | 24314 | n/a |
|  | nub | 5/5 | 3706 / 4123 ms | 0.36× | 2147.4 MiB / 2281.5 MiB | 0.10× | 26839 | n/a |
|  | deno | 5/5 | 1851 / 2460 ms | 0.73× | 521.1 MiB / 528.7 MiB | 0.40× | 26892 | n/a |
|  | upm | 5/5 | 3337 / 3413 ms | 0.40× | 761.4 MiB / 789.1 MiB | 0.28× | 26986 | n/a |
|  | yarn | 5/5 | 2562 / 2700 ms | 0.53× | 1013.4 MiB / 1074.5 MiB | 0.21× | 25015 | n/a |
|  | aube | 5/5 | 1900 / 1984 ms | 0.71× | 1462.5 MiB / 1527.6 MiB | 0.14× | 26837 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 155 / 159 ms | 1.00× | 90.2 MiB / 94.4 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 175 / 190 ms | 0.89× | 90.9 MiB / 93.7 MiB | 0.99× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 128 / 142 ms | 1.21× | 112.3 MiB / 113.3 MiB | 0.80× | 24528 | n/a |
|  | pnpm | 5/5 | 468 / 490 ms | 0.33× | 460.4 MiB / 555.2 MiB | 0.20× | 27230 | n/a |
|  | pnpm13 | 5/5 | 362 / 381 ms | 0.43× | 686.1 MiB / 718.8 MiB | 0.13× | 570 | n/a |
|  | npm | 5/5 | 12769 / 12935 ms | 0.01× | 1031.5 MiB / 1039.9 MiB | 0.09× | 24314 | n/a |
|  | nub | 5/5 | 1690 / 1903 ms | 0.09× | 1004.0 MiB / 1008.2 MiB | 0.09× | 26839 | n/a |
|  | deno | 5/5 | 445 / 467 ms | 0.35× | 331.2 MiB / 332.2 MiB | 0.27× | 26892 | n/a |
|  | upm | 5/5 | 588 / 607 ms | 0.26× | 198.2 MiB / 198.8 MiB | 0.46× | 26986 | n/a |
|  | yarn | 5/5 | 1007 / 1012 ms | 0.15× | 382.0 MiB / 400.1 MiB | 0.24× | 25015 | n/a |
|  | aube | 5/5 | 569 / 585 ms | 0.27× | 898.9 MiB / 919.0 MiB | 0.10× | 26837 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 368 / 456 ms | 1.00× | 145.0 MiB / 145.2 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 386 / 484 ms | 0.95× | 146.2 MiB / 148.4 MiB | 0.99× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 387 / 469 ms | 0.95× | 132.9 MiB / 134.5 MiB | 1.09× | 24528 | n/a |
|  | pnpm | 5/5 | 493 / 500 ms | 0.75× | 461.8 MiB / 548.8 MiB | 0.31× | 27230 | n/a |
|  | pnpm13 | 5/5 | 354 / 370 ms | 1.04× | 669.6 MiB / 714.9 MiB | 0.22× | 570 | n/a |
|  | npm | 5/5 | 17206 / 17453 ms | 0.02× | 1042.0 MiB / 1045.0 MiB | 0.14× | 24314 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 442 / 536 ms | 1.00× | 147.4 MiB / 148.2 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 478 / 568 ms | 0.92× | 147.2 MiB / 148.6 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 426 / 482 ms | 1.04× | 135.4 MiB / 135.6 MiB | 1.09× | 24528 | n/a |
|  | pnpm | 5/5 | 633 / 716 ms | 0.70× | 406.2 MiB / 461.0 MiB | 0.36× | 27230 | n/a |
|  | pnpm13 | 5/5 | 503 / 547 ms | 0.88× | 603.8 MiB / 647.7 MiB | 0.24× | 570 | n/a |
|  | npm | 5/5 | 17443 / 17588 ms | 0.03× | 1035.5 MiB / 1046.0 MiB | 0.14× | 24314 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 594 / 699 ms | 1.00× | 96.9 MiB / 112.4 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 609 / 626 ms | 0.98× | 116.1 MiB / 127.1 MiB | 0.83× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 443 / 455 ms | 1.34× | 63.8 MiB / 68.8 MiB | 1.52× | 24528 | n/a |
|  | pnpm | 5/5 | 1124 / 1162 ms | 0.53× | 402.6 MiB / 426.4 MiB | 0.24× | 27230 | n/a |
|  | pnpm13 | 5/5 | 1106 / 1130 ms | 0.54× | 700.4 MiB / 731.0 MiB | 0.14× | 570 | n/a |
|  | npm | 5/5 | 10845 / 11107 ms | 0.05× | 604.5 MiB / 606.4 MiB | 0.16× | 24314 | n/a |
|  | nub | 5/5 | 1174 / 1212 ms | 0.51× | 1661.2 MiB / 1663.2 MiB | 0.06× | 26839 | n/a |
|  | deno | 5/5 | 1539 / 1604 ms | 0.39× | 287.5 MiB / 289.4 MiB | 0.34× | 26892 | n/a |
|  | upm | 5/5 | 1870 / 1962 ms | 0.32× | 400.2 MiB / 422.5 MiB | 0.24× | 26986 | n/a |
|  | yarn | 5/5 | 873 / 1098 ms | 0.68× | 315.6 MiB / 340.8 MiB | 0.31× | 25015 | n/a |
|  | aube | 5/5 | 667 / 680 ms | 0.89× | 356.6 MiB / 370.9 MiB | 0.27× | 26762 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 46 / 48 ms | 1.00× | 35.0 MiB / 35.5 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 66 / 69 ms | 0.70× | 35.8 MiB / 36.4 MiB | 0.98× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 80 / 83 ms | 0.57× | 22.2 MiB / 22.3 MiB | 1.58× | 24528 | n/a |
|  | pnpm | 5/5 | 303 / 310 ms | 0.15× | 150.3 MiB / 154.2 MiB | 0.23× | 27230 | n/a |
|  | pnpm13 | 5/5 | 108 / 147 ms | 0.43× | 188.1 MiB / 188.3 MiB | 0.19× | 570 | n/a |
|  | npm | 5/5 | 5834 / 5936 ms | 0.01× | 889.4 MiB / 890.4 MiB | 0.04× | 24314 | n/a |
|  | nub | 5/5 | 265 / 342 ms | 0.17× | 137.3 MiB / 139.4 MiB | 0.26× | 26839 | n/a |
|  | deno | 5/5 | 242 / 256 ms | 0.19× | 35.5 MiB / 35.6 MiB | 0.99× | 26892 | n/a |
|  | upm | 5/5 | 359 / 365 ms | 0.13× | 110.2 MiB / 113.3 MiB | 0.32× | 26986 | n/a |
|  | yarn | 5/5 | 352 / 357 ms | 0.13× | 124.5 MiB / 127.7 MiB | 0.28× | 25015 | n/a |
|  | aube | 5/5 | 213 / 219 ms | 0.22× | 109.8 MiB / 127.9 MiB | 0.32× | 26762 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 8 / 8 ms | 1.00× | 16.2 MiB / 16.2 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 8 ms | 1.14× | 16.4 MiB / 16.4 MiB | 0.99× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 18 / 19 ms | 0.44× | 20.8 MiB / 20.9 MiB | 0.78× | 24528 | n/a |
|  | pnpm | 5/5 | 17 / 20 ms | 0.47× | 36.1 MiB / 38.1 MiB | 0.45× | 27230 | n/a |
|  | pnpm13 | 5/5 | 1504 / 1538 ms | 0.01× | 409.8 MiB / 427.0 MiB | 0.04× | 570 | n/a |
|  | npm | 5/5 | 4901 / 5153 ms | 0.00× | 437.1 MiB / 437.9 MiB | 0.04× | 24314 | n/a |
|  | nub | 5/5 | 24 / 29 ms | 0.33× | 39.5 MiB / 39.5 MiB | 0.41× | 26839 | n/a |
|  | deno | 5/5 | 127 / 173 ms | 0.06× | 37.8 MiB / 37.9 MiB | 0.43× | 26892 | n/a |
|  | upm | 5/5 | 42 / 44 ms | 0.19× | 52.2 MiB / 52.3 MiB | 0.31× | 26986 | n/a |
|  | yarn | 5/5 | 699 / 879 ms | 0.01× | 322.0 MiB / 370.1 MiB | 0.05× | 25015 | n/a |
|  | aube | 5/5 | 10 / 10 ms | 0.80× | 26.3 MiB / 26.4 MiB | 0.62× | 26837 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 8 / 8 ms | 1.00× | 16.2 MiB / 16.2 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 8 ms | 1.14× | 16.4 MiB / 16.4 MiB | 0.99× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 18 / 18 ms | 0.44× | 20.7 MiB / 20.8 MiB | 0.78× | 24528 | n/a |
|  | pnpm | 5/5 | 17 / 17 ms | 0.47× | 36.1 MiB / 38.1 MiB | 0.45× | 27230 | n/a |
|  | pnpm13 | 5/5 | 110 / 111 ms | 0.07× | 205.2 MiB / 215.3 MiB | 0.08× | 570 | n/a |
|  | npm | 5/5 | 1473 / 1507 ms | 0.01× | 480.3 MiB / 507.7 MiB | 0.03× | 24314 | n/a |
|  | nub | 5/5 | 23 / 24 ms | 0.35× | 41.5 MiB / 41.5 MiB | 0.39× | 26839 | n/a |
|  | deno | 5/5 | 33 / 35 ms | 0.24× | 31.9 MiB / 32.2 MiB | 0.51× | 26892 | n/a |
|  | upm | 5/5 | 42 / 44 ms | 0.19× | 52.2 MiB / 52.3 MiB | 0.31× | 26986 | n/a |
|  | yarn | 5/5 | 18 / 19 ms | 0.44× | 25.5 MiB / 25.6 MiB | 0.64× | 25015 | n/a |
|  | aube | 5/5 | 10 / 11 ms | 0.80× | 26.1 MiB / 26.2 MiB | 0.62× | 26837 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 83 / 91 ms<br>body 29 / 37 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 8.6 MiB / 8.6 MiB (1.00×) | @esbuild/linux-arm64@0.21.5 ×1, @esbuild/linux-arm64@0.25.12 ×1, @pkgjs/parseargs@0.11.0 ×1 |
| First install, ever | lpm-stable | pipeline 79 / 83 ms<br>body 29 / 77 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 9.3 MiB / 9.3 MiB (1.00×) | @esbuild/linux-arm64@0.25.12 ×2, @pkgjs/parseargs@0.11.0 ×1 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 0 / 0 ms<br>body 164 / 171 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 27.3 MiB / 27.3 MiB (1.00×) | lucide-react@0.469.0 ×3 |
| CI without a cache | lpm-stable | pipeline 0 / 0 ms<br>body 142 / 147 ms | 1 / 1 | 1.0 ms / 0.0 ms | 0 | 27.3 MiB / 27.3 MiB (1.00×) | lucide-react@0.469.0 ×3 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
