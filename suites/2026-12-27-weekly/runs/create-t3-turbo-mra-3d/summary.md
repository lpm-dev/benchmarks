# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Explicit min-release-age override: 3d (259200s; LPM policy: strict). Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. Engine checks warning-only: LPM --no-engine-strict, pnpm engine-strict=false, npm npm_config_engine_strict=false. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Min release age: 3d (259200s; LPM policy: strict)
- Manager order: random per comparison group and reversed in the next sample, seed `eea4855128fb6c438c7c2b956105c7a5` (shuffle-reverse-pairs-v1)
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
- upm: 1.5.1 (`99f34e8e9ef7cde27d7c82fd7f741f91856f92e0a6b576cfd764ede56d9c6dea`)
- yarn: 6.0.0-rc.25 (`2721bdc55d46879c2d691655f703a6de41067430351c592c3ae59c8ec0e6c6d8`)
- aube: 2.13.0 linux-arm64 (2026-12-20) (`7b32fe235e7ba2201765c779d4d9c7a5cb7442378250dd29f44279d56d54680c`)
- Host: unknown, 15941.5 MiB RAM, linux-arm64, filesystem ext4
- Timing: scored wall/RSS samples omit timing instrumentation; separate LPM-only diagnostics use --timing with trace detail
- Scripts: install scripts disabled for every manager (LPM --policy=deny + staged project install lifecycle scripts stripped)

| Scenario | Manager | Successes / attempts | Wall median / p95 | LPM/manager wall | RSS median / p95 | LPM/manager RSS | node_modules entries (median) | LPM resolve / fetch / link median |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 3261 / 3827 ms | 1.00× | 281.2 MiB / 308.9 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 3388 / 4004 ms | 0.96× | 304.1 MiB / 306.4 MiB | 0.92× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 4949 / 5186 ms | 0.66× | 566.8 MiB / 596.1 MiB | 0.50× | 87244 | n/a |
|  | pnpm | 5/5 | 7818 / 8261 ms | 0.42× | 830.5 MiB / 859.3 MiB | 0.34× | 99503 | n/a |
|  | pnpm13 | 5/5 | 8654 / 8957 ms | 0.38× | 1483.9 MiB / 1590.2 MiB | 0.19× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 5/5 | 8252 / 9709 ms | 0.40× | 3569.7 MiB / 3687.0 MiB | 0.08× | 86361 | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 7463 / 7864 ms | 0.44× | 2591.5 MiB / 2607.7 MiB | 0.11× | 86619 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 393 / 405 ms | 1.00× | 151.6 MiB / 153.1 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 405 / 431 ms | 0.97× | 150.8 MiB / 159.4 MiB | 1.01× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 780 / 795 ms | 0.50× | 187.1 MiB / 188.6 MiB | 0.81× | 87234 | n/a |
|  | pnpm | 5/5 | 1526 / 1563 ms | 0.26× | 856.7 MiB / 959.1 MiB | 0.18× | 99503 | n/a |
|  | pnpm13 | 5/5 | 850 / 879 ms | 0.46× | 1207.7 MiB / 1378.1 MiB | 0.13× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 1541 / 1600 ms | 0.26× | 1683.6 MiB / 1689.7 MiB | 0.09× | 86619 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 1015 / 1341 ms | 1.00× | 227.7 MiB / 245.1 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 969 / 1033 ms | 1.05× | 240.7 MiB / 248.1 MiB | 0.95× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 1276 / 1430 ms | 0.80× | 204.9 MiB / 208.5 MiB | 1.11× | 87242 | n/a |
|  | pnpm | 5/5 | 1551 / 1574 ms | 0.65× | 874.4 MiB / 1223.8 MiB | 0.26× | 99503 | n/a |
|  | pnpm13 | 5/5 | 850 / 882 ms | 1.19× | 1229.6 MiB / 1357.1 MiB | 0.19× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 1180 / 1212 ms | 1.00× | 211.7 MiB / 212.4 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1023 / 1050 ms | 1.15× | 213.5 MiB / 216.3 MiB | 0.99× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 1341 / 1467 ms | 0.88× | 206.3 MiB / 206.9 MiB | 1.03× | 87237 | n/a |
|  | pnpm | 5/5 | 2442 / 2539 ms | 0.48× | 782.3 MiB / 1466.6 MiB | 0.27× | 99503 | n/a |
|  | pnpm13 | 5/5 | 1750 / 1857 ms | 0.67× | 1102.7 MiB / 1136.4 MiB | 0.19× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 2104 / 2198 ms | 1.00× | 134.6 MiB / 149.4 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 2237 / 2384 ms | 0.94× | 168.3 MiB / 180.3 MiB | 0.80× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 1855 / 1896 ms | 1.13× | 270.8 MiB / 279.2 MiB | 0.50× | 87245 | n/a |
|  | pnpm | 5/5 | 4253 / 4437 ms | 0.49× | 700.1 MiB / 740.7 MiB | 0.19× | 99503 | n/a |
|  | pnpm13 | 5/5 | 4564 / 4757 ms | 0.46× | 1201.6 MiB / 1225.9 MiB | 0.11× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 2392 / 2397 ms | 0.88× | 466.4 MiB / 486.4 MiB | 0.29× | 86310 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 135 / 140 ms | 1.00× | 64.9 MiB / 66.0 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 192 / 205 ms | 0.70× | 74.7 MiB / 77.6 MiB | 0.87× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 686 / 713 ms | 0.20× | 26.6 MiB / 27.0 MiB | 2.44× | 87237 | n/a |
|  | pnpm | 5/5 | 1134 / 1166 ms | 0.12× | 222.4 MiB / 222.7 MiB | 0.29× | 99503 | n/a |
|  | pnpm13 | 5/5 | 246 / 257 ms | 0.55× | 316.3 MiB / 320.5 MiB | 0.21× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 731 / 751 ms | 0.18× | 173.7 MiB / 188.0 MiB | 0.37× | 86310 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 13 / 14 ms | 1.00× | 19.3 MiB / 19.3 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 13 / 13 ms | 1.00× | 20.1 MiB / 20.3 MiB | 0.96× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 30 / 33 ms | 0.43× | 25.1 MiB / 25.2 MiB | 0.77× | 87244 | n/a |
|  | pnpm | 5/5 | 17 / 24 ms | 0.76× | 40.8 MiB / 44.2 MiB | 0.47× | 99503 | n/a |
|  | pnpm13 | 5/5 | 2992 / 3097 ms | 0.00× | 587.4 MiB / 605.1 MiB | 0.03× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 12 / 12 ms | 1.08× | 25.5 MiB / 25.6 MiB | 0.76× | 86619 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 8 / 9 ms | 1.00× | 18.5 MiB / 18.5 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 8 / 8 ms | 1.00× | 19.4 MiB / 19.4 MiB | 0.96× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 30 / 32 ms | 0.27× | 25.1 MiB / 25.2 MiB | 0.74× | 87242 | n/a |
|  | pnpm | 5/5 | 18 / 19 ms | 0.44× | 41.2 MiB / 42.8 MiB | 0.45× | 99503 | n/a |
|  | pnpm13 | 5/5 | 230 / 280 ms | 0.03× | 312.9 MiB / 332.8 MiB | 0.06× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 11 / 12 ms | 0.73× | 25.4 MiB / 25.6 MiB | 0.73× | 86619 | n/a |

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
