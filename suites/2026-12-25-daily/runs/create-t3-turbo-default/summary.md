# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Product security and release-age defaults. Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. Engine checks warning-only: LPM --no-engine-strict, pnpm engine-strict=false, npm npm_config_engine_strict=false. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Manager order: random per comparison group and reversed in the next sample, seed `ff134408bcc0903615a3704d975e5d07` (shuffle-reverse-pairs-v1)
- Fixture SHA-256: `570e771d0a5d2a226c849049de578343f17b6091237dd817fe86a99cd412ad8d` (tree `0badfa22a9308afec78d347e23c3b557f1e19a0df2077c5f3c18ee3f18d5e2c7`)
- Workspace packages: 13 (apps/expo, apps/nextjs, apps/tanstack-start, packages/api, packages/auth, packages/db, packages/ui, packages/validators, tooling/eslint, tooling/github, tooling/prettier, tooling/tailwind, tooling/typescript)
- Stripped project install scripts: package.json:postinstall
- lpm: lpm 0.91.0-nightly.20261225.321.dd2c1a7 (`30c9572bce8503776055b60d5a4889526b4f7e5c723e0a895ad205e0ddb889dc`)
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
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 3443 / 4095 ms | 1.00× | 281.3 MiB / 288.1 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 8542 / 19659 ms | 0.40× | 303.9 MiB / 308.8 MiB | 0.93× | 406 | n/a / n/a / n/a |
|  | bun | 5/5 | 3008 / 3058 ms | 1.14× | 427.8 MiB / 460.7 MiB | 0.66× | 87234 | n/a |
|  | pnpm | 5/5 | 7017 / 8609 ms | 0.49× | 1238.9 MiB / 1286.6 MiB | 0.23× | 99503 | n/a |
|  | pnpm13 | 5/5 | 7449 / 7786 ms | 0.46× | 1288.5 MiB / 1497.8 MiB | 0.22× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 5/5 | 10352 / 11295 ms | 0.33× | 3860.6 MiB / 3974.9 MiB | 0.07× | 86360 | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 8011 / 8470 ms | 0.43× | 2530.1 MiB / 2619.5 MiB | 0.11× | 86619 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 382 / 414 ms | 1.00× | 112.4 MiB / 119.6 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1006 / 1021 ms | 0.38× | 188.8 MiB / 198.6 MiB | 0.60× | 406 | n/a / n/a / n/a |
|  | bun | 5/5 | 804 / 838 ms | 0.48× | 187.2 MiB / 187.2 MiB | 0.60× | 87238 | n/a |
|  | pnpm | 5/5 | 1509 / 1540 ms | 0.25× | 1167.5 MiB / 1240.6 MiB | 0.10× | 99503 | n/a |
|  | pnpm13 | 5/5 | 902 / 950 ms | 0.42× | 1249.1 MiB / 1275.1 MiB | 0.09× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 1698 / 1733 ms | 0.22× | 1658.4 MiB / 1692.4 MiB | 0.07× | 86619 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 834 / 861 ms | 1.00× | 149.4 MiB / 154.8 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1513 / 1702 ms | 0.55× | 224.8 MiB / 231.8 MiB | 0.66× | 406 | n/a / n/a / n/a |
|  | bun | 5/5 | 1377 / 1419 ms | 0.61× | 206.1 MiB / 206.4 MiB | 0.72× | 87243 | n/a |
|  | pnpm | 5/5 | 1522 / 1545 ms | 0.55× | 1223.7 MiB / 1357.3 MiB | 0.12× | 99503 | n/a |
|  | pnpm13 | 5/5 | 918 / 982 ms | 0.91× | 1241.8 MiB / 1364.6 MiB | 0.12× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 767 / 983 ms | 1.00× | 158.1 MiB / 184.1 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1584 / 1682 ms | 0.48× | 221.7 MiB / 230.0 MiB | 0.71× | 406 | n/a / n/a / n/a |
|  | bun | 5/5 | 1394 / 1604 ms | 0.55× | 205.2 MiB / 207.8 MiB | 0.77× | 87244 | n/a |
|  | pnpm | 5/5 | 2498 / 2620 ms | 0.31× | 959.5 MiB / 1008.8 MiB | 0.16× | 99503 | n/a |
|  | pnpm13 | 5/5 | 1926 / 2042 ms | 0.40× | 1096.8 MiB / 1158.2 MiB | 0.14× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 2527 / 2757 ms | 1.00× | 179.0 MiB / 188.0 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 6261 / 16130 ms | 0.40× | 232.6 MiB / 241.3 MiB | 0.77× | 403 | n/a / n/a / n/a |
|  | bun | 5/5 | 1986 / 2013 ms | 1.27× | 280.1 MiB / 281.4 MiB | 0.64× | 87244 | n/a |
|  | pnpm | 5/5 | 4045 / 4178 ms | 0.62× | 1072.8 MiB / 1146.1 MiB | 0.17× | 99503 | n/a |
|  | pnpm13 | 5/5 | 4176 / 4241 ms | 0.61× | 1115.5 MiB / 1193.6 MiB | 0.16× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 2524 / 2683 ms | 1.00× | 471.1 MiB / 487.1 MiB | 0.38× | 86310 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 207 / 212 ms | 1.00× | 73.4 MiB / 74.4 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 679 / 701 ms | 0.30× | 112.7 MiB / 114.7 MiB | 0.65× | 403 | n/a / n/a / n/a |
|  | bun | 5/5 | 698 / 702 ms | 0.30× | 26.5 MiB / 27.0 MiB | 2.77× | 87241 | n/a |
|  | pnpm | 5/5 | 1130 / 1140 ms | 0.18× | 325.7 MiB / 347.8 MiB | 0.23× | 99503 | n/a |
|  | pnpm13 | 5/5 | 269 / 282 ms | 0.77× | 302.6 MiB / 308.3 MiB | 0.24× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 717 / 739 ms | 0.29× | 181.8 MiB / 185.7 MiB | 0.40× | 86310 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 14 / 15 ms | 1.00× | 18.3 MiB / 18.3 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 13 / 13 ms | 1.08× | 18.3 MiB / 18.3 MiB | 1.00× | 406 | n/a / n/a / n/a |
|  | bun | 5/5 | 33 / 34 ms | 0.42× | 25.1 MiB / 25.2 MiB | 0.73× | 87236 | n/a |
|  | pnpm | 5/5 | 20 / 21 ms | 0.70× | 42.2 MiB / 44.4 MiB | 0.43× | 99503 | n/a |
|  | pnpm13 | 5/5 | 3191 / 3266 ms | 0.00× | 595.7 MiB / 625.0 MiB | 0.03× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 12 / 16 ms | 1.17× | 25.5 MiB / 25.5 MiB | 0.72× | 86619 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 9 / 9 ms | 1.00× | 16.7 MiB / 16.7 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 8 / 9 ms | 1.13× | 17.3 MiB / 17.3 MiB | 0.97× | 406 | n/a / n/a / n/a |
|  | bun | 5/5 | 33 / 34 ms | 0.27× | 24.9 MiB / 25.2 MiB | 0.67× | 87235 | n/a |
|  | pnpm | 5/5 | 19 / 26 ms | 0.47× | 42.3 MiB / 45.5 MiB | 0.40× | 99503 | n/a |
|  | pnpm13 | 5/5 | 258 / 282 ms | 0.03× | 317.0 MiB / 325.0 MiB | 0.05× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 12 / 13 ms | 0.75× | 25.4 MiB / 25.5 MiB | 0.66× | 86619 | n/a |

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
