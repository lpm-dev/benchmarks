# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Explicit min-release-age override: 7d (604800s; LPM policy: strict). Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Min release age: 7d (604800s; LPM policy: strict)
- Manager order: random per comparison group and reversed in the next sample, seed `105d8c19109dd68ebca279ed48604290` (shuffle-reverse-pairs-v1)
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
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 1473 / 1694 ms | 1.00× | 197.6 MiB / 221.0 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1329 / 1652 ms | 1.11× | 183.5 MiB / 201.9 MiB | 1.08× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 1498 / 2157 ms | 0.98× | 358.8 MiB / 442.0 MiB | 0.55× | 24469 | n/a |
|  | pnpm | 5/5 | 1971 / 2296 ms | 0.75× | 576.4 MiB / 600.2 MiB | 0.34× | 27160 | n/a |
|  | pnpm13 | 5/5 | 2102 / 2483 ms | 0.70× | 1042.3 MiB / 1079.9 MiB | 0.19× | 570 | n/a |
|  | npm | 5/5 | 24740 / 25564 ms | 0.06× | 640.5 MiB / 641.6 MiB | 0.31× | 24255 | n/a |
|  | nub | 5/5 | 2828 / 2976 ms | 0.52× | 1603.4 MiB / 1784.9 MiB | 0.12× | 26769 | n/a |
|  | deno | 5/5 | 3288 / 3605 ms | 0.45× | 631.2 MiB / 651.6 MiB | 0.31× | 26822 | n/a |
|  | upm | 5/5 | 4440 / 4456 ms | 0.33× | 977.2 MiB / 1021.0 MiB | 0.20× | 26916 | n/a |
|  | yarn | 5/5 | 2552 / 2600 ms | 0.58× | 1029.3 MiB / 1053.9 MiB | 0.19× | 24524 | n/a |
|  | aube | 5/5 | 1813 / 1877 ms | 0.81× | 1459.3 MiB / 1522.7 MiB | 0.14× | 26767 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 149 / 154 ms | 1.00× | 93.8 MiB / 94.0 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 166 / 168 ms | 0.90× | 94.0 MiB / 94.7 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 125 / 133 ms | 1.19× | 111.3 MiB / 111.6 MiB | 0.84× | 24469 | n/a |
|  | pnpm | 5/5 | 490 / 507 ms | 0.30× | 522.5 MiB / 599.3 MiB | 0.18× | 27160 | n/a |
|  | pnpm13 | 5/5 | 391 / 396 ms | 0.38× | 784.0 MiB / 871.7 MiB | 0.12× | 570 | n/a |
|  | npm | 5/5 | 12466 / 12916 ms | 0.01× | 1033.9 MiB / 1042.9 MiB | 0.09× | 24255 | n/a |
|  | nub | 5/5 | 2325 / 2490 ms | 0.06× | 1228.6 MiB / 1274.5 MiB | 0.08× | 26769 | n/a |
|  | deno | 5/5 | 434 / 454 ms | 0.34× | 354.4 MiB / 354.8 MiB | 0.26× | 26822 | n/a |
|  | upm | 5/5 | 601 / 611 ms | 0.25× | 214.9 MiB / 217.6 MiB | 0.44× | 26916 | n/a |
|  | yarn | 5/5 | 988 / 1020 ms | 0.15× | 385.8 MiB / 392.3 MiB | 0.24× | 24524 | n/a |
|  | aube | 5/5 | 568 / 582 ms | 0.26× | 902.9 MiB / 919.0 MiB | 0.10× | 26767 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 372 / 382 ms | 1.00× | 152.5 MiB / 154.9 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 386 / 416 ms | 0.96× | 153.0 MiB / 153.1 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 398 / 459 ms | 0.93× | 132.4 MiB / 134.0 MiB | 1.15× | 24469 | n/a |
|  | pnpm | 5/5 | 482 / 498 ms | 0.77× | 487.6 MiB / 533.5 MiB | 0.31× | 27160 | n/a |
|  | pnpm13 | 5/5 | 391 / 410 ms | 0.95× | 773.3 MiB / 794.3 MiB | 0.20× | 570 | n/a |
|  | npm | 5/5 | 16950 / 17087 ms | 0.02× | 1034.8 MiB / 1044.0 MiB | 0.15× | 24255 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 431 / 498 ms | 1.00× | 154.3 MiB / 155.7 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 452 / 516 ms | 0.95× | 154.4 MiB / 155.1 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 407 / 474 ms | 1.06× | 131.1 MiB / 132.2 MiB | 1.18× | 24469 | n/a |
|  | pnpm | 5/5 | 601 / 627 ms | 0.72× | 442.2 MiB / 469.8 MiB | 0.35× | 27160 | n/a |
|  | pnpm13 | 5/5 | 531 / 570 ms | 0.81× | 692.6 MiB / 730.3 MiB | 0.22× | 570 | n/a |
|  | npm | 5/5 | 16961 / 17310 ms | 0.03× | 1031.7 MiB / 1033.8 MiB | 0.15× | 24255 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 567 / 591 ms | 1.00× | 92.0 MiB / 108.1 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 592 / 602 ms | 0.96× | 110.6 MiB / 125.4 MiB | 0.83× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 435 / 450 ms | 1.30× | 65.1 MiB / 76.8 MiB | 1.41× | 24469 | n/a |
|  | pnpm | 5/5 | 1831 / 1874 ms | 0.31× | 460.1 MiB / 487.5 MiB | 0.20× | 27160 | n/a |
|  | pnpm13 | 5/5 | 2022 / 2101 ms | 0.28× | 768.8 MiB / 819.9 MiB | 0.12× | 570 | n/a |
|  | npm | 5/5 | 10495 / 10794 ms | 0.05× | 604.5 MiB / 606.6 MiB | 0.15× | 24255 | n/a |
|  | nub | 5/5 | 1202 / 1248 ms | 0.47× | 1653.0 MiB / 1709.1 MiB | 0.06× | 26769 | n/a |
|  | deno | 5/5 | 1470 / 1510 ms | 0.39× | 283.9 MiB / 286.9 MiB | 0.32× | 26822 | n/a |
|  | upm | 5/5 | 1779 / 1820 ms | 0.32× | 404.3 MiB / 433.7 MiB | 0.23× | 26916 | n/a |
|  | yarn | 5/5 | 985 / 995 ms | 0.58× | 318.9 MiB / 323.0 MiB | 0.29× | 24524 | n/a |
|  | aube | 5/5 | 647 / 653 ms | 0.88× | 358.7 MiB / 378.8 MiB | 0.26× | 26692 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 46 / 47 ms | 1.00× | 35.0 MiB / 35.5 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 65 / 69 ms | 0.71× | 35.9 MiB / 36.0 MiB | 0.98× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 81 / 85 ms | 0.57× | 22.2 MiB / 22.3 MiB | 1.58× | 24469 | n/a |
|  | pnpm | 5/5 | 292 / 380 ms | 0.16× | 148.3 MiB / 152.4 MiB | 0.24× | 27160 | n/a |
|  | pnpm13 | 5/5 | 100 / 104 ms | 0.46× | 182.0 MiB / 196.1 MiB | 0.19× | 570 | n/a |
|  | npm | 5/5 | 5793 / 5849 ms | 0.01× | 887.7 MiB / 889.6 MiB | 0.04× | 24255 | n/a |
|  | nub | 5/5 | 249 / 257 ms | 0.18× | 127.3 MiB / 135.2 MiB | 0.28× | 26769 | n/a |
|  | deno | 5/5 | 217 / 246 ms | 0.21× | 35.4 MiB / 35.5 MiB | 0.99× | 26822 | n/a |
|  | upm | 5/5 | 349 / 360 ms | 0.13× | 111.2 MiB / 111.5 MiB | 0.31× | 26916 | n/a |
|  | yarn | 5/5 | 346 / 359 ms | 0.13× | 129.3 MiB / 137.6 MiB | 0.27× | 24524 | n/a |
|  | aube | 5/5 | 202 / 220 ms | 0.23× | 104.0 MiB / 109.9 MiB | 0.34× | 26692 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 7 / 8 ms | 1.00× | 16.2 MiB / 16.2 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 7 ms | 1.00× | 16.4 MiB / 16.4 MiB | 0.99× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 17 / 20 ms | 0.41× | 20.7 MiB / 20.8 MiB | 0.78× | 24469 | n/a |
|  | pnpm | 5/5 | 16 / 17 ms | 0.44× | 36.1 MiB / 36.1 MiB | 0.45× | 27160 | n/a |
|  | pnpm13 | 5/5 | 1905 / 1945 ms | 0.00× | 476.5 MiB / 494.7 MiB | 0.03× | 570 | n/a |
|  | npm | 5/5 | 4904 / 4982 ms | 0.00× | 437.4 MiB / 438.0 MiB | 0.04× | 24255 | n/a |
|  | nub | 5/5 | 23 / 24 ms | 0.30× | 39.5 MiB / 39.5 MiB | 0.41× | 26769 | n/a |
|  | deno | 5/5 | 152 / 164 ms | 0.05× | 37.9 MiB / 39.1 MiB | 0.43× | 26822 | n/a |
|  | upm | 5/5 | 41 / 43 ms | 0.17× | 52.2 MiB / 52.3 MiB | 0.31× | 26916 | n/a |
|  | yarn | 5/5 | 703 / 712 ms | 0.01× | 326.3 MiB / 353.2 MiB | 0.05× | 24524 | n/a |
|  | aube | 5/5 | 10 / 11 ms | 0.70× | 26.1 MiB / 26.3 MiB | 0.62× | 26767 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 7 / 8 ms | 1.00× | 16.2 MiB / 16.3 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 7 ms | 1.00× | 16.3 MiB / 16.4 MiB | 0.99× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 18 / 21 ms | 0.39× | 20.7 MiB / 20.8 MiB | 0.78× | 24469 | n/a |
|  | pnpm | 5/5 | 16 / 17 ms | 0.44× | 36.1 MiB / 38.1 MiB | 0.45× | 27160 | n/a |
|  | pnpm13 | 5/5 | 104 / 106 ms | 0.07× | 203.2 MiB / 209.3 MiB | 0.08× | 570 | n/a |
|  | npm | 5/5 | 1470 / 1497 ms | 0.00× | 483.6 MiB / 507.2 MiB | 0.03× | 24255 | n/a |
|  | nub | 5/5 | 23 / 24 ms | 0.30× | 41.4 MiB / 41.5 MiB | 0.39× | 26769 | n/a |
|  | deno | 5/5 | 32 / 34 ms | 0.22× | 31.8 MiB / 31.9 MiB | 0.51× | 26822 | n/a |
|  | upm | 5/5 | 42 / 42 ms | 0.17× | 52.1 MiB / 52.2 MiB | 0.31× | 26916 | n/a |
|  | yarn | 5/5 | 17 / 18 ms | 0.41× | 25.4 MiB / 25.5 MiB | 0.64× | 24524 | n/a |
|  | aube | 5/5 | 10 / 10 ms | 0.70× | 24.3 MiB / 26.3 MiB | 0.67× | 26767 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 0 / 8 ms<br>body 6 / 6 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 2.0 MiB / 2.0 MiB (1.00×) | @rollup/rollup-linux-arm64-gnu@4.71.1 ×1, none ×2 |
| First install, ever | lpm-stable | pipeline 54 / 82 ms<br>body 52 / 80 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 9.3 MiB / 9.3 MiB (1.00×) | @esbuild/linux-arm64@0.25.12 ×2, @esbuild/linux-arm64@0.21.5 ×1 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 0 / 0 ms<br>body 136 / 137 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 27.3 MiB / 27.3 MiB (1.00×) | lucide-react@0.469.0 ×3 |
| CI without a cache | lpm-stable | pipeline 0 / 0 ms<br>body 145 / 146 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 27.3 MiB / 27.3 MiB (1.00×) | lucide-react@0.469.0 ×3 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
