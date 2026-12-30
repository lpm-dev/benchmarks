# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Product security and release-age defaults. Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. Engine checks warning-only: LPM --no-engine-strict, pnpm engine-strict=false, npm npm_config_engine_strict=false. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Manager order: random per comparison group and reversed in the next sample, seed `5672799169d28685074cc27abe47e42a` (shuffle-reverse-pairs-v1)
- Fixture SHA-256: `570e771d0a5d2a226c849049de578343f17b6091237dd817fe86a99cd412ad8d` (tree `0badfa22a9308afec78d347e23c3b557f1e19a0df2077c5f3c18ee3f18d5e2c7`)
- Workspace packages: 13 (apps/expo, apps/nextjs, apps/tanstack-start, packages/api, packages/auth, packages/db, packages/ui, packages/validators, tooling/eslint, tooling/github, tooling/prettier, tooling/tailwind, tooling/typescript)
- Stripped project install scripts: package.json:postinstall
- lpm: lpm 0.92.0-nightly.20261230.330.90d1e1a (`4f2b86e140f614030f7e4096f4ad951328e2f951138dd6b38d97e8b3306a45f2`)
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
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 3101 / 3463 ms | 1.00× | 301.4 MiB / 326.2 MiB | 1.00× | 98599 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 3185 / 3678 ms | 0.97× | 277.4 MiB / 289.1 MiB | 1.09× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 2912 / 3829 ms | 1.06× | 459.2 MiB / 500.1 MiB | 0.66× | 87469 | n/a |
|  | pnpm | 5/5 | 6407 / 6909 ms | 0.48× | 778.1 MiB / 781.1 MiB | 0.39× | 99775 | n/a |
|  | pnpm13 | 5/5 | 7036 / 7242 ms | 0.44× | 1298.0 MiB / 1522.7 MiB | 0.23× | 1551 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 5/5 | 9757 / 10503 ms | 0.32× | 3950.3 MiB / 4031.6 MiB | 0.08× | 86608 | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 7934 / 8600 ms | 0.39× | 2566.4 MiB / 2593.9 MiB | 0.12× | 86866 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 1064 / 1181 ms | 1.00× | 91.4 MiB / 94.7 MiB | 1.00× | 98599 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 365 / 464 ms | 2.92× | 113.9 MiB / 115.7 MiB | 0.80× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 809 / 979 ms | 1.32× | 187.1 MiB / 188.3 MiB | 0.49× | 87480 | n/a |
|  | pnpm | 5/5 | 1539 / 1659 ms | 0.69× | 1034.3 MiB / 1151.0 MiB | 0.09× | 99775 | n/a |
|  | pnpm13 | 5/5 | 855 / 1364 ms | 1.24× | 1162.7 MiB / 1368.3 MiB | 0.08× | 1551 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 1620 / 1801 ms | 0.66× | 1677.5 MiB / 1699.5 MiB | 0.05× | 86866 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 1474 / 1493 ms | 1.00× | 232.6 MiB / 255.4 MiB | 1.00× | 98599 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 761 / 1496 ms | 1.94× | 153.0 MiB / 156.6 MiB | 1.52× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 1376 / 1443 ms | 1.07× | 204.8 MiB / 206.3 MiB | 1.14× | 87471 | n/a |
|  | pnpm | 5/5 | 1551 / 1821 ms | 0.95× | 874.9 MiB / 1102.1 MiB | 0.27× | 99775 | n/a |
|  | pnpm13 | 5/5 | 874 / 1511 ms | 1.69× | 1216.1 MiB / 1946.2 MiB | 0.19× | 1551 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 1496 / 1543 ms | 1.00× | 239.2 MiB / 244.1 MiB | 1.00× | 98599 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 753 / 857 ms | 1.99× | 151.1 MiB / 154.1 MiB | 1.58× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 1399 / 1463 ms | 1.07× | 205.8 MiB / 207.9 MiB | 1.16× | 87479 | n/a |
|  | pnpm | 5/5 | 2428 / 2879 ms | 0.62× | 711.6 MiB / 819.3 MiB | 0.34× | 99775 | n/a |
|  | pnpm13 | 5/5 | 1754 / 1856 ms | 0.85× | 1050.6 MiB / 1226.0 MiB | 0.23× | 1551 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 2424 / 3135 ms | 1.00× | 270.3 MiB / 276.7 MiB | 1.00× | 98599 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 2384 / 2449 ms | 1.02× | 162.1 MiB / 171.8 MiB | 1.67× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 1929 / 2129 ms | 1.26× | 253.1 MiB / 294.4 MiB | 1.07× | 87484 | n/a |
|  | pnpm | 5/5 | 3906 / 4132 ms | 0.62× | 668.9 MiB / 681.0 MiB | 0.40× | 99775 | n/a |
|  | pnpm13 | 5/5 | 4020 / 4180 ms | 0.60× | 1117.9 MiB / 1140.1 MiB | 0.24× | 1551 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 2502 / 3183 ms | 0.97× | 457.4 MiB / 476.9 MiB | 0.59× | 86557 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 907 / 945 ms | 1.00× | 76.8 MiB / 78.2 MiB | 1.00× | 98599 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 190 / 200 ms | 4.77× | 75.7 MiB / 77.4 MiB | 1.01× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 707 / 746 ms | 1.28× | 26.6 MiB / 26.9 MiB | 2.88× | 87480 | n/a |
|  | pnpm | 5/5 | 1178 / 1190 ms | 0.77× | 222.3 MiB / 224.5 MiB | 0.35× | 99775 | n/a |
|  | pnpm13 | 5/5 | 254 / 267 ms | 3.57× | 304.1 MiB / 305.3 MiB | 0.25× | 1551 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 719 / 864 ms | 1.26× | 175.2 MiB / 181.2 MiB | 0.44× | 86557 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 10 / 11 ms | 1.00× | 17.7 MiB / 17.7 MiB | 1.00× | 98599 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 13 / 56 ms | 0.77× | 19.6 MiB / 19.7 MiB | 0.91× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 32 / 34 ms | 0.31× | 24.9 MiB / 25.1 MiB | 0.71× | 87468 | n/a |
|  | pnpm | 5/5 | 19 / 24 ms | 0.53× | 41.1 MiB / 41.3 MiB | 0.43× | 99775 | n/a |
|  | pnpm13 | 5/5 | 3072 / 4375 ms | 0.00× | 602.0 MiB / 615.9 MiB | 0.03× | 1551 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 12 / 13 ms | 0.83× | 25.4 MiB / 25.4 MiB | 0.70× | 86866 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 10 / 10 ms | 1.00× | 17.7 MiB / 17.7 MiB | 1.00× | 98599 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 9 / 50 ms | 1.11× | 18.7 MiB / 18.8 MiB | 0.95× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 31 / 32 ms | 0.32× | 25.1 MiB / 25.1 MiB | 0.71× | 87472 | n/a |
|  | pnpm | 5/5 | 23 / 69 ms | 0.43× | 43.9 MiB / 44.8 MiB | 0.40× | 99775 | n/a |
|  | pnpm13 | 5/5 | 250 / 335 ms | 0.04× | 318.5 MiB / 341.0 MiB | 0.06× | 1551 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 13 / 33 ms | 0.77× | 25.2 MiB / 25.3 MiB | 0.70× | 86866 | n/a |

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
