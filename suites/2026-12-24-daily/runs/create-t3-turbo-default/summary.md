# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Product security and release-age defaults. Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. Engine checks warning-only: LPM --no-engine-strict, pnpm engine-strict=false, npm npm_config_engine_strict=false. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Manager order: random per comparison group and reversed in the next sample, seed `3e69f484ff2195ce1fcf5fa53e6dd451` (shuffle-reverse-pairs-v1)
- Fixture SHA-256: `570e771d0a5d2a226c849049de578343f17b6091237dd817fe86a99cd412ad8d` (tree `0badfa22a9308afec78d347e23c3b557f1e19a0df2077c5f3c18ee3f18d5e2c7`)
- Workspace packages: 13 (apps/expo, apps/nextjs, apps/tanstack-start, packages/api, packages/auth, packages/db, packages/ui, packages/validators, tooling/eslint, tooling/github, tooling/prettier, tooling/tailwind, tooling/typescript)
- Stripped project install scripts: package.json:postinstall
- lpm: lpm 0.91.0-nightly.20261223.319.541d3fa (`1bce702c3b02442792c00d1d1d1011189d91c02d15bd3b943dca571eb9910d50`)
- lpm-stable: lpm 0.90.0 (`bde7f187994d84b5457a769b55a1e03e561566f50febae6fe3fd5f9a58d0de6d`)
- bun: 1.5.0 (`7f88e16aa5cf5a683d25b6896d10f1c9bd3d3c060055f668c309904da4d04a29`)
- pnpm: 12.30.1 (`4b4d3a99be88789f7531abcac91e7585730e72e5cfdbcefba275069c4c20abbd`)
- pnpm13: 13.0.0-alpha.0 (`50f5500681ec5f09a914c854860986b968dcaa3f894a0b99b470b8a3d38becc2`)
- npm: 12.2.3 (`8e5f6f3429f8cdbe693cdc29904e9d5a7b127a494bd15c804bd54c7403bfcbe7`)
- nub: v0.11.8 (`90d3b3237d18608dd58d51d803f4bfdadd8548a7832f52519f39f9414b04a62e`)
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
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 4570 / 7200 ms | 1.00× | 282.0 MiB / 308.9 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 7985 / 9672 ms | 0.57× | 281.9 MiB / 290.9 MiB | 1.00× | 406 | n/a / n/a / n/a |
|  | bun | 5/5 | 2949 / 3160 ms | 1.55× | 476.7 MiB / 513.8 MiB | 0.59× | 87244 | n/a |
|  | pnpm | 5/5 | 7919 / 8414 ms | 0.58× | 1223.1 MiB / 1235.0 MiB | 0.23× | 99696 | n/a |
|  | pnpm13 | 5/5 | 8471 / 8958 ms | 0.54× | 1342.6 MiB / 1459.0 MiB | 0.21× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 5/5 | 10407 / 10572 ms | 0.44× | 3662.5 MiB / 3846.2 MiB | 0.08× | 86553 | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 8265 / 9480 ms | 0.55× | 2562.8 MiB / 2585.1 MiB | 0.11× | 86812 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 654 / 690 ms | 1.00× | 121.3 MiB / 124.8 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 944 / 1015 ms | 0.69× | 188.8 MiB / 191.0 MiB | 0.64× | 406 | n/a / n/a / n/a |
|  | bun | 5/5 | 797 / 814 ms | 0.82× | 187.3 MiB / 188.2 MiB | 0.65× | 87234 | n/a |
|  | pnpm | 5/5 | 1506 / 1526 ms | 0.43× | 1287.4 MiB / 1328.5 MiB | 0.09× | 99696 | n/a |
|  | pnpm13 | 5/5 | 831 / 948 ms | 0.79× | 1277.8 MiB / 1453.6 MiB | 0.09× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 1653 / 1686 ms | 0.40× | 1687.8 MiB / 1697.8 MiB | 0.07× | 86812 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 1082 / 1222 ms | 1.00× | 175.5 MiB / 198.1 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1497 / 1674 ms | 0.72× | 226.3 MiB / 234.6 MiB | 0.78× | 406 | n/a / n/a / n/a |
|  | bun | 5/5 | 1397 / 1427 ms | 0.77× | 205.6 MiB / 208.1 MiB | 0.85× | 87240 | n/a |
|  | pnpm | 5/5 | 1486 / 1524 ms | 0.73× | 1194.7 MiB / 1372.9 MiB | 0.15× | 99696 | n/a |
|  | pnpm13 | 5/5 | 852 / 920 ms | 1.27× | 1195.1 MiB / 1532.7 MiB | 0.15× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 965 / 1112 ms | 1.00× | 170.5 MiB / 175.4 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1454 / 1563 ms | 0.66× | 225.1 MiB / 227.2 MiB | 0.76× | 406 | n/a / n/a / n/a |
|  | bun | 5/5 | 1413 / 1438 ms | 0.68× | 204.8 MiB / 223.2 MiB | 0.83× | 87236 | n/a |
|  | pnpm | 5/5 | 2406 / 2588 ms | 0.40× | 997.0 MiB / 1074.6 MiB | 0.17× | 99696 | n/a |
|  | pnpm13 | 5/5 | 1827 / 1881 ms | 0.53× | 1089.9 MiB / 1247.9 MiB | 0.16× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 3641 / 3716 ms | 1.00× | 142.8 MiB / 146.5 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 6046 / 6270 ms | 0.60× | 229.8 MiB / 238.2 MiB | 0.62× | 403 | n/a / n/a / n/a |
|  | bun | 5/5 | 1954 / 1997 ms | 1.86× | 271.0 MiB / 307.0 MiB | 0.53× | 87245 | n/a |
|  | pnpm | 5/5 | 3947 / 4095 ms | 0.92× | 1112.4 MiB / 1132.2 MiB | 0.13× | 99696 | n/a |
|  | pnpm13 | 5/5 | 4081 / 4391 ms | 0.89× | 1127.6 MiB / 1178.0 MiB | 0.13× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 2524 / 2558 ms | 1.44× | 471.3 MiB / 493.8 MiB | 0.30× | 86503 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 474 / 564 ms | 1.00× | 69.8 MiB / 72.1 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 656 / 663 ms | 0.72× | 113.9 MiB / 115.8 MiB | 0.61× | 403 | n/a / n/a / n/a |
|  | bun | 5/5 | 704 / 720 ms | 0.67× | 26.5 MiB / 26.7 MiB | 2.63× | 87242 | n/a |
|  | pnpm | 5/5 | 1099 / 1164 ms | 0.43× | 325.2 MiB / 329.8 MiB | 0.21× | 99696 | n/a |
|  | pnpm13 | 5/5 | 248 / 311 ms | 1.91× | 300.4 MiB / 310.4 MiB | 0.23× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 720 / 732 ms | 0.66× | 179.8 MiB / 195.8 MiB | 0.39× | 86503 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 13 / 13 ms | 1.00× | 18.3 MiB / 18.3 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 13 / 13 ms | 1.00× | 18.3 MiB / 18.3 MiB | 1.00× | 406 | n/a / n/a / n/a |
|  | bun | 5/5 | 31 / 32 ms | 0.42× | 25.1 MiB / 25.1 MiB | 0.73× | 87239 | n/a |
|  | pnpm | 5/5 | 19 / 21 ms | 0.68× | 44.4 MiB / 45.3 MiB | 0.41× | 99696 | n/a |
|  | pnpm13 | 5/5 | 3046 / 3312 ms | 0.00× | 590.7 MiB / 624.3 MiB | 0.03× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 12 / 16 ms | 1.08× | 25.4 MiB / 25.5 MiB | 0.72× | 86812 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 8 / 8 ms | 1.00× | 16.5 MiB / 16.5 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 8 / 8 ms | 1.00× | 17.3 MiB / 17.3 MiB | 0.95× | 406 | n/a / n/a / n/a |
|  | bun | 5/5 | 30 / 31 ms | 0.27× | 24.9 MiB / 25.1 MiB | 0.66× | 87240 | n/a |
|  | pnpm | 5/5 | 18 / 23 ms | 0.44× | 42.2 MiB / 47.7 MiB | 0.39× | 99696 | n/a |
|  | pnpm13 | 5/5 | 250 / 258 ms | 0.03× | 313.7 MiB / 324.7 MiB | 0.05× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 11 / 12 ms | 0.73× | 25.5 MiB / 25.6 MiB | 0.65× | 86812 | n/a |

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
