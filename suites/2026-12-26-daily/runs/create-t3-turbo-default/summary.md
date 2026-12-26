# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Product security and release-age defaults. Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. Engine checks warning-only: LPM --no-engine-strict, pnpm engine-strict=false, npm npm_config_engine_strict=false. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Manager order: random per comparison group and reversed in the next sample, seed `2ce0ffb8ab92587e67b9afcbdb1cf58c` (shuffle-reverse-pairs-v1)
- Fixture SHA-256: `570e771d0a5d2a226c849049de578343f17b6091237dd817fe86a99cd412ad8d` (tree `0badfa22a9308afec78d347e23c3b557f1e19a0df2077c5f3c18ee3f18d5e2c7`)
- Workspace packages: 13 (apps/expo, apps/nextjs, apps/tanstack-start, packages/api, packages/auth, packages/db, packages/ui, packages/validators, tooling/eslint, tooling/github, tooling/prettier, tooling/tailwind, tooling/typescript)
- Stripped project install scripts: package.json:postinstall
- lpm: lpm 0.91.0-nightly.20261225.321.dd2c1a7 (`30c9572bce8503776055b60d5a4889526b4f7e5c723e0a895ad205e0ddb889dc`)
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
- Host: unknown, 15941.5 MiB RAM, linux-arm64, filesystem ext4
- Timing: scored wall/RSS samples omit timing instrumentation; separate LPM-only diagnostics use --timing with trace detail
- Scripts: install scripts disabled for every manager (LPM --policy=deny + staged project install lifecycle scripts stripped)

| Scenario | Manager | Successes / attempts | Wall median / p95 | LPM/manager wall | RSS median / p95 | LPM/manager RSS | node_modules entries (median) | LPM resolve / fetch / link median |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 3449 / 3551 ms | 1.00× | 266.1 MiB / 298.9 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 3356 / 5126 ms | 1.03× | 267.7 MiB / 292.5 MiB | 0.99× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 3040 / 3324 ms | 1.13× | 475.8 MiB / 486.2 MiB | 0.56× | 87310 | n/a |
|  | pnpm | 5/5 | 7007 / 7151 ms | 0.49× | 759.1 MiB / 810.9 MiB | 0.35× | 99503 | n/a |
|  | pnpm13 | 5/5 | 7518 / 108233 ms | 0.46× | 1316.4 MiB / 1390.2 MiB | 0.20× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 5/5 | 9504 / 10474 ms | 0.36× | 3496.9 MiB / 3565.9 MiB | 0.08× | 86361 | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 8758 / 9359 ms | 0.39× | 2546.6 MiB / 2603.3 MiB | 0.10× | 86619 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 376 / 379 ms | 1.00× | 115.1 MiB / 117.2 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 370 / 436 ms | 1.02× | 113.0 MiB / 115.5 MiB | 1.02× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 825 / 893 ms | 0.46× | 187.5 MiB / 187.8 MiB | 0.61× | 87311 | n/a |
|  | pnpm | 5/5 | 1559 / 1591 ms | 0.24× | 842.0 MiB / 970.8 MiB | 0.14× | 99503 | n/a |
|  | pnpm13 | 5/5 | 873 / 933 ms | 0.43× | 1266.0 MiB / 1574.1 MiB | 0.09× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 1714 / 1985 ms | 0.22× | 1689.2 MiB / 1699.3 MiB | 0.07× | 86619 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 770 / 840 ms | 1.00× | 153.3 MiB / 154.6 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 840 / 974 ms | 0.92× | 152.7 MiB / 190.7 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 1520 / 1559 ms | 0.51× | 205.7 MiB / 208.6 MiB | 0.75× | 87311 | n/a |
|  | pnpm | 5/5 | 1548 / 1577 ms | 0.50× | 865.1 MiB / 1053.8 MiB | 0.18× | 99503 | n/a |
|  | pnpm13 | 5/5 | 904 / 923 ms | 0.85× | 1136.0 MiB / 1254.7 MiB | 0.13× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 794 / 954 ms | 1.00× | 149.9 MiB / 179.6 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 823 / 862 ms | 0.96× | 153.9 MiB / 154.2 MiB | 0.97× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 1518 / 1658 ms | 0.52× | 204.5 MiB / 205.5 MiB | 0.73× | 87308 | n/a |
|  | pnpm | 5/5 | 2645 / 2724 ms | 0.30× | 674.1 MiB / 757.8 MiB | 0.22× | 99503 | n/a |
|  | pnpm13 | 5/5 | 2107 / 2180 ms | 0.38× | 1076.7 MiB / 1176.1 MiB | 0.14× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 2525 / 2679 ms | 1.00× | 163.7 MiB / 168.5 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 2504 / 2574 ms | 1.01× | 168.7 MiB / 189.0 MiB | 0.97× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 1990 / 2006 ms | 1.27× | 250.4 MiB / 282.4 MiB | 0.65× | 87317 | n/a |
|  | pnpm | 5/5 | 3800 / 3839 ms | 0.66× | 630.5 MiB / 660.3 MiB | 0.26× | 99503 | n/a |
|  | pnpm13 | 5/5 | 4198 / 4239 ms | 0.60× | 1142.4 MiB / 1193.8 MiB | 0.14× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 2561 / 2609 ms | 0.99× | 466.8 MiB / 514.8 MiB | 0.35× | 86310 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 194 / 201 ms | 1.00× | 73.5 MiB / 74.9 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 197 / 205 ms | 0.98× | 75.2 MiB / 78.1 MiB | 0.98× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 714 / 721 ms | 0.27× | 26.5 MiB / 26.8 MiB | 2.78× | 87306 | n/a |
|  | pnpm | 5/5 | 1142 / 1212 ms | 0.17× | 222.6 MiB / 230.6 MiB | 0.33× | 99503 | n/a |
|  | pnpm13 | 5/5 | 265 / 271 ms | 0.73× | 306.4 MiB / 312.5 MiB | 0.24× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 722 / 738 ms | 0.27× | 173.8 MiB / 187.8 MiB | 0.42× | 86310 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 13 / 13 ms | 1.00× | 18.2 MiB / 18.2 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 13 / 13 ms | 1.00× | 19.6 MiB / 19.7 MiB | 0.93× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 31 / 33 ms | 0.42× | 25.1 MiB / 25.1 MiB | 0.73× | 87305 | n/a |
|  | pnpm | 5/5 | 19 / 22 ms | 0.68× | 41.1 MiB / 42.9 MiB | 0.44× | 99503 | n/a |
|  | pnpm13 | 5/5 | 3203 / 3302 ms | 0.00× | 589.9 MiB / 598.2 MiB | 0.03× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 12 / 12 ms | 1.08× | 25.4 MiB / 25.5 MiB | 0.72× | 86619 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 8 / 8 ms | 1.00× | 16.7 MiB / 16.7 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 8 / 8 ms | 1.00× | 18.7 MiB / 18.8 MiB | 0.89× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 31 / 33 ms | 0.26× | 25.1 MiB / 25.2 MiB | 0.67× | 87315 | n/a |
|  | pnpm | 5/5 | 18 / 19 ms | 0.44× | 40.9 MiB / 41.3 MiB | 0.41× | 99503 | n/a |
|  | pnpm13 | 5/5 | 245 / 259 ms | 0.03× | 325.1 MiB / 329.1 MiB | 0.05× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 13 / 14 ms | 0.62× | 25.4 MiB / 25.5 MiB | 0.66× | 86619 | n/a |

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
