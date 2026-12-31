# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Product security and release-age defaults. Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Manager order: random per comparison group and reversed in the next sample, seed `7f34a927254d796857448f39ddc9c11d` (shuffle-reverse-pairs-v1)
- Fixture SHA-256: `fa994042232e39e73fd1c4436c5e90974b47c4656e9c4a742c3988c6097b9871` (tree `f6b4bd260297c11344d1938eb94dab64d8e00528a509fdb274a3313666943a99`)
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
- Host: unknown, 15941.4 MiB RAM, linux-arm64, filesystem ext4
- Timing: scored wall/RSS samples omit timing instrumentation; separate LPM-only diagnostics use --timing with trace detail
- Scripts: install scripts disabled for every manager (LPM --policy=deny + staged project install lifecycle scripts stripped)

| Scenario | Manager | Successes / attempts | Wall median / p95 | LPM/manager wall | RSS median / p95 | LPM/manager RSS | node_modules entries (median) | LPM resolve / fetch / link median |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 756 / 856 ms | 1.00× | 170.7 MiB / 184.0 MiB | 1.00× | 20640 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 733 / 929 ms | 1.03× | 103.3 MiB / 105.8 MiB | 1.65× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 911 / 1059 ms | 0.83× | 191.9 MiB / 199.9 MiB | 0.89× | 20159 | n/a |
|  | pnpm | 5/5 | 1823 / 1893 ms | 0.41× | 433.4 MiB / 454.6 MiB | 0.39× | 20710 | n/a |
|  | pnpm13 | 5/5 | 1611 / 1691 ms | 0.47× | 395.0 MiB / 407.2 MiB | 0.43× | 132 | n/a |
|  | npm | 5/5 | 17570 / 18502 ms | 0.04× | 498.1 MiB / 523.0 MiB | 0.34× | 20192 | n/a |
|  | nub | 5/5 | 5266 / 5594 ms | 0.14× | 1117.8 MiB / 1153.2 MiB | 0.15× | 20651 | n/a |
|  | deno | 5/5 | 3362 / 3705 ms | 0.22× | 767.5 MiB / 795.7 MiB | 0.22× | 20799 | n/a |
|  | vlt | 5/5 | 6518 / 7638 ms | 0.12× | 988.4 MiB / 1032.2 MiB | 0.17× | 20674 | n/a |
|  | upm | 5/5 | 4549 / 4658 ms | 0.17× | 788.1 MiB / 812.8 MiB | 0.22× | 21875 | n/a |
|  | yarn | 5/5 | 2966 / 3969 ms | 0.25× | 1059.0 MiB / 1112.6 MiB | 0.16× | 20314 | n/a |
|  | aube | 5/5 | 4711 / 4989 ms | 0.16× | 894.4 MiB / 939.3 MiB | 0.19× | 20808 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 90 / 95 ms | 1.00× | 37.3 MiB / 37.6 MiB | 1.00× | 20640 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 48 / 52 ms | 1.88× | 39.2 MiB / 40.2 MiB | 0.95× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 115 / 121 ms | 0.78× | 61.2 MiB / 61.2 MiB | 0.61× | 20159 | n/a |
|  | pnpm | 5/5 | 238 / 251 ms | 0.38× | 304.4 MiB / 312.1 MiB | 0.12× | 20710 | n/a |
|  | pnpm13 | 5/5 | 150 / 152 ms | 0.60× | 291.2 MiB / 330.6 MiB | 0.13× | 132 | n/a |
|  | npm | 5/5 | 9336 / 11840 ms | 0.01× | 844.3 MiB / 847.0 MiB | 0.04× | 20192 | n/a |
|  | nub | 5/5 | 1021 / 1566 ms | 0.09× | 495.7 MiB / 503.8 MiB | 0.08× | 20651 | n/a |
|  | deno | 5/5 | 298 / 316 ms | 0.30× | 223.2 MiB / 224.4 MiB | 0.17× | 20799 | n/a |
|  | vlt | 5/5 | 656 / 695 ms | 0.14× | 146.9 MiB / 147.3 MiB | 0.25× | 20674 | n/a |
|  | upm | 5/5 | 285 / 317 ms | 0.32× | 134.5 MiB / 135.8 MiB | 0.28× | 21875 | n/a |
|  | yarn | 5/5 | 899 / 917 ms | 0.10× | 492.6 MiB / 493.9 MiB | 0.08× | 20314 | n/a |
|  | aube | 5/5 | 387 / 448 ms | 0.23× | 555.4 MiB / 567.4 MiB | 0.07× | 20808 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 205 / 212 ms | 1.00× | 46.3 MiB / 48.5 MiB | 1.00× | 20640 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 197 / 263 ms | 1.04× | 47.7 MiB / 47.9 MiB | 0.97× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 263 / 338 ms | 0.78× | 75.6 MiB / 76.1 MiB | 0.61× | 20159 | n/a |
|  | pnpm | 5/5 | 251 / 276 ms | 0.82× | 318.1 MiB / 351.6 MiB | 0.15× | 20710 | n/a |
|  | pnpm13 | 5/5 | 150 / 156 ms | 1.37× | 286.7 MiB / 303.4 MiB | 0.16× | 132 | n/a |
|  | npm | 5/5 | 11315 / 11835 ms | 0.02× | 843.5 MiB / 844.2 MiB | 0.05× | 20192 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 208 / 251 ms | 1.00× | 46.3 MiB / 47.0 MiB | 1.00× | 20640 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 192 / 223 ms | 1.08× | 47.6 MiB / 48.0 MiB | 0.97× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 278 / 318 ms | 0.75× | 72.3 MiB / 77.3 MiB | 0.64× | 20159 | n/a |
|  | pnpm | 5/5 | 361 / 456 ms | 0.58× | 330.7 MiB / 337.8 MiB | 0.14× | 20710 | n/a |
|  | pnpm13 | 5/5 | 259 / 269 ms | 0.80× | 284.2 MiB / 300.2 MiB | 0.16× | 132 | n/a |
|  | npm | 5/5 | 11471 / 11510 ms | 0.02× | 843.6 MiB / 846.2 MiB | 0.05× | 20192 | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 663 / 684 ms | 1.00× | 149.7 MiB / 227.6 MiB | 1.00× | 20640 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 619 / 655 ms | 1.07× | 100.9 MiB / 103.1 MiB | 1.48× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 760 / 788 ms | 0.87× | 87.4 MiB / 104.5 MiB | 1.71× | 20159 | n/a |
|  | pnpm | 5/5 | 1511 / 1810 ms | 0.44× | 429.0 MiB / 434.8 MiB | 0.35× | 20710 | n/a |
|  | pnpm13 | 5/5 | 1320 / 1335 ms | 0.50× | 401.1 MiB / 414.1 MiB | 0.37× | 132 | n/a |
|  | npm | 5/5 | 8465 / 8600 ms | 0.08× | 440.6 MiB / 466.7 MiB | 0.34× | 20156 | n/a |
|  | nub | 5/5 | 1241 / 1293 ms | 0.53× | 847.3 MiB / 873.3 MiB | 0.18× | 20651 | n/a |
|  | deno | 5/5 | 1880 / 2112 ms | 0.35× | 443.9 MiB / 501.8 MiB | 0.34× | 20799 | n/a |
|  | vlt | 5/5 | 2317 / 2491 ms | 0.29× | 601.4 MiB / 712.8 MiB | 0.25× | 20674 | n/a |
|  | upm | 5/5 | 4035 / 4518 ms | 0.16× | 560.1 MiB / 575.9 MiB | 0.27× | 21875 | n/a |
|  | yarn | 5/5 | 1698 / 1847 ms | 0.39× | 661.9 MiB / 691.1 MiB | 0.23× | 20314 | n/a |
|  | aube | 5/5 | 935 / 943 ms | 0.71× | 359.1 MiB / 367.0 MiB | 0.42× | 20618 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 79 / 121 ms | 1.00× | 29.7 MiB / 29.7 MiB | 1.00× | 20640 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 32 / 33 ms | 2.47× | 30.3 MiB / 30.5 MiB | 0.98× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 94 / 97 ms | 0.84× | 20.7 MiB / 20.8 MiB | 1.43× | 20159 | n/a |
|  | pnpm | 5/5 | 174 / 174 ms | 0.45× | 125.8 MiB / 131.8 MiB | 0.24× | 20710 | n/a |
|  | pnpm13 | 5/5 | 60 / 64 ms | 1.32× | 106.3 MiB / 110.1 MiB | 0.28× | 132 | n/a |
|  | npm | 5/5 | 6710 / 6909 ms | 0.01× | 786.1 MiB / 790.4 MiB | 0.04× | 20156 | n/a |
|  | nub | 5/5 | 176 / 188 ms | 0.45× | 115.2 MiB / 119.2 MiB | 0.26× | 20651 | n/a |
|  | deno | 5/5 | 169 / 177 ms | 0.47× | 31.4 MiB / 31.6 MiB | 0.95× | 20799 | n/a |
|  | vlt | 5/5 | 523 / 533 ms | 0.15× | 118.3 MiB / 118.7 MiB | 0.25× | 20674 | n/a |
|  | upm | 5/5 | 208 / 229 ms | 0.38× | 112.8 MiB / 114.3 MiB | 0.26× | 21875 | n/a |
|  | yarn | 5/5 | 394 / 606 ms | 0.20× | 248.0 MiB / 258.1 MiB | 0.12× | 20314 | n/a |
|  | aube | 5/5 | 119 / 127 ms | 0.66× | 99.7 MiB / 104.0 MiB | 0.30× | 20618 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 7 / 7 ms | 1.00× | 15.8 MiB / 15.8 MiB | 1.00× | 20640 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 6 / 7 ms | 1.17× | 15.9 MiB / 15.9 MiB | 0.99× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 9 / 10 ms | 0.78× | 19.4 MiB / 19.6 MiB | 0.81× | 20159 | n/a |
|  | pnpm | 5/5 | 15 / 17 ms | 0.47× | 36.1 MiB / 36.1 MiB | 0.44× | 20710 | n/a |
|  | pnpm13 | 5/5 | 792 / 913 ms | 0.01× | 211.1 MiB / 227.3 MiB | 0.08× | 132 | n/a |
|  | npm | 5/5 | 1024 / 1068 ms | 0.01× | 180.9 MiB / 187.0 MiB | 0.09× | 20157 | n/a |
|  | nub | 5/5 | 18 / 18 ms | 0.39× | 33.0 MiB / 35.4 MiB | 0.48× | 20651 | n/a |
|  | deno | 5/5 | 16 / 16 ms | 0.44× | 26.4 MiB / 26.4 MiB | 0.60× | 20799 | n/a |
|  | vlt | 5/5 | 259 / 262 ms | 0.03× | 96.7 MiB / 97.7 MiB | 0.16× | 20674 | n/a |
|  | upm | 5/5 | 38 / 39 ms | 0.18× | 51.5 MiB / 51.6 MiB | 0.31× | 21875 | n/a |
|  | yarn | 5/5 | 1604 / 1747 ms | 0.00× | 672.2 MiB / 706.3 MiB | 0.02× | 20314 | n/a |
|  | aube | 5/5 | 8 / 8 ms | 0.88× | 24.0 MiB / 26.4 MiB | 0.66× | 20808 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 7 / 8 ms | 1.00× | 15.7 MiB / 15.8 MiB | 1.00× | 20640 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 6 / 7 ms | 1.17× | 15.9 MiB / 15.9 MiB | 0.99× | 40 | n/a / n/a / n/a |
|  | bun | 5/5 | 9 / 9 ms | 0.78× | 19.4 MiB / 19.6 MiB | 0.81× | 20159 | n/a |
|  | pnpm | 5/5 | 15 / 18 ms | 0.47× | 36.1 MiB / 38.0 MiB | 0.44× | 20710 | n/a |
|  | pnpm13 | 5/5 | 67 / 69 ms | 0.10× | 114.0 MiB / 121.9 MiB | 0.14× | 132 | n/a |
|  | npm | 5/5 | 689 / 716 ms | 0.01× | 156.3 MiB / 157.1 MiB | 0.10× | 20157 | n/a |
|  | nub | 5/5 | 18 / 20 ms | 0.39× | 35.0 MiB / 35.4 MiB | 0.45× | 20651 | n/a |
|  | deno | 5/5 | 15 / 17 ms | 0.47× | 26.3 MiB / 26.5 MiB | 0.60× | 20799 | n/a |
|  | vlt | 5/5 | 259 / 261 ms | 0.03× | 96.6 MiB / 96.7 MiB | 0.16× | 20674 | n/a |
|  | upm | 5/5 | 38 / 40 ms | 0.18× | 51.3 MiB / 51.4 MiB | 0.31× | 21875 | n/a |
|  | yarn | 5/5 | 9 / 10 ms | 0.78× | 15.7 MiB / 15.9 MiB | 1.00× | 20314 | n/a |
|  | aube | 5/5 | 7 / 9 ms | 1.00× | 24.3 MiB / 26.2 MiB | 0.65× | 20808 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline 604 / 660 ms<br>body 593 / 647 ms | 2 / 2 | 0.0 ms / 604.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| First install, ever | lpm-stable | pipeline 649 / 649 ms<br>body 637 / 638 ms | 2 / 2 | 0.0 ms / 649.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| Fresh checkout, warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline 351 / 352 ms<br>body 546 / 554 ms | 2 / 2 | 0.0 ms / 556.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| CI without a cache | lpm-stable | pipeline 0 / 0 ms<br>body 552 / 554 ms | 2 / 2 | 0.0 ms / 564.0 ms | 0 | 189.6 MiB / 189.6 MiB (1.00×) | next@16.5.3 ×3 |
| CI with a warm cache | lpm | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline 0 / 0 ms<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
