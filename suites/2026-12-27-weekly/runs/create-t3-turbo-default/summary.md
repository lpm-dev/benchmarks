# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Product security and release-age defaults. Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. Engine checks warning-only: LPM --no-engine-strict, pnpm engine-strict=false, npm npm_config_engine_strict=false. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Manager order: random per comparison group and reversed in the next sample, seed `b2b9f1de9e0a14e4ef4498155eb33e81` (shuffle-reverse-pairs-v1)
- Fixture SHA-256: `570e771d0a5d2a226c849049de578343f17b6091237dd817fe86a99cd412ad8d` (tree `0badfa22a9308afec78d347e23c3b557f1e19a0df2077c5f3c18ee3f18d5e2c7`)
- Workspace packages: 13 (apps/expo, apps/nextjs, apps/tanstack-start, packages/api, packages/auth, packages/db, packages/ui, packages/validators, tooling/eslint, tooling/github, tooling/prettier, tooling/tailwind, tooling/typescript)
- Stripped project install scripts: package.json:postinstall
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
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 3139 / 3856 ms | 1.00× | 264.3 MiB / 282.7 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 3370 / 3710 ms | 0.93× | 280.7 MiB / 305.3 MiB | 0.94× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 3054 / 3093 ms | 1.03× | 473.4 MiB / 479.5 MiB | 0.56× | 87305 | n/a |
|  | pnpm | 5/5 | 8499 / 8700 ms | 0.37× | 830.4 MiB / 873.3 MiB | 0.32× | 99574 | n/a |
|  | pnpm13 | 5/5 | 8849 / 9017 ms | 0.35× | 1355.3 MiB / 1453.7 MiB | 0.20× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 5/5 | 9454 / 9787 ms | 0.33× | 3878.6 MiB / 4048.5 MiB | 0.07× | 86432 | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 8954 / 19187 ms | 0.35× | 2579.3 MiB / 2612.2 MiB | 0.10× | 86690 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 338 / 427 ms | 1.00× | 117.7 MiB / 120.5 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 347 / 413 ms | 0.97× | 114.1 MiB / 117.9 MiB | 1.03× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 791 / 796 ms | 0.43× | 187.6 MiB / 187.8 MiB | 0.63× | 87305 | n/a |
|  | pnpm | 5/5 | 1533 / 2030 ms | 0.22× | 846.4 MiB / 1160.9 MiB | 0.14× | 99574 | n/a |
|  | pnpm13 | 5/5 | 862 / 949 ms | 0.39× | 1267.2 MiB / 1483.7 MiB | 0.09× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 1632 / 1775 ms | 0.21× | 1675.7 MiB / 1695.7 MiB | 0.07× | 86690 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 885 / 1004 ms | 1.00× | 150.4 MiB / 151.6 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 764 / 918 ms | 1.16× | 152.1 MiB / 184.7 MiB | 0.99× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 1858 / 1895 ms | 0.48× | 203.7 MiB / 205.4 MiB | 0.74× | 87318 | n/a |
|  | pnpm | 5/5 | 1575 / 1635 ms | 0.56× | 820.6 MiB / 933.1 MiB | 0.18× | 99574 | n/a |
|  | pnpm13 | 5/5 | 902 / 917 ms | 0.98× | 1283.3 MiB / 1346.3 MiB | 0.12× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 837 / 923 ms | 1.00× | 150.0 MiB / 153.4 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 807 / 858 ms | 1.04× | 152.1 MiB / 181.5 MiB | 0.99× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 1722 / 1750 ms | 0.49× | 205.6 MiB / 207.0 MiB | 0.73× | 87310 | n/a |
|  | pnpm | 5/5 | 3146 / 3313 ms | 0.27× | 663.9 MiB / 744.7 MiB | 0.23× | 99574 | n/a |
|  | pnpm13 | 5/5 | 2522 / 2621 ms | 0.33× | 1077.9 MiB / 1147.6 MiB | 0.14× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 2450 / 2471 ms | 1.00× | 125.0 MiB / 130.9 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 2577 / 2592 ms | 0.95× | 161.9 MiB / 191.7 MiB | 0.77× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 1978 / 2132 ms | 1.24× | 224.5 MiB / 263.6 MiB | 0.56× | 87320 | n/a |
|  | pnpm | 5/5 | 4114 / 4343 ms | 0.60× | 663.7 MiB / 676.7 MiB | 0.19× | 99574 | n/a |
|  | pnpm13 | 5/5 | 4495 / 4598 ms | 0.55× | 1148.8 MiB / 1248.2 MiB | 0.11× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 2653 / 2735 ms | 0.92× | 456.4 MiB / 475.6 MiB | 0.27× | 86381 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 139 / 151 ms | 1.00× | 64.2 MiB / 64.4 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 194 / 205 ms | 0.72× | 75.4 MiB / 76.2 MiB | 0.85× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 700 / 705 ms | 0.20× | 26.4 MiB / 26.9 MiB | 2.43× | 87288 | n/a |
|  | pnpm | 5/5 | 1130 / 1148 ms | 0.12× | 222.5 MiB / 228.6 MiB | 0.29× | 99574 | n/a |
|  | pnpm13 | 5/5 | 251 / 290 ms | 0.55× | 304.2 MiB / 312.3 MiB | 0.21× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 717 / 727 ms | 0.19× | 183.9 MiB / 185.9 MiB | 0.35× | 86381 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 12 / 13 ms | 1.00× | 18.7 MiB / 18.7 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 12 / 13 ms | 1.00× | 19.7 MiB / 19.7 MiB | 0.95× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 29 / 30 ms | 0.41× | 24.9 MiB / 25.1 MiB | 0.75× | 87308 | n/a |
|  | pnpm | 5/5 | 18 / 24 ms | 0.67× | 40.9 MiB / 44.0 MiB | 0.46× | 99574 | n/a |
|  | pnpm13 | 5/5 | 3332 / 3914 ms | 0.00× | 588.3 MiB / 602.7 MiB | 0.03× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 10 / 11 ms | 1.20× | 25.4 MiB / 25.6 MiB | 0.74× | 86690 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 8 / 8 ms | 1.00× | 17.9 MiB / 17.9 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7 / 7 ms | 1.14× | 18.8 MiB / 18.8 MiB | 0.95× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 30 / 30 ms | 0.27× | 25.1 MiB / 25.2 MiB | 0.71× | 87312 | n/a |
|  | pnpm | 5/5 | 18 / 20 ms | 0.44× | 40.9 MiB / 41.3 MiB | 0.44× | 99574 | n/a |
|  | pnpm13 | 5/5 | 247 / 249 ms | 0.03× | 313.2 MiB / 332.1 MiB | 0.06× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 11 / 11 ms | 0.73× | 25.4 MiB / 27.6 MiB | 0.71× | 86690 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| First install, ever | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
