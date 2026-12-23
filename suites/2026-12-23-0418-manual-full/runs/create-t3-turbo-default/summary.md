# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Product security and release-age defaults. Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. Engine checks warning-only: LPM --no-engine-strict, pnpm engine-strict=false, npm npm_config_engine_strict=false. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Manager order: random per comparison group and reversed in the next sample, seed `134d7e220dcea9f9c4ac854db7b33856` (shuffle-reverse-pairs-v1)
- Fixture SHA-256: `570e771d0a5d2a226c849049de578343f17b6091237dd817fe86a99cd412ad8d` (tree `0badfa22a9308afec78d347e23c3b557f1e19a0df2077c5f3c18ee3f18d5e2c7`)
- Workspace packages: 13 (apps/expo, apps/nextjs, apps/tanstack-start, packages/api, packages/auth, packages/db, packages/ui, packages/validators, tooling/eslint, tooling/github, tooling/prettier, tooling/tailwind, tooling/typescript)
- Stripped project install scripts: package.json:postinstall
- lpm: lpm 0.91.0-nightly.20261222.318.d0036cb (`9561a70a8f96173781f74541e30d963165ae0d5e3605f22a0136642ea9abd739`)
- lpm-stable: lpm 0.90.0 (`bde7f187994d84b5457a769b55a1e03e561566f50febae6fe3fd5f9a58d0de6d`)
- bun: 1.5.0 (`7f88e16aa5cf5a683d25b6896d10f1c9bd3d3c060055f668c309904da4d04a29`)
- pnpm: 12.30.1 (`4b4d3a99be88789f7531abcac91e7585730e72e5cfdbcefba275069c4c20abbd`)
- pnpm13: 13.0.0-alpha.0 (`50f5500681ec5f09a914c854860986b968dcaa3f894a0b99b470b8a3d38becc2`)
- npm: 12.2.3 (`8e5f6f3429f8cdbe693cdc29904e9d5a7b127a494bd15c804bd54c7403bfcbe7`)
- nub: v0.11.7 (`a5e010d27902a4eeaa8cf33a0001937e9302dbb42a22c01f10ae13ab501a00c0`)
- deno: deno 2.9.10 (stable, release, aarch64-unknown-linux-gnu)
v8 15.8.62.23-rusty
typescript 6.0.3 (`a72e11920836981a83b020911a006e95c6c61c68bbb5314f48a48c3312b9fba5`)
- vlt: 1.10.1 (`d7af940e3d1cb87fb6843b21220e6d5e8243a752c6c1f07176c88c3912f11b35`)
- upm: 1.5.1 (`99f34e8e9ef7cde27d7c82fd7f741f91856f92e0a6b576cfd764ede56d9c6dea`)
- yarn: 6.0.0-rc.25 (`2721bdc55d46879c2d691655f703a6de41067430351c592c3ae59c8ec0e6c6d8`)
- aube: 2.13.0 linux-arm64 (2026-12-20) (`7b32fe235e7ba2201765c779d4d9c7a5cb7442378250dd29f44279d56d54680c`)
- Host: unknown, 15941.5 MiB RAM, linux-arm64, filesystem ext4
- Timing: scored wall/RSS samples omit timing instrumentation; separate LPM-only diagnostics use --timing with trace detail
- Scripts: install scripts disabled for every manager (LPM --policy=deny + staged project install lifecycle scripts stripped)

| Scenario | Manager | Successes / attempts | Wall median / p95 | LPM/manager wall | RSS median / p95 | LPM/manager RSS | node_modules entries (median) | LPM resolve / fetch / link median |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 3753 / 5381 ms | 1.00× | 291.7 MiB / 311.3 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 6637 / 12797 ms | 0.57× | 292.0 MiB / 304.1 MiB | 1.00× | 406 | n/a / n/a / n/a |
|  | bun | 5/5 | 2453 / 8441 ms | 1.53× | 417.8 MiB / 466.9 MiB | 0.70× | 87435 | n/a |
|  | pnpm | 5/5 | 7175 / 35136 ms | 0.52× | 1229.7 MiB / 1318.4 MiB | 0.24× | 99694 | n/a |
|  | pnpm13 | 5/5 | 7607 / 13012 ms | 0.49× | 1329.4 MiB / 1506.1 MiB | 0.22× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 5/5 | 14165 / 15015 ms | 0.26× | 2225.6 MiB / 2466.3 MiB | 0.13× | 86551 | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 7299 / 10182 ms | 0.51× | 2597.3 MiB / 2622.5 MiB | 0.11× | 86849 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 419 / 622 ms | 1.00× | 121.0 MiB / 131.9 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 576 / 921 ms | 0.73× | 189.1 MiB / 195.6 MiB | 0.64× | 406 | n/a / n/a / n/a |
|  | bun | 5/5 | 663 / 682 ms | 0.63× | 188.0 MiB / 188.5 MiB | 0.64× | 87429 | n/a |
|  | pnpm | 5/5 | 1214 / 1240 ms | 0.35× | 1369.4 MiB / 1533.2 MiB | 0.09× | 99694 | n/a |
|  | pnpm13 | 5/5 | 621 / 665 ms | 0.67× | 1327.3 MiB / 1449.1 MiB | 0.09× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 1277 / 1330 ms | 0.33× | 1671.2 MiB / 1695.1 MiB | 0.07× | 86849 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 767 / 892 ms | 1.00× | 175.3 MiB / 202.3 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1209 / 1336 ms | 0.63× | 222.2 MiB / 230.5 MiB | 0.79× | 406 | n/a / n/a / n/a |
|  | bun | 5/5 | 1308 / 1409 ms | 0.59× | 204.5 MiB / 205.9 MiB | 0.86× | 87429 | n/a |
|  | pnpm | 5/5 | 1235 / 1251 ms | 0.62× | 1349.6 MiB / 1564.8 MiB | 0.13× | 99694 | n/a |
|  | pnpm13 | 5/5 | 647 / 674 ms | 1.19× | 1401.7 MiB / 1794.2 MiB | 0.13× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 819 / 829 ms | 1.00× | 170.6 MiB / 176.5 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1026 / 1106 ms | 0.80× | 221.3 MiB / 233.2 MiB | 0.77× | 406 | n/a / n/a / n/a |
|  | bun | 5/5 | 1334 / 1525 ms | 0.61× | 204.6 MiB / 206.1 MiB | 0.83× | 87426 | n/a |
|  | pnpm | 5/5 | 2293 / 2409 ms | 0.36× | 1121.6 MiB / 1146.4 MiB | 0.15× | 99694 | n/a |
|  | pnpm13 | 5/5 | 1701 / 1781 ms | 0.48× | 1154.9 MiB / 1182.4 MiB | 0.15× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 2846 / 3120 ms | 1.00× | 139.5 MiB / 141.0 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 5673 / 5812 ms | 0.50× | 231.1 MiB / 244.8 MiB | 0.60× | 404 | n/a / n/a / n/a |
|  | bun | 5/5 | 1483 / 1511 ms | 1.92× | 254.8 MiB / 274.1 MiB | 0.55× | 87440 | n/a |
|  | pnpm | 5/5 | 3321 / 3464 ms | 0.86× | 1150.2 MiB / 1191.6 MiB | 0.12× | 99694 | n/a |
|  | pnpm13 | 5/5 | 3500 / 3730 ms | 0.81× | 1177.3 MiB / 1281.3 MiB | 0.12× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 1985 / 2032 ms | 1.43× | 466.5 MiB / 469.8 MiB | 0.30× | 86501 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 266 / 331 ms | 1.00× | 71.1 MiB / 73.0 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 376 / 380 ms | 0.71× | 114.8 MiB / 120.5 MiB | 0.62× | 403 | n/a / n/a / n/a |
|  | bun | 5/5 | 591 / 649 ms | 0.45× | 26.3 MiB / 26.9 MiB | 2.70× | 87439 | n/a |
|  | pnpm | 5/5 | 948 / 969 ms | 0.28× | 321.8 MiB / 329.1 MiB | 0.22× | 99694 | n/a |
|  | pnpm13 | 5/5 | 187 / 219 ms | 1.42× | 302.5 MiB / 310.6 MiB | 0.23× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 594 / 632 ms | 0.45× | 181.8 MiB / 193.9 MiB | 0.39× | 86501 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 9 / 9 ms | 1.00× | 18.2 MiB / 18.2 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 8 / 8 ms | 1.13× | 18.2 MiB / 18.2 MiB | 1.00× | 406 | n/a / n/a / n/a |
|  | bun | 5/5 | 24 / 25 ms | 0.38× | 25.1 MiB / 25.1 MiB | 0.73× | 87439 | n/a |
|  | pnpm | 5/5 | 14 / 16 ms | 0.64× | 42.2 MiB / 43.3 MiB | 0.43× | 99694 | n/a |
|  | pnpm13 | 5/5 | 2528 / 2559 ms | 0.00× | 630.3 MiB / 660.4 MiB | 0.03× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 10 / 11 ms | 0.90× | 25.4 MiB / 25.4 MiB | 0.72× | 86849 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 5 / 5 ms | 1.00× | 16.4 MiB / 16.4 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 5 / 5 ms | 1.00× | 17.3 MiB / 17.3 MiB | 0.95× | 406 | n/a / n/a / n/a |
|  | bun | 5/5 | 24 / 25 ms | 0.21× | 24.9 MiB / 25.2 MiB | 0.66× | 87439 | n/a |
|  | pnpm | 5/5 | 14 / 16 ms | 0.36× | 44.4 MiB / 45.5 MiB | 0.37× | 99694 | n/a |
|  | pnpm13 | 5/5 | 188 / 199 ms | 0.03× | 317.0 MiB / 317.2 MiB | 0.05× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 9 / 9 ms | 0.56× | 25.4 MiB / 25.5 MiB | 0.65× | 86849 | n/a |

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
