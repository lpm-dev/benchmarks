# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Explicit min-release-age override: 7d (604800s; LPM policy: strict). Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. Engine checks warning-only: LPM --no-engine-strict, pnpm engine-strict=false, npm npm_config_engine_strict=false. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Min release age: 7d (604800s; LPM policy: strict)
- Manager order: random per comparison group and reversed in the next sample, seed `5ad01e5a17d433daafa63dd2f9ef69b2` (shuffle-reverse-pairs-v1)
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
- Host: unknown, 15941.4 MiB RAM, linux-arm64, filesystem ext4
- Timing: scored wall/RSS samples omit timing instrumentation; separate LPM-only diagnostics use --timing with trace detail
- Scripts: install scripts disabled for every manager (LPM --policy=deny + staged project install lifecycle scripts stripped)

| Scenario | Manager | Successes / attempts | Wall median / p95 | LPM/manager wall | RSS median / p95 | LPM/manager RSS | node_modules entries (median) | LPM resolve / fetch / link median |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 4207 / 6473 ms | 1.00× | 307.4 MiB / 312.1 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a / n/a / n/a |
|  | bun | 5/5 | 4731 / 5242 ms | 0.89× | 479.1 MiB / 603.1 MiB | 0.64× | 87311 | n/a |
|  | pnpm | 5/5 | 8510 / 8657 ms | 0.49× | 1369.4 MiB / 1394.1 MiB | 0.22× | 99568 | n/a |
|  | pnpm13 | 5/5 | 8950 / 9124 ms | 0.47× | 1410.8 MiB / 1463.4 MiB | 0.22× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 5/5 | 15188 / 15735 ms | 0.28× | 2130.7 MiB / 2140.6 MiB | 0.14× | 86426 | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 7290 / 7347 ms | 0.58× | 1929.8 MiB / 1972.4 MiB | 0.16× | 86724 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 455 / 908 ms | 1.00× | 161.4 MiB / 165.5 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a / n/a / n/a |
|  | bun | 5/5 | 660 / 691 ms | 0.69× | 187.8 MiB / 188.4 MiB | 0.86× | 87302 | n/a |
|  | pnpm | 5/5 | 1218 / 1259 ms | 0.37× | 1332.4 MiB / 1546.7 MiB | 0.12× | 99568 | n/a |
|  | pnpm13 | 5/5 | 649 / 712 ms | 0.70× | 1317.1 MiB / 1453.3 MiB | 0.12× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 1112 / 1123 ms | 0.41× | 1276.4 MiB / 1276.5 MiB | 0.13× | 86724 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 1077 / 1392 ms | 1.00× | 248.3 MiB / 250.9 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a / n/a / n/a |
|  | bun | 5/5 | 1303 / 1310 ms | 0.83× | 205.2 MiB / 205.7 MiB | 1.21× | 87302 | n/a |
|  | pnpm | 5/5 | 1245 / 1299 ms | 0.87× | 1325.7 MiB / 1608.4 MiB | 0.19× | 99568 | n/a |
|  | pnpm13 | 5/5 | 680 / 755 ms | 1.58× | 1431.8 MiB / 1537.9 MiB | 0.17× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 1241 / 1358 ms | 1.00× | 231.7 MiB / 233.6 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a / n/a / n/a |
|  | bun | 5/5 | 1339 / 1558 ms | 0.93× | 205.0 MiB / 205.6 MiB | 1.13× | 87310 | n/a |
|  | pnpm | 5/5 | 2354 / 2657 ms | 0.53× | 1121.5 MiB / 1279.9 MiB | 0.21× | 99568 | n/a |
|  | pnpm13 | 5/5 | 1727 / 1766 ms | 0.72× | 1242.0 MiB / 1294.1 MiB | 0.19× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 2747 / 2808 ms | 1.00× | 136.6 MiB / 137.3 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a / n/a / n/a |
|  | bun | 5/5 | 1536 / 1594 ms | 1.79× | 249.5 MiB / 261.2 MiB | 0.55× | 87312 | n/a |
|  | pnpm | 5/5 | 3721 / 3891 ms | 0.74× | 1155.6 MiB / 1198.8 MiB | 0.12× | 99568 | n/a |
|  | pnpm13 | 5/5 | 3621 / 3689 ms | 0.76× | 1184.1 MiB / 1225.7 MiB | 0.12× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 2028 / 2046 ms | 1.35× | 460.9 MiB / 495.6 MiB | 0.30× | 86376 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 258 / 267 ms | 1.00× | 71.0 MiB / 72.7 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a / n/a / n/a |
|  | bun | 5/5 | 594 / 600 ms | 0.43× | 26.9 MiB / 27.0 MiB | 2.64× | 87301 | n/a |
|  | pnpm | 5/5 | 922 / 1007 ms | 0.28× | 327.0 MiB / 332.9 MiB | 0.22× | 99568 | n/a |
|  | pnpm13 | 5/5 | 188 / 198 ms | 1.37× | 302.6 MiB / 310.0 MiB | 0.23× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 595 / 617 ms | 0.43× | 171.8 MiB / 183.8 MiB | 0.41× | 86376 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 9 / 9 ms | 1.00× | 18.2 MiB / 18.2 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a / n/a / n/a |
|  | bun | 5/5 | 24 / 24 ms | 0.38× | 25.0 MiB / 25.2 MiB | 0.73× | 87312 | n/a |
|  | pnpm | 5/5 | 15 / 16 ms | 0.60× | 44.0 MiB / 44.7 MiB | 0.41× | 99568 | n/a |
|  | pnpm13 | 5/5 | 2847 / 2869 ms | 0.00× | 629.0 MiB / 646.1 MiB | 0.03× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 9 / 9 ms | 1.00× | 25.4 MiB / 25.4 MiB | 0.72× | 86724 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 5 / 6 ms | 1.00× | 16.7 MiB / 16.7 MiB | 1.00× | 342 | n/a / n/a / n/a |
|  | lpm-stable | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a / n/a / n/a |
|  | bun | 5/5 | 24 / 27 ms | 0.21× | 25.1 MiB / 25.2 MiB | 0.67× | 87298 | n/a |
|  | pnpm | 5/5 | 13 / 17 ms | 0.38× | 44.2 MiB / 47.6 MiB | 0.38× | 99568 | n/a |
|  | pnpm13 | 5/5 | 177 / 191 ms | 0.03× | 315.0 MiB / 322.8 MiB | 0.05× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 8 / 11 ms | 0.63× | 25.4 MiB / 25.5 MiB | 0.66× | 86724 | n/a |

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
