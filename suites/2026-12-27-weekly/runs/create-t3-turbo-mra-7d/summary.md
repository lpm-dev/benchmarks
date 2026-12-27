# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Explicit min-release-age override: 7d (604800s; LPM policy: strict). Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. Engine checks warning-only: LPM --no-engine-strict, pnpm engine-strict=false, npm npm_config_engine_strict=false. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Min release age: 7d (604800s; LPM policy: strict)
- Manager order: random per comparison group and reversed in the next sample, seed `4aa88e7173a33a42bab27deab120b5fc` (shuffle-reverse-pairs-v1)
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
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 3441 / 4928 ms | 1.00× | 284.4 MiB / 298.0 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 3553 / 4483 ms | 0.97× | 297.6 MiB / 308.6 MiB | 0.96× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 4676 / 5176 ms | 0.74× | 533.7 MiB / 572.6 MiB | 0.53× | 87421 | n/a |
|  | pnpm | 5/5 | 8551 / 8646 ms | 0.40× | 871.2 MiB / 945.2 MiB | 0.33× | 99681 | n/a |
|  | pnpm13 | 5/5 | 9355 / 9834 ms | 0.37× | 1412.5 MiB / 1437.3 MiB | 0.20× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 5/5 | 8954 / 9146 ms | 0.38× | 3562.0 MiB / 3628.3 MiB | 0.08× | 86539 | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 7547 / 7909 ms | 0.46× | 2600.9 MiB / 2613.0 MiB | 0.11× | 86836 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 395 / 436 ms | 1.00× | 152.7 MiB / 154.9 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 417 / 433 ms | 0.95× | 152.3 MiB / 163.5 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 815 / 902 ms | 0.48× | 187.0 MiB / 188.6 MiB | 0.82× | 87418 | n/a |
|  | pnpm | 5/5 | 1640 / 2225 ms | 0.24× | 866.1 MiB / 1215.6 MiB | 0.18× | 99681 | n/a |
|  | pnpm13 | 5/5 | 966 / 1015 ms | 0.41× | 1389.8 MiB / 1689.0 MiB | 0.11× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 1564 / 1611 ms | 0.25× | 1693.8 MiB / 1695.7 MiB | 0.09× | 86836 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 1085 / 1319 ms | 1.00× | 250.2 MiB / 261.6 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1042 / 1295 ms | 1.04× | 240.1 MiB / 244.9 MiB | 1.04× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 1349 / 1441 ms | 0.80× | 207.2 MiB / 209.5 MiB | 1.21× | 87418 | n/a |
|  | pnpm | 5/5 | 1664 / 1706 ms | 0.65× | 903.8 MiB / 985.7 MiB | 0.28× | 99681 | n/a |
|  | pnpm13 | 5/5 | 952 / 998 ms | 1.14× | 1302.4 MiB / 1362.1 MiB | 0.19× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 1132 / 1446 ms | 1.00× | 215.7 MiB / 217.2 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1097 / 1127 ms | 1.03× | 216.2 MiB / 217.6 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 1432 / 1493 ms | 0.79× | 205.8 MiB / 206.7 MiB | 1.05× | 87414 | n/a |
|  | pnpm | 5/5 | 2424 / 2741 ms | 0.47× | 792.9 MiB / 848.8 MiB | 0.27× | 99681 | n/a |
|  | pnpm13 | 5/5 | 1857 / 2237 ms | 0.61× | 1233.5 MiB / 1304.1 MiB | 0.17× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 2114 / 2191 ms | 1.00× | 134.9 MiB / 145.4 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 2313 / 2769 ms | 0.91× | 164.5 MiB / 169.9 MiB | 0.82× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 1874 / 1906 ms | 1.13× | 284.4 MiB / 293.1 MiB | 0.47× | 87425 | n/a |
|  | pnpm | 5/5 | 4926 / 5139 ms | 0.43× | 690.9 MiB / 723.3 MiB | 0.20× | 99681 | n/a |
|  | pnpm13 | 5/5 | 5183 / 5746 ms | 0.41× | 1251.2 MiB / 1278.2 MiB | 0.11× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 2417 / 2452 ms | 0.87× | 472.4 MiB / 491.4 MiB | 0.29× | 86488 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 141 / 147 ms | 1.00× | 63.1 MiB / 64.6 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 205 / 225 ms | 0.69× | 72.9 MiB / 75.3 MiB | 0.87× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 704 / 733 ms | 0.20× | 26.4 MiB / 26.6 MiB | 2.39× | 87423 | n/a |
|  | pnpm | 5/5 | 1189 / 1238 ms | 0.12× | 220.6 MiB / 226.6 MiB | 0.29× | 99681 | n/a |
|  | pnpm13 | 5/5 | 246 / 258 ms | 0.57× | 302.3 MiB / 308.4 MiB | 0.21× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 720 / 738 ms | 0.20× | 181.7 MiB / 189.9 MiB | 0.35× | 86488 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 14 / 16 ms | 1.00× | 19.3 MiB / 19.3 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 14 / 14 ms | 1.00× | 20.3 MiB / 20.3 MiB | 0.95× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 33 / 39 ms | 0.42× | 25.1 MiB / 25.2 MiB | 0.77× | 87417 | n/a |
|  | pnpm | 5/5 | 19 / 21 ms | 0.74× | 40.9 MiB / 42.3 MiB | 0.47× | 99681 | n/a |
|  | pnpm13 | 5/5 | 3216 / 3330 ms | 0.00× | 608.7 MiB / 649.6 MiB | 0.03× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 12 / 13 ms | 1.17× | 25.3 MiB / 25.5 MiB | 0.76× | 86836 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 10 / 11 ms | 1.00× | 18.5 MiB / 18.5 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 9 / 10 ms | 1.11× | 19.3 MiB / 19.4 MiB | 0.96× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 33 / 33 ms | 0.30× | 24.9 MiB / 25.2 MiB | 0.74× | 87415 | n/a |
|  | pnpm | 5/5 | 19 / 20 ms | 0.53× | 40.8 MiB / 40.9 MiB | 0.45× | 99681 | n/a |
|  | pnpm13 | 5/5 | 245 / 253 ms | 0.04× | 313.0 MiB / 322.8 MiB | 0.06× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 11 / 13 ms | 0.91× | 25.4 MiB / 25.5 MiB | 0.73× | 86836 | n/a |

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
