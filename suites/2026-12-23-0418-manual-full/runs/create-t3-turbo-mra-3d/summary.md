# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Explicit min-release-age override: 3d (259200s; LPM policy: strict). Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. Engine checks warning-only: LPM --no-engine-strict, pnpm engine-strict=false, npm npm_config_engine_strict=false. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Min release age: 3d (259200s; LPM policy: strict)
- Manager order: random per comparison group and reversed in the next sample, seed `83cc84ce34e77efb1192e4b92e68a716` (shuffle-reverse-pairs-v1)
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
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 5256 / 5848 ms | 1.00× | 300.6 MiB / 332.5 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a / n/a / n/a |
|  | bun | 5/5 | 4965 / 5543 ms | 1.06× | 561.2 MiB / 644.3 MiB | 0.54× | 87412 | n/a |
|  | pnpm | 5/5 | 8256 / 8482 ms | 0.64× | 1263.2 MiB / 1296.0 MiB | 0.24× | 99681 | n/a |
|  | pnpm13 | 5/5 | 8594 / 9331 ms | 0.61× | 1333.6 MiB / 1378.3 MiB | 0.23× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 5/5 | 14667 / 15585 ms | 0.36× | 2289.8 MiB / 2327.8 MiB | 0.13× | 86538 | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 7755 / 9507 ms | 0.68× | 2557.2 MiB / 2584.1 MiB | 0.12× | 86836 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 614 / 636 ms | 1.00× | 157.7 MiB / 160.1 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a / n/a / n/a |
|  | bun | 5/5 | 803 / 824 ms | 0.76× | 187.1 MiB / 187.3 MiB | 0.84× | 87418 | n/a |
|  | pnpm | 5/5 | 1570 / 1623 ms | 0.39× | 1155.9 MiB / 1217.4 MiB | 0.14× | 99681 | n/a |
|  | pnpm13 | 5/5 | 904 / 940 ms | 0.68× | 1168.6 MiB / 1319.8 MiB | 0.13× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 1570 / 1618 ms | 0.39× | 1683.1 MiB / 1701.0 MiB | 0.09× | 86836 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 1249 / 1617 ms | 1.00× | 233.9 MiB / 245.0 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a / n/a / n/a |
|  | bun | 5/5 | 1432 / 1538 ms | 0.87× | 204.1 MiB / 204.9 MiB | 1.15× | 87424 | n/a |
|  | pnpm | 5/5 | 1529 / 1593 ms | 0.82× | 1145.5 MiB / 1264.0 MiB | 0.20× | 99681 | n/a |
|  | pnpm13 | 5/5 | 895 / 948 ms | 1.40× | 1173.8 MiB / 1326.1 MiB | 0.20× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 1415 / 1444 ms | 1.00× | 225.0 MiB / 229.4 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a / n/a / n/a |
|  | bun | 5/5 | 1403 / 1460 ms | 1.01× | 203.8 MiB / 207.2 MiB | 1.10× | 87422 | n/a |
|  | pnpm | 5/5 | 2438 / 2476 ms | 0.58× | 1081.5 MiB / 1098.8 MiB | 0.21× | 99681 | n/a |
|  | pnpm13 | 5/5 | 1840 / 2076 ms | 0.77× | 1090.4 MiB / 1221.2 MiB | 0.21× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 3803 / 4196 ms | 1.00× | 137.9 MiB / 142.5 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a / n/a / n/a |
|  | bun | 5/5 | 1876 / 1924 ms | 2.03× | 274.1 MiB / 282.0 MiB | 0.50× | 87424 | n/a |
|  | pnpm | 5/5 | 4324 / 4474 ms | 0.88× | 1126.5 MiB / 1173.0 MiB | 0.12× | 99681 | n/a |
|  | pnpm13 | 5/5 | 4702 / 4861 ms | 0.81× | 1220.1 MiB / 1268.8 MiB | 0.11× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 2514 / 2574 ms | 1.51× | 473.0 MiB / 474.4 MiB | 0.29× | 86488 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 369 / 375 ms | 1.00× | 69.8 MiB / 71.5 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a / n/a / n/a |
|  | bun | 5/5 | 706 / 768 ms | 0.52× | 26.6 MiB / 26.8 MiB | 2.63× | 87420 | n/a |
|  | pnpm | 5/5 | 1165 / 1170 ms | 0.32× | 317.7 MiB / 341.7 MiB | 0.22× | 99681 | n/a |
|  | pnpm13 | 5/5 | 261 / 270 ms | 1.41× | 300.6 MiB / 312.5 MiB | 0.23× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 705 / 729 ms | 0.52× | 181.9 MiB / 194.0 MiB | 0.38× | 86488 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 12 / 13 ms | 1.00× | 18.2 MiB / 18.3 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a / n/a / n/a |
|  | bun | 5/5 | 31 / 34 ms | 0.39× | 25.1 MiB / 25.1 MiB | 0.73× | 87417 | n/a |
|  | pnpm | 5/5 | 16 / 18 ms | 0.75× | 42.2 MiB / 44.2 MiB | 0.43× | 99681 | n/a |
|  | pnpm13 | 5/5 | 3341 / 7651 ms | 0.00× | 621.2 MiB / 640.0 MiB | 0.03× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 12 / 12 ms | 1.00× | 25.4 MiB / 25.6 MiB | 0.72× | 86836 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 8 / 8 ms | 1.00× | 16.7 MiB / 16.7 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a / n/a / n/a |
|  | bun | 5/5 | 30 / 33 ms | 0.27× | 25.1 MiB / 25.2 MiB | 0.67× | 87409 | n/a |
|  | pnpm | 5/5 | 18 / 18 ms | 0.44× | 42.7 MiB / 44.2 MiB | 0.39× | 99681 | n/a |
|  | pnpm13 | 5/5 | 241 / 246 ms | 0.03× | 318.8 MiB / 324.9 MiB | 0.05× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 12 / 13 ms | 0.67× | 25.5 MiB / 25.5 MiB | 0.66× | 86836 | n/a |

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
