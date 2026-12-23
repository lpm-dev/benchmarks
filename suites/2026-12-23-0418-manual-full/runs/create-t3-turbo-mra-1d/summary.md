# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Explicit min-release-age override: 1d (86400s; LPM policy: strict). Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. Engine checks warning-only: LPM --no-engine-strict, pnpm engine-strict=false, npm npm_config_engine_strict=false. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Min release age: 1d (86400s; LPM policy: strict)
- Manager order: random per comparison group and reversed in the next sample, seed `25fd7887fbd5b24bd8d6f876cfc86762` (shuffle-reverse-pairs-v1)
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
- upm: 1.5.1 (`99f34e8e9ef7cde27d7c82fd7f741f91856f92e0a6b576cfd764ede56d9c6dea`)
- yarn: 6.0.0-rc.25 (`2721bdc55d46879c2d691655f703a6de41067430351c592c3ae59c8ec0e6c6d8`)
- aube: 2.13.0 linux-arm64 (2026-12-20) (`7b32fe235e7ba2201765c779d4d9c7a5cb7442378250dd29f44279d56d54680c`)
- Host: unknown, 15941.5 MiB RAM, linux-arm64, filesystem ext4
- Timing: scored wall/RSS samples omit timing instrumentation; separate LPM-only diagnostics use --timing with trace detail
- Scripts: install scripts disabled for every manager (LPM --policy=deny + staged project install lifecycle scripts stripped)

| Scenario | Manager | Successes / attempts | Wall median / p95 | LPM/manager wall | RSS median / p95 | LPM/manager RSS | node_modules entries (median) | LPM resolve / fetch / link median |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 5051 / 5202 ms | 1.00× | 301.7 MiB / 311.8 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a / n/a / n/a |
|  | bun | 5/5 | 5370 / 5940 ms | 0.94× | 526.8 MiB / 579.2 MiB | 0.57× | 87431 | n/a |
|  | pnpm | 5/5 | 7448 / 8179 ms | 0.68× | 1265.3 MiB / 1339.7 MiB | 0.24× | 99694 | n/a |
|  | pnpm13 | 5/5 | 7869 / 13377 ms | 0.64× | 1297.4 MiB / 1507.5 MiB | 0.23× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 5/5 | 14820 / 15902 ms | 0.34× | 2279.9 MiB / 2430.0 MiB | 0.13× | 86551 | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 8739 / 9278 ms | 0.58× | 2532.7 MiB / 2595.6 MiB | 0.12× | 86849 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 641 / 658 ms | 1.00× | 159.8 MiB / 161.2 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a / n/a / n/a |
|  | bun | 5/5 | 803 / 855 ms | 0.80× | 186.7 MiB / 187.0 MiB | 0.86× | 87431 | n/a |
|  | pnpm | 5/5 | 1542 / 1609 ms | 0.42× | 1168.4 MiB / 1246.8 MiB | 0.14× | 99694 | n/a |
|  | pnpm13 | 5/5 | 909 / 969 ms | 0.71× | 1195.9 MiB / 1240.5 MiB | 0.13× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 1597 / 1628 ms | 0.40× | 1679.2 MiB / 1695.2 MiB | 0.10× | 86849 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 1366 / 1613 ms | 1.00× | 242.0 MiB / 253.0 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a / n/a / n/a |
|  | bun | 5/5 | 1366 / 1404 ms | 1.00× | 204.1 MiB / 206.8 MiB | 1.19× | 87433 | n/a |
|  | pnpm | 5/5 | 1546 / 1580 ms | 0.88× | 1158.1 MiB / 1254.9 MiB | 0.21× | 99694 | n/a |
|  | pnpm13 | 5/5 | 956 / 999 ms | 1.43× | 1278.3 MiB / 1324.3 MiB | 0.19× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 1381 / 1633 ms | 1.00× | 228.8 MiB / 232.2 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a / n/a / n/a |
|  | bun | 5/5 | 1393 / 1514 ms | 0.99× | 203.6 MiB / 208.4 MiB | 1.12× | 87430 | n/a |
|  | pnpm | 5/5 | 2461 / 2581 ms | 0.56× | 1018.7 MiB / 1072.6 MiB | 0.22× | 99694 | n/a |
|  | pnpm13 | 5/5 | 1838 / 2063 ms | 0.75× | 1085.7 MiB / 1178.0 MiB | 0.21× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 3974 / 4117 ms | 1.00× | 135.3 MiB / 145.0 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a / n/a / n/a |
|  | bun | 5/5 | 1944 / 1959 ms | 2.04× | 275.5 MiB / 304.6 MiB | 0.49× | 87439 | n/a |
|  | pnpm | 5/5 | 4414 / 4699 ms | 0.90× | 1111.2 MiB / 1132.6 MiB | 0.12× | 99694 | n/a |
|  | pnpm13 | 5/5 | 4590 / 4979 ms | 0.87× | 1160.7 MiB / 1206.1 MiB | 0.12× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 2583 / 2615 ms | 1.54× | 469.2 MiB / 509.3 MiB | 0.29× | 86501 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 399 / 414 ms | 1.00× | 70.0 MiB / 71.7 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a / n/a / n/a |
|  | bun | 5/5 | 700 / 754 ms | 0.57× | 26.6 MiB / 26.8 MiB | 2.63× | 87429 | n/a |
|  | pnpm | 5/5 | 1144 / 1211 ms | 0.35× | 318.6 MiB / 336.7 MiB | 0.22× | 99694 | n/a |
|  | pnpm13 | 5/5 | 278 / 446 ms | 1.44× | 304.5 MiB / 306.3 MiB | 0.23× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 733 / 831 ms | 0.54× | 187.8 MiB / 189.9 MiB | 0.37× | 86501 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 13 / 13 ms | 1.00× | 18.2 MiB / 18.2 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a / n/a / n/a |
|  | bun | 5/5 | 31 / 36 ms | 0.42× | 25.2 MiB / 25.2 MiB | 0.72× | 87424 | n/a |
|  | pnpm | 5/5 | 18 / 18 ms | 0.72× | 42.2 MiB / 44.1 MiB | 0.43× | 99694 | n/a |
|  | pnpm13 | 5/5 | 3286 / 3366 ms | 0.00× | 609.9 MiB / 623.4 MiB | 0.03× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 12 / 12 ms | 1.08× | 25.4 MiB / 25.6 MiB | 0.72× | 86849 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 8 / 8 ms | 1.00× | 16.7 MiB / 16.7 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a / n/a / n/a |
|  | bun | 5/5 | 31 / 33 ms | 0.26× | 25.1 MiB / 25.2 MiB | 0.67× | 87434 | n/a |
|  | pnpm | 5/5 | 19 / 25 ms | 0.42× | 45.6 MiB / 47.7 MiB | 0.37× | 99694 | n/a |
|  | pnpm13 | 5/5 | 264 / 293 ms | 0.03× | 315.2 MiB / 319.2 MiB | 0.05× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 12 / 14 ms | 0.67× | 25.4 MiB / 27.4 MiB | 0.66× | 86849 | n/a |

## LPM timing diagnostics (3 samples, excluded from scored wall/RSS)

| Scenario | Manager | Pipeline / body wall median / p95 | Weight requested / acquired | Permit wait / supplemental hold | Lease expiries | Declared / actual unpacked | Streamed packages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| First install, ever | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| First install, ever | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) |  |
| Fresh checkout, warm cache | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Fresh checkout, warm cache | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) |  |
| Cache two hours old | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Cache two hours old | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) |  |
| Expired metadata, warm store | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Expired metadata, warm store | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) |  |
| CI without a cache | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI without a cache | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) |  |
| CI with a warm cache | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| CI with a warm cache | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) |  |
| node_modules there, cache gone | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| node_modules there, cache gone | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) |  |
| Everything already up to date | lpm | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) | none ×3 |
| Everything already up to date | lpm-stable | pipeline n/a<br>body n/a | n/a / n/a | n/a / n/a | n/a | n/a / n/a (n/a) |  |
