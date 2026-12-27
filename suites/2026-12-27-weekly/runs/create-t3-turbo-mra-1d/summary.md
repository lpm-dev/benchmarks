# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Explicit min-release-age override: 1d (86400s; LPM policy: strict). Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. Engine checks warning-only: LPM --no-engine-strict, pnpm engine-strict=false, npm npm_config_engine_strict=false. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Min release age: 1d (86400s; LPM policy: strict)
- Manager order: random per comparison group and reversed in the next sample, seed `a672b6a8e0775cdbf8533a88ce378972` (shuffle-reverse-pairs-v1)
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
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 2544 / 2808 ms | 1.00× | 281.1 MiB / 316.7 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 2841 / 3955 ms | 0.90× | 297.1 MiB / 304.9 MiB | 0.95× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 4593 / 4874 ms | 0.55× | 543.9 MiB / 586.5 MiB | 0.52× | 87304 | n/a |
|  | pnpm | 5/5 | 7019 / 7563 ms | 0.36× | 781.5 MiB / 872.5 MiB | 0.36× | 99574 | n/a |
|  | pnpm13 | 5/5 | 7710 / 8981 ms | 0.33× | 1522.8 MiB / 1546.0 MiB | 0.18× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 5/5 | 8000 / 8512 ms | 0.32× | 3904.4 MiB / 4087.1 MiB | 0.07× | 86432 | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 7375 / 7617 ms | 0.34× | 2578.4 MiB / 2607.4 MiB | 0.11× | 86690 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 316 / 327 ms | 1.00× | 148.3 MiB / 158.3 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 313 / 340 ms | 1.01× | 151.0 MiB / 151.7 MiB | 0.98× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 650 / 681 ms | 0.49× | 188.1 MiB / 188.3 MiB | 0.79× | 87311 | n/a |
|  | pnpm | 5/5 | 1187 / 1241 ms | 0.27× | 992.1 MiB / 1246.5 MiB | 0.15× | 99574 | n/a |
|  | pnpm13 | 5/5 | 615 / 629 ms | 0.51× | 1349.9 MiB / 1391.3 MiB | 0.11× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 1270 / 1400 ms | 0.25× | 1675.8 MiB / 1693.7 MiB | 0.09× | 86690 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 970 / 1454 ms | 1.00× | 227.9 MiB / 234.5 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 882 / 945 ms | 1.10× | 242.1 MiB / 245.0 MiB | 0.94× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 1230 / 1542 ms | 0.79× | 206.7 MiB / 209.2 MiB | 1.10× | 87304 | n/a |
|  | pnpm | 5/5 | 1189 / 1289 ms | 0.82× | 984.3 MiB / 1554.3 MiB | 0.23× | 99574 | n/a |
|  | pnpm13 | 5/5 | 625 / 636 ms | 1.55× | 1357.4 MiB / 1540.1 MiB | 0.17× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 1052 / 1129 ms | 1.00× | 210.7 MiB / 212.3 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 942 / 1071 ms | 1.12× | 212.4 MiB / 213.1 MiB | 0.99× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 1265 / 1321 ms | 0.83× | 207.0 MiB / 207.9 MiB | 1.02× | 87311 | n/a |
|  | pnpm | 5/5 | 2167 / 2329 ms | 0.49× | 785.6 MiB / 843.9 MiB | 0.27× | 99574 | n/a |
|  | pnpm13 | 5/5 | 1634 / 1863 ms | 0.64× | 1147.5 MiB / 1182.7 MiB | 0.18× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 1658 / 1722 ms | 1.00× | 131.6 MiB / 141.5 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 1739 / 1752 ms | 0.95× | 168.9 MiB / 175.8 MiB | 0.78× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 1472 / 1561 ms | 1.13× | 249.6 MiB / 259.5 MiB | 0.53× | 87319 | n/a |
|  | pnpm | 5/5 | 3234 / 3518 ms | 0.51× | 686.6 MiB / 734.4 MiB | 0.19× | 99574 | n/a |
|  | pnpm13 | 5/5 | 3455 / 3479 ms | 0.48× | 1179.2 MiB / 1275.6 MiB | 0.11× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 1981 / 2004 ms | 0.84× | 461.4 MiB / 478.7 MiB | 0.29× | 86381 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 104 / 106 ms | 1.00× | 63.9 MiB / 65.2 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 140 / 142 ms | 0.74× | 74.7 MiB / 76.5 MiB | 0.86× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 596 / 647 ms | 0.17× | 26.7 MiB / 26.9 MiB | 2.40× | 87315 | n/a |
|  | pnpm | 5/5 | 941 / 985 ms | 0.11× | 222.5 MiB / 224.5 MiB | 0.29× | 99574 | n/a |
|  | pnpm13 | 5/5 | 190 / 208 ms | 0.55× | 298.4 MiB / 310.0 MiB | 0.21× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 598 / 612 ms | 0.17× | 185.8 MiB / 195.8 MiB | 0.34× | 86381 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 10 / 10 ms | 1.00× | 19.3 MiB / 19.3 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 10 / 10 ms | 1.00× | 20.1 MiB / 20.3 MiB | 0.96× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 25 / 26 ms | 0.40× | 25.1 MiB / 25.2 MiB | 0.77× | 87304 | n/a |
|  | pnpm | 5/5 | 15 / 20 ms | 0.67× | 40.9 MiB / 44.1 MiB | 0.47× | 99574 | n/a |
|  | pnpm13 | 5/5 | 2375 / 2859 ms | 0.00× | 589.0 MiB / 614.4 MiB | 0.03× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 9 / 10 ms | 1.11× | 25.4 MiB / 25.5 MiB | 0.76× | 86690 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 7 / 7 ms | 1.00× | 18.5 MiB / 18.5 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 6 / 7 ms | 1.17× | 19.3 MiB / 19.3 MiB | 0.96× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 24 / 29 ms | 0.29× | 25.1 MiB / 25.2 MiB | 0.74× | 87314 | n/a |
|  | pnpm | 5/5 | 14 / 16 ms | 0.50× | 40.9 MiB / 42.1 MiB | 0.45× | 99574 | n/a |
|  | pnpm13 | 5/5 | 183 / 187 ms | 0.04× | 321.1 MiB / 326.8 MiB | 0.06× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 9 / 9 ms | 0.78× | 25.5 MiB / 25.5 MiB | 0.73× | 86690 | n/a |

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
