# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Product security and release-age defaults. Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Manager order: random per comparison group and reversed in the next sample, seed `d4ffd6210d82745953540c672bf24035` (shuffle-reverse-pairs-v1)
- Fixture SHA-256: `5e8b03af750f844f72ee443169b7a427e7cb87df15904bfe478ac661877e1fa8` (tree `5a84cd680607aa7608e04144d1fb295f702c96e8e13cdd97d690a6f24decd365`)
- lpm: lpm 0.92.0-nightly.20261230.330.90d1e1a (`4f2b86e140f614030f7e4096f4ad951328e2f951138dd6b38d97e8b3306a45f2`)
- lpm-stable: lpm 0.91.0 (`a42fe02b72dcc0acc702946fdca174a2128c5b2a2c80f2025da0bdf73d800485`)
- bun: 1.5.0 (`7f88e16aa5cf5a683d25b6896d10f1c9bd3d3c060055f668c309904da4d04a29`)
- pnpm: 12.31.0 (`aa00bf6bf915f96dcfa1569cbb91f0e4c36eccc68aa3e53b903bf77d20c992ce`)
- pnpm13: 13.0.0-alpha.1 (`70cc58274ce04eeed9ca7f827fc69cbbeb4c00756a69aeb72d84b80d16e0404d`)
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
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 984 / 1115 ms | 1.00× | 183.5 MiB / 184.6 MiB | 1.00× | 26936 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1098 / 1155 ms | 0.90× | 186.7 MiB / 194.1 MiB | 0.98× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 951 / 1064 ms | 1.03× | 233.2 MiB / 253.2 MiB | 0.79× | 24667 | n/a |
|  | pnpm | 5/5 | 1477 / 1522 ms | 0.67× | 492.5 MiB / 508.6 MiB | 0.37× | 27375 | n/a |
|  | pnpm13 | 5/5 | 1516 / 1564 ms | 0.65× | 460.3 MiB / 477.0 MiB | 0.40× | 571 | n/a |
|  | npm | 5/5 | 26431 / 27259 ms | 0.04× | 571.9 MiB / 608.4 MiB | 0.32× | 24453 | n/a |
|  | nub | 5/5 | 4066 / 4661 ms | 0.24× | 2092.9 MiB / 2315.2 MiB | 0.09× | 26984 | n/a |
|  | deno | 5/5 | 1974 / 2517 ms | 0.50× | 510.4 MiB / 544.2 MiB | 0.36× | 27042 | n/a |
|  | vlt | 5/5 | 7251 / 7481 ms | 0.14× | 988.6 MiB / 1020.8 MiB | 0.19× | 27288 | n/a |
|  | upm | 5/5 | 3197 / 3391 ms | 0.31× | 779.1 MiB / 812.6 MiB | 0.24× | 27131 | n/a |
|  | yarn | 5/5 | 2574 / 2793 ms | 0.38× | 1024.1 MiB / 1070.6 MiB | 0.18× | 25160 | n/a |
|  | aube | 5/5 | 2135 / 12367 ms | 0.46× | 1456.6 MiB / 1469.9 MiB | 0.13× | 26982 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 227 / 250 ms | 1.00× | 45.9 MiB / 47.7 MiB | 1.00× | 26936 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 147 / 256 ms | 1.54× | 64.5 MiB / 70.5 MiB | 0.71× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 130 / 137 ms | 1.75× | 111.5 MiB / 113.6 MiB | 0.41× | 24667 | n/a |
|  | pnpm | 5/5 | 454 / 477 ms | 0.50× | 496.2 MiB / 577.7 MiB | 0.09× | 27375 | n/a |
|  | pnpm13 | 5/5 | 305 / 319 ms | 0.74× | 400.6 MiB / 521.4 MiB | 0.11× | 571 | n/a |
|  | npm | 5/5 | 12659 / 12863 ms | 0.02× | 749.8 MiB / 753.4 MiB | 0.06× | 24453 | n/a |
|  | nub | 5/5 | 1834 / 1923 ms | 0.12× | 1002.0 MiB / 1012.3 MiB | 0.05× | 26984 | n/a |
|  | deno | 5/5 | 444 / 485 ms | 0.51× | 329.7 MiB / 330.5 MiB | 0.14× | 27042 | n/a |
|  | vlt | 5/5 | 1226 / 1319 ms | 0.19× | 210.3 MiB / 214.3 MiB | 0.22× | 27288 | n/a |
|  | upm | 5/5 | 563 / 603 ms | 0.40× | 195.9 MiB / 198.7 MiB | 0.23× | 27131 | n/a |
|  | yarn | 5/5 | 1026 / 1064 ms | 0.22× | 377.3 MiB / 392.3 MiB | 0.12× | 25160 | n/a |
|  | aube | 5/5 | 564 / 673 ms | 0.40× | 898.2 MiB / 914.2 MiB | 0.05× | 26982 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 375 / 397 ms | 1.00× | 71.9 MiB / 80.0 MiB | 1.00× | 26936 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 317 / 346 ms | 1.18× | 104.7 MiB / 106.6 MiB | 0.69× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 427 / 456 ms | 0.88× | 132.7 MiB / 134.1 MiB | 0.54× | 24667 | n/a |
|  | pnpm | 5/5 | 454 / 477 ms | 0.83× | 488.8 MiB / 558.2 MiB | 0.15× | 27375 | n/a |
|  | pnpm13 | 5/5 | 323 / 348 ms | 1.16× | 467.1 MiB / 471.5 MiB | 0.15× | 571 | n/a |
|  | npm | 5/5 | 17645 / 18274 ms | 0.02× | 748.5 MiB / 751.6 MiB | 0.10× | 24453 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 399 / 404 ms | 1.00× | 75.4 MiB / 76.1 MiB | 1.00× | 26936 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 274 / 379 ms | 1.46× | 105.2 MiB / 105.6 MiB | 0.72× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 412 / 559 ms | 0.97× | 132.5 MiB / 134.0 MiB | 0.57× | 24667 | n/a |
|  | pnpm | 5/5 | 643 / 702 ms | 0.62× | 455.1 MiB / 465.4 MiB | 0.17× | 27375 | n/a |
|  | pnpm13 | 5/5 | 492 / 566 ms | 0.81× | 408.2 MiB / 459.7 MiB | 0.18× | 571 | n/a |
|  | npm | 5/5 | 18087 / 19006 ms | 0.02× | 753.9 MiB / 756.0 MiB | 0.10× | 24453 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 577 / 588 ms | 1.00× | 113.8 MiB / 118.5 MiB | 1.00× | 26936 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 608 / 796 ms | 0.95× | 100.2 MiB / 119.8 MiB | 1.14× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 459 / 505 ms | 1.26× | 58.5 MiB / 67.0 MiB | 1.95× | 24667 | n/a |
|  | pnpm | 5/5 | 1094 / 1183 ms | 0.53× | 378.1 MiB / 400.8 MiB | 0.30× | 27375 | n/a |
|  | pnpm13 | 5/5 | 1074 / 1093 ms | 0.54× | 363.8 MiB / 371.6 MiB | 0.31× | 571 | n/a |
|  | npm | 5/5 | 10377 / 10477 ms | 0.06× | 457.0 MiB / 461.7 MiB | 0.25× | 24453 | n/a |
|  | nub | 5/5 | 1208 / 1236 ms | 0.48× | 1671.1 MiB / 1703.2 MiB | 0.07× | 26984 | n/a |
|  | deno | 5/5 | 1611 / 2086 ms | 0.36× | 194.3 MiB / 238.5 MiB | 0.59× | 27042 | n/a |
|  | vlt | 5/5 | 2015 / 2062 ms | 0.29× | 440.8 MiB / 445.9 MiB | 0.26× | 27288 | n/a |
|  | upm | 5/5 | 2068 / 2105 ms | 0.28× | 406.9 MiB / 423.5 MiB | 0.28× | 27131 | n/a |
|  | yarn | 5/5 | 920 / 1019 ms | 0.63× | 326.0 MiB / 361.4 MiB | 0.35× | 25160 | n/a |
|  | aube | 5/5 | 691 / 714 ms | 0.84× | 355.3 MiB / 365.2 MiB | 0.32× | 26907 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 169 / 174 ms | 1.00× | 35.3 MiB / 35.5 MiB | 1.00× | 26936 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 68 / 68 ms | 2.49× | 35.1 MiB / 35.3 MiB | 1.01× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 83 / 89 ms | 2.04× | 22.1 MiB / 22.2 MiB | 1.60× | 24667 | n/a |
|  | pnpm | 5/5 | 303 / 304 ms | 0.56× | 146.1 MiB / 154.1 MiB | 0.24× | 27375 | n/a |
|  | pnpm13 | 5/5 | 101 / 108 ms | 1.67× | 127.7 MiB / 132.5 MiB | 0.28× | 571 | n/a |
|  | npm | 5/5 | 5648 / 5723 ms | 0.03× | 613.9 MiB / 620.1 MiB | 0.06× | 24453 | n/a |
|  | nub | 5/5 | 262 / 277 ms | 0.65× | 131.3 MiB / 131.4 MiB | 0.27× | 26984 | n/a |
|  | deno | 5/5 | 220 / 230 ms | 0.77× | 35.4 MiB / 35.5 MiB | 1.00× | 27042 | n/a |
|  | vlt | 5/5 | 888 / 905 ms | 0.19× | 152.4 MiB / 152.8 MiB | 0.23× | 27288 | n/a |
|  | upm | 5/5 | 353 / 371 ms | 0.48× | 110.3 MiB / 112.7 MiB | 0.32× | 27131 | n/a |
|  | yarn | 5/5 | 359 / 366 ms | 0.47× | 128.4 MiB / 129.3 MiB | 0.27× | 25160 | n/a |
|  | aube | 5/5 | 208 / 217 ms | 0.81× | 105.7 MiB / 111.8 MiB | 0.33× | 26907 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 8 / 8 ms | 1.00× | 15.7 MiB / 15.7 MiB | 1.00× | 26936 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 8 ms | 1.14× | 15.6 MiB / 15.8 MiB | 1.01× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 20 / 21 ms | 0.40× | 20.6 MiB / 20.7 MiB | 0.76× | 24667 | n/a |
|  | pnpm | 5/5 | 16 / 17 ms | 0.50× | 35.9 MiB / 36.0 MiB | 0.44× | 27375 | n/a |
|  | pnpm13 | 5/5 | 1444 / 1458 ms | 0.01× | 221.8 MiB / 246.5 MiB | 0.07× | 571 | n/a |
|  | npm | 5/5 | 3902 / 4018 ms | 0.00× | 252.4 MiB / 253.0 MiB | 0.06× | 24453 | n/a |
|  | nub | 5/5 | 24 / 24 ms | 0.33× | 39.5 MiB / 39.6 MiB | 0.40× | 26984 | n/a |
|  | deno | 5/5 | 127 / 139 ms | 0.06× | 37.6 MiB / 37.8 MiB | 0.42× | 27042 | n/a |
|  | vlt | 5/5 | 263 / 271 ms | 0.03× | 97.2 MiB / 98.4 MiB | 0.16× | 27288 | n/a |
|  | upm | 5/5 | 42 / 42 ms | 0.19× | 52.2 MiB / 52.4 MiB | 0.30× | 27131 | n/a |
|  | yarn | 5/5 | 852 / 871 ms | 0.01× | 324.9 MiB / 350.1 MiB | 0.05× | 25160 | n/a |
|  | aube | 5/5 | 11 / 11 ms | 0.73× | 26.1 MiB / 26.3 MiB | 0.60× | 26982 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 8 / 9 ms | 1.00× | 15.7 MiB / 15.7 MiB | 1.00× | 26936 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 8 ms | 1.14× | 15.6 MiB / 15.8 MiB | 1.01× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 18 / 22 ms | 0.44× | 20.7 MiB / 20.7 MiB | 0.76× | 24667 | n/a |
|  | pnpm | 5/5 | 16 / 19 ms | 0.50× | 36.0 MiB / 38.0 MiB | 0.44× | 27375 | n/a |
|  | pnpm13 | 5/5 | 106 / 111 ms | 0.08× | 141.6 MiB / 151.6 MiB | 0.11× | 571 | n/a |
|  | npm | 5/5 | 1116 / 1137 ms | 0.01× | 209.4 MiB / 211.8 MiB | 0.08× | 24453 | n/a |
|  | nub | 5/5 | 23 / 25 ms | 0.35× | 41.3 MiB / 41.5 MiB | 0.38× | 26984 | n/a |
|  | deno | 5/5 | 32 / 36 ms | 0.25× | 31.8 MiB / 31.9 MiB | 0.49× | 27042 | n/a |
|  | vlt | 5/5 | 259 / 266 ms | 0.03× | 97.3 MiB / 97.9 MiB | 0.16× | 27288 | n/a |
|  | upm | 5/5 | 42 / 43 ms | 0.19× | 52.2 MiB / 52.3 MiB | 0.30× | 27131 | n/a |
|  | yarn | 5/5 | 18 / 19 ms | 0.44× | 25.6 MiB / 25.6 MiB | 0.61× | 25160 | n/a |
|  | aube | 5/5 | 10 / 12 ms | 0.80× | 26.1 MiB / 26.1 MiB | 0.60× | 26982 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 62 / 76 ms<br>body 45 / 52 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 8.6 MiB / 8.6 MiB (1.00×) | @esbuild/linux-arm64@0.21.5 ×2, @esbuild/linux-arm64@0.25.12 ×1 |
| First install, ever | lpm-stable | pipeline 58 / 102 ms<br>body 76.5 / 100 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 9.3 MiB / 9.3 MiB (1.00×) | @esbuild/linux-arm64@0.25.12 ×2, none ×1 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 84 / 85 ms<br>body 134 / 137 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 27.3 MiB / 27.3 MiB (1.00×) | lucide-react@0.469.0 ×3 |
| CI without a cache | lpm-stable | pipeline 0 / 0 ms<br>body 161 / 166 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 27.3 MiB / 27.3 MiB (1.00×) | lucide-react@0.469.0 ×3 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
