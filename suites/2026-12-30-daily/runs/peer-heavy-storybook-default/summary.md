# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Product security and release-age defaults. Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Manager order: random per comparison group and reversed in the next sample, seed `4c51c6894fc3625af937d0a509ab6574` (shuffle-reverse-pairs-v1)
- Fixture SHA-256: `5e8b03af750f844f72ee443169b7a427e7cb87df15904bfe478ac661877e1fa8` (tree `5a84cd680607aa7608e04144d1fb295f702c96e8e13cdd97d690a6f24decd365`)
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
- Host: unknown, 15941.4 MiB RAM, linux-arm64, filesystem ext4
- Timing: scored wall/RSS samples omit timing instrumentation; separate LPM-only diagnostics use --timing with trace detail
- Scripts: install scripts disabled for every manager (LPM --policy=deny + staged project install lifecycle scripts stripped)

| Scenario | Manager | Successes / attempts | Wall median / p95 | LPM/manager wall | RSS median / p95 | LPM/manager RSS | node_modules entries (median) | LPM resolve / fetch / link median |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 946 / 1039 ms | 1.00× | 164.9 MiB / 182.2 MiB | 1.00× | 26936 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1124 / 1275 ms | 0.84× | 187.1 MiB / 198.6 MiB | 0.88× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 1012 / 1045 ms | 0.93× | 245.5 MiB / 262.6 MiB | 0.67× | 24667 | n/a |
|  | pnpm | 5/5 | 2010 / 2066 ms | 0.47× | 562.1 MiB / 623.5 MiB | 0.29× | 27375 | n/a |
|  | pnpm13 | 5/5 | 2191 / 2300 ms | 0.43× | 971.1 MiB / 1054.0 MiB | 0.17× | 571 | n/a |
|  | npm | 5/5 | 26737 / 27642 ms | 0.04× | 558.5 MiB / 592.2 MiB | 0.30× | 24453 | n/a |
|  | nub | 5/5 | 3733 / 4624 ms | 0.25× | 2119.2 MiB / 2230.5 MiB | 0.08× | 26984 | n/a |
|  | deno | 5/5 | 2684 / 2867 ms | 0.35× | 584.2 MiB / 604.5 MiB | 0.28× | 27042 | n/a |
|  | vlt | 5/5 | 7102 / 7171 ms | 0.13× | 1012.8 MiB / 1069.1 MiB | 0.16× | 27288 | n/a |
|  | upm | 5/5 | 3581 / 3612 ms | 0.26× | 856.8 MiB / 870.8 MiB | 0.19× | 27131 | n/a |
|  | yarn | 5/5 | 2647 / 3164 ms | 0.36× | 1025.3 MiB / 1060.0 MiB | 0.16× | 25160 | n/a |
|  | aube | 5/5 | 1918 / 1995 ms | 0.49× | 1464.0 MiB / 1496.3 MiB | 0.11× | 26982 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 255 / 278 ms | 1.00× | 46.1 MiB / 50.4 MiB | 1.00× | 26936 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 146 / 150 ms | 1.75× | 64.3 MiB / 65.9 MiB | 0.72× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 128 / 132 ms | 1.99× | 111.5 MiB / 112.5 MiB | 0.41× | 24667 | n/a |
|  | pnpm | 5/5 | 498 / 515 ms | 0.51× | 478.8 MiB / 611.1 MiB | 0.10× | 27375 | n/a |
|  | pnpm13 | 5/5 | 384 / 390 ms | 0.66× | 722.4 MiB / 781.8 MiB | 0.06× | 571 | n/a |
|  | npm | 5/5 | 13060 / 13317 ms | 0.02× | 757.3 MiB / 762.2 MiB | 0.06× | 24453 | n/a |
|  | nub | 5/5 | 1626 / 2033 ms | 0.16× | 1004.1 MiB / 1020.1 MiB | 0.05× | 26984 | n/a |
|  | deno | 5/5 | 446 / 472 ms | 0.57× | 339.8 MiB / 342.3 MiB | 0.14× | 27042 | n/a |
|  | vlt | 5/5 | 1180 / 1200 ms | 0.22× | 210.3 MiB / 211.0 MiB | 0.22× | 27288 | n/a |
|  | upm | 5/5 | 579 / 610 ms | 0.44× | 205.1 MiB / 206.9 MiB | 0.23× | 27131 | n/a |
|  | yarn | 5/5 | 999 / 1020 ms | 0.26× | 378.2 MiB / 380.5 MiB | 0.12× | 25160 | n/a |
|  | aube | 5/5 | 630 / 677 ms | 0.40× | 896.3 MiB / 904.3 MiB | 0.05× | 26982 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 406 / 561 ms | 1.00× | 74.0 MiB / 75.2 MiB | 1.00× | 26936 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 366 / 834 ms | 1.11× | 105.6 MiB / 113.8 MiB | 0.70× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 436 / 538 ms | 0.93× | 133.1 MiB / 134.6 MiB | 0.56× | 24667 | n/a |
|  | pnpm | 5/5 | 483 / 521 ms | 0.84× | 507.1 MiB / 533.3 MiB | 0.15× | 27375 | n/a |
|  | pnpm13 | 5/5 | 371 / 398 ms | 1.09× | 721.4 MiB / 878.0 MiB | 0.10× | 571 | n/a |
|  | npm | 5/5 | 18388 / 18945 ms | 0.02× | 731.6 MiB / 765.1 MiB | 0.10× | 24453 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 385 / 467 ms | 1.00× | 77.1 MiB / 79.5 MiB | 1.00× | 26936 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 291 / 298 ms | 1.32× | 104.8 MiB / 106.3 MiB | 0.74× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 406 / 484 ms | 0.95× | 136.2 MiB / 138.7 MiB | 0.57× | 24667 | n/a |
|  | pnpm | 5/5 | 662 / 736 ms | 0.58× | 422.0 MiB / 458.7 MiB | 0.18× | 27375 | n/a |
|  | pnpm13 | 5/5 | 552 / 586 ms | 0.70× | 603.8 MiB / 667.3 MiB | 0.13× | 571 | n/a |
|  | npm | 5/5 | 18243 / 18798 ms | 0.02× | 763.8 MiB / 765.7 MiB | 0.10× | 24453 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 593 / 607 ms | 1.00× | 113.1 MiB / 121.5 MiB | 1.00× | 26936 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 643 / 734 ms | 0.92× | 102.2 MiB / 108.0 MiB | 1.11× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 470 / 492 ms | 1.26× | 61.1 MiB / 66.8 MiB | 1.85× | 24667 | n/a |
|  | pnpm | 5/5 | 1256 / 1366 ms | 0.47× | 393.6 MiB / 399.7 MiB | 0.29× | 27375 | n/a |
|  | pnpm13 | 5/5 | 1290 / 1318 ms | 0.46× | 737.3 MiB / 768.7 MiB | 0.15× | 571 | n/a |
|  | npm | 5/5 | 10731 / 10868 ms | 0.06× | 451.0 MiB / 466.4 MiB | 0.25× | 24453 | n/a |
|  | nub | 5/5 | 1229 / 1406 ms | 0.48× | 1656.4 MiB / 1673.2 MiB | 0.07× | 26984 | n/a |
|  | deno | 5/5 | 1596 / 1715 ms | 0.37× | 198.2 MiB / 231.3 MiB | 0.57× | 27042 | n/a |
|  | vlt | 5/5 | 1924 / 2027 ms | 0.31× | 433.5 MiB / 467.0 MiB | 0.26× | 27288 | n/a |
|  | upm | 5/5 | 2036 / 2171 ms | 0.29× | 409.6 MiB / 438.3 MiB | 0.28× | 27131 | n/a |
|  | yarn | 5/5 | 964 / 1144 ms | 0.62× | 325.0 MiB / 341.4 MiB | 0.35× | 25160 | n/a |
|  | aube | 5/5 | 701 / 736 ms | 0.85× | 359.4 MiB / 373.3 MiB | 0.31× | 26907 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 187 / 205 ms | 1.00× | 35.4 MiB / 35.4 MiB | 1.00× | 26936 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 69 / 70 ms | 2.71× | 35.2 MiB / 35.3 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 89 / 94 ms | 2.10× | 22.1 MiB / 22.2 MiB | 1.60× | 24667 | n/a |
|  | pnpm | 5/5 | 307 / 322 ms | 0.61× | 152.1 MiB / 152.3 MiB | 0.23× | 27375 | n/a |
|  | pnpm13 | 5/5 | 112 / 120 ms | 1.67× | 182.0 MiB / 188.2 MiB | 0.19× | 571 | n/a |
|  | npm | 5/5 | 5877 / 6163 ms | 0.03× | 613.9 MiB / 626.7 MiB | 0.06× | 24453 | n/a |
|  | nub | 5/5 | 268 / 292 ms | 0.70× | 129.4 MiB / 145.3 MiB | 0.27× | 26984 | n/a |
|  | deno | 5/5 | 229 / 250 ms | 0.82× | 35.5 MiB / 35.6 MiB | 1.00× | 27042 | n/a |
|  | vlt | 5/5 | 825 / 852 ms | 0.23× | 149.8 MiB / 153.1 MiB | 0.24× | 27288 | n/a |
|  | upm | 5/5 | 367 / 388 ms | 0.51× | 112.4 MiB / 113.4 MiB | 0.31× | 27131 | n/a |
|  | yarn | 5/5 | 358 / 374 ms | 0.52× | 123.4 MiB / 128.7 MiB | 0.29× | 25160 | n/a |
|  | aube | 5/5 | 226 / 233 ms | 0.83× | 119.7 MiB / 131.7 MiB | 0.30× | 26907 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 9 / 9 ms | 1.00× | 15.7 MiB / 15.7 MiB | 1.00× | 26936 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 8 ms | 1.29× | 15.6 MiB / 15.8 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 20 / 25 ms | 0.45× | 20.6 MiB / 20.7 MiB | 0.76× | 24667 | n/a |
|  | pnpm | 5/5 | 17 / 19 ms | 0.53× | 35.9 MiB / 37.9 MiB | 0.44× | 27375 | n/a |
|  | pnpm13 | 5/5 | 1581 / 1651 ms | 0.01× | 405.2 MiB / 417.4 MiB | 0.04× | 571 | n/a |
|  | npm | 5/5 | 4214 / 4257 ms | 0.00× | 265.2 MiB / 265.4 MiB | 0.06× | 24453 | n/a |
|  | nub | 5/5 | 26 / 33 ms | 0.35× | 39.5 MiB / 39.6 MiB | 0.40× | 26984 | n/a |
|  | deno | 5/5 | 140 / 149 ms | 0.06× | 37.9 MiB / 38.0 MiB | 0.41× | 27042 | n/a |
|  | vlt | 5/5 | 272 / 276 ms | 0.03× | 97.1 MiB / 98.2 MiB | 0.16× | 27288 | n/a |
|  | upm | 5/5 | 41 / 55 ms | 0.22× | 51.9 MiB / 52.2 MiB | 0.30× | 27131 | n/a |
|  | yarn | 5/5 | 749 / 853 ms | 0.01× | 323.5 MiB / 359.7 MiB | 0.05× | 25160 | n/a |
|  | aube | 5/5 | 10 / 12 ms | 0.90× | 26.1 MiB / 26.2 MiB | 0.60× | 26982 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 9 / 13 ms | 1.00× | 15.7 MiB / 15.7 MiB | 1.00× | 26936 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 8 ms | 1.29× | 15.8 MiB / 15.8 MiB | 1.00× | 80 | n/a / n/a / n/a |
|  | bun | 5/5 | 19 / 20 ms | 0.47× | 20.6 MiB / 20.7 MiB | 0.76× | 24667 | n/a |
|  | pnpm | 5/5 | 17 / 20 ms | 0.53× | 35.9 MiB / 37.1 MiB | 0.44× | 27375 | n/a |
|  | pnpm13 | 5/5 | 119 / 121 ms | 0.08× | 199.2 MiB / 205.2 MiB | 0.08× | 571 | n/a |
|  | npm | 5/5 | 1213 / 1280 ms | 0.01× | 220.9 MiB / 223.7 MiB | 0.07× | 24453 | n/a |
|  | nub | 5/5 | 24 / 28 ms | 0.38× | 41.5 MiB / 41.5 MiB | 0.38× | 26984 | n/a |
|  | deno | 5/5 | 34 / 36 ms | 0.26× | 31.8 MiB / 31.9 MiB | 0.49× | 27042 | n/a |
|  | vlt | 5/5 | 262 / 274 ms | 0.03× | 97.1 MiB / 97.6 MiB | 0.16× | 27288 | n/a |
|  | upm | 5/5 | 43 / 49 ms | 0.21× | 52.2 MiB / 52.4 MiB | 0.30× | 27131 | n/a |
|  | yarn | 5/5 | 18 / 20 ms | 0.50× | 25.6 MiB / 25.6 MiB | 0.61× | 25160 | n/a |
|  | aube | 5/5 | 11 / 14 ms | 0.82× | 23.5 MiB / 26.2 MiB | 0.67× | 26982 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 75 / 79 ms<br>body 47 / 54 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 9.3 MiB / 9.3 MiB (1.00×) | @esbuild/linux-arm64@0.25.12 ×2, @esbuild/linux-arm64@0.21.5 ×1 |
| First install, ever | lpm-stable | pipeline 52 / 89 ms<br>body 51 / 85 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 9.3 MiB / 9.3 MiB (1.00×) | @esbuild/linux-arm64@0.25.12 ×3 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 91 / 95 ms<br>body 138 / 146 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 27.3 MiB / 27.3 MiB (1.00×) | lucide-react@0.469.0 ×3 |
| CI without a cache | lpm-stable | pipeline 0 / 0 ms<br>body 160 / 162 ms | 1 / 1 | 0.0 ms / 0.0 ms | 0 | 27.3 MiB / 27.3 MiB (1.00×) | lucide-react@0.469.0 ×3 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
