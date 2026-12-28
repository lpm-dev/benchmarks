# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Product security and release-age defaults. Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. Engine checks warning-only: LPM --no-engine-strict, pnpm engine-strict=false, npm npm_config_engine_strict=false. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Manager order: random per comparison group and reversed in the next sample, seed `5b4c2b431a2370769fa361d7b72799de` (shuffle-reverse-pairs-v1)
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
- vlt: 1.10.1 (`d7af940e3d1cb87fb6843b21220e6d5e8243a752c6c1f07176c88c3912f11b35`)
- upm: 1.5.1 (`99f34e8e9ef7cde27d7c82fd7f741f91856f92e0a6b576cfd764ede56d9c6dea`)
- yarn: 6.0.0-rc.25 (`2721bdc55d46879c2d691655f703a6de41067430351c592c3ae59c8ec0e6c6d8`)
- aube: 2.14.0 linux-arm64 (2026-12-27) (`8a55c458cbd12078bb000cb078ba936a9b47d18a05f5053b0f4272efcfdee328`)
- Host: unknown, 15941.5 MiB RAM, linux-arm64, filesystem ext4
- Timing: scored wall/RSS samples omit timing instrumentation; separate LPM-only diagnostics use --timing with trace detail
- Scripts: install scripts disabled for every manager (LPM --policy=deny + staged project install lifecycle scripts stripped)

| Scenario | Manager | Successes / attempts | Wall median / p95 | LPM/manager wall | RSS median / p95 | LPM/manager RSS | node_modules entries (median) | LPM resolve / fetch / link median |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 2928 / 3122 ms | 1.00× | 254.4 MiB / 262.6 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 3118 / 3186 ms | 0.94× | 276.6 MiB / 333.0 MiB | 0.92× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 2754 / 3011 ms | 1.06× | 427.5 MiB / 495.0 MiB | 0.60× | 87306 | n/a |
|  | pnpm | 5/5 | 5904 / 8534 ms | 0.50× | 752.0 MiB / 806.6 MiB | 0.34× | 99575 | n/a |
|  | pnpm13 | 5/5 | 6466 / 6713 ms | 0.45× | 1322.9 MiB / 1503.4 MiB | 0.19× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 5/5 | 9378 / 10915 ms | 0.31× | 3958.3 MiB / 4026.4 MiB | 0.06× | 86433 | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 6870 / 7823 ms | 0.43× | 1961.1 MiB / 2006.2 MiB | 0.13× | 86691 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 319 / 321 ms | 1.00× | 117.1 MiB / 119.5 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 337 / 372 ms | 0.95× | 113.8 MiB / 120.1 MiB | 1.03× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 796 / 841 ms | 0.40× | 187.2 MiB / 187.7 MiB | 0.63× | 87316 | n/a |
|  | pnpm | 5/5 | 1434 / 1541 ms | 0.22× | 843.5 MiB / 883.1 MiB | 0.14× | 99575 | n/a |
|  | pnpm13 | 5/5 | 778 / 846 ms | 0.41× | 1226.8 MiB / 1442.0 MiB | 0.10× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 1344 / 1357 ms | 0.24× | 1280.5 MiB / 1326.6 MiB | 0.09× | 86691 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 799 / 892 ms | 1.00× | 147.5 MiB / 150.3 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 718 / 729 ms | 1.11× | 154.4 MiB / 155.0 MiB | 0.95× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 1333 / 1380 ms | 0.60× | 205.7 MiB / 207.3 MiB | 0.72× | 87312 | n/a |
|  | pnpm | 5/5 | 1481 / 1494 ms | 0.54× | 851.2 MiB / 946.8 MiB | 0.17× | 99575 | n/a |
|  | pnpm13 | 5/5 | 792 / 820 ms | 1.01× | 1208.5 MiB / 1226.8 MiB | 0.12× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 783 / 992 ms | 1.00× | 148.0 MiB / 150.8 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 669 / 707 ms | 1.17× | 152.5 MiB / 154.7 MiB | 0.97× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 1383 / 1465 ms | 0.57× | 204.1 MiB / 207.8 MiB | 0.72× | 87312 | n/a |
|  | pnpm | 5/5 | 2301 / 2515 ms | 0.34× | 687.1 MiB / 792.4 MiB | 0.22× | 99575 | n/a |
|  | pnpm13 | 5/5 | 1702 / 1887 ms | 0.46× | 995.0 MiB / 1138.7 MiB | 0.15× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 2118 / 2168 ms | 1.00× | 135.8 MiB / 143.1 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 2248 / 2307 ms | 0.94× | 164.4 MiB / 176.3 MiB | 0.83× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 1833 / 1918 ms | 1.16× | 266.9 MiB / 280.3 MiB | 0.51× | 87319 | n/a |
|  | pnpm | 5/5 | 3431 / 3510 ms | 0.62× | 630.3 MiB / 653.2 MiB | 0.22× | 99575 | n/a |
|  | pnpm13 | 5/5 | 3587 / 3652 ms | 0.59× | 1079.2 MiB / 1127.5 MiB | 0.13× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 2345 / 2447 ms | 0.90× | 473.2 MiB / 498.0 MiB | 0.29× | 86382 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 136 / 146 ms | 1.00× | 62.2 MiB / 63.6 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 181 / 186 ms | 0.75× | 74.1 MiB / 78.3 MiB | 0.84× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 689 / 725 ms | 0.20× | 26.5 MiB / 26.9 MiB | 2.35× | 87314 | n/a |
|  | pnpm | 5/5 | 1128 / 1178 ms | 0.12× | 224.6 MiB / 228.5 MiB | 0.28× | 99575 | n/a |
|  | pnpm13 | 5/5 | 234 / 256 ms | 0.58× | 296.4 MiB / 316.2 MiB | 0.21× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 691 / 721 ms | 0.20× | 183.2 MiB / 185.1 MiB | 0.34× | 86382 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 13 / 13 ms | 1.00× | 18.7 MiB / 18.7 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 13 / 13 ms | 1.00× | 19.6 MiB / 19.7 MiB | 0.95× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 30 / 32 ms | 0.43× | 24.9 MiB / 24.9 MiB | 0.75× | 87309 | n/a |
|  | pnpm | 5/5 | 18 / 19 ms | 0.72× | 40.9 MiB / 41.3 MiB | 0.46× | 99575 | n/a |
|  | pnpm13 | 5/5 | 2929 / 3118 ms | 0.00× | 585.0 MiB / 593.6 MiB | 0.03× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 11 / 12 ms | 1.18× | 25.4 MiB / 25.4 MiB | 0.74× | 86691 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 8 / 9 ms | 1.00× | 17.9 MiB / 17.9 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 8 / 8 ms | 1.00× | 18.8 MiB / 18.8 MiB | 0.95× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 30 / 31 ms | 0.27× | 25.1 MiB / 25.1 MiB | 0.71× | 87318 | n/a |
|  | pnpm | 5/5 | 17 / 19 ms | 0.47× | 40.9 MiB / 43.0 MiB | 0.44× | 99575 | n/a |
|  | pnpm13 | 5/5 | 232 / 234 ms | 0.03× | 318.7 MiB / 328.9 MiB | 0.06× | 1549 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 12 / 13 ms | 0.67× | 25.4 MiB / 25.4 MiB | 0.71× | 86691 | n/a |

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
