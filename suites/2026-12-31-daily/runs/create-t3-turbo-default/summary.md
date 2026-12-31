# Install benchmark

- Attempts per manager/state: 5
- Wall-time, RSS, and node_modules entry statistics include successful installs only. Success counts appear for every manager/state.
- Statistics: Median averages the two middle samples for even counts. p95 uses nearest rank; with 10 samples it is the maximum.
- Policy: Product security and release-age defaults. Lifecycle scripts disabled. Direct npm registry. Yarn node-modules linker. pnpm runs the selected binary (manage-package-manager-versions=false). pnpm13 uses global virtual store (virtual-store-type=global). aube trust policy override: off. LPM firewall override: off. Engine checks warning-only: LPM --no-engine-strict, pnpm engine-strict=false, npm npm_config_engine_strict=false. lpm-stable benchmarks the latest stable LPM release alongside lpm (nightly).
- Manager order: random per comparison group and reversed in the next sample, seed `68d65ea6354b56dc7d37d3bf1a2c522a` (shuffle-reverse-pairs-v1)
- Fixture SHA-256: `570e771d0a5d2a226c849049de578343f17b6091237dd817fe86a99cd412ad8d` (tree `0badfa22a9308afec78d347e23c3b557f1e19a0df2077c5f3c18ee3f18d5e2c7`)
- Workspace packages: 13 (apps/expo, apps/nextjs, apps/tanstack-start, packages/api, packages/auth, packages/db, packages/ui, packages/validators, tooling/eslint, tooling/github, tooling/prettier, tooling/tailwind, tooling/typescript)
- Stripped project install scripts: package.json:postinstall
- lpm: lpm 0.92.0-nightly.20261230.330.90d1e1a (`4f2b86e140f614030f7e4096f4ad951328e2f951138dd6b38d97e8b3306a45f2`)
- lpm-stable: lpm 0.91.0 (`a42fe02b72dcc0acc702946fdca174a2128c5b2a2c80f2025da0bdf73d800485`)
- bun: 1.5.0 (`7f88e16aa5cf5a683d25b6896d10f1c9bd3d3c060055f668c309904da4d04a29`)
- pnpm: 12.31.0 (`aa00bf6bf915f96dcfa1569cbb91f0e4c36eccc68aa3e53b903bf77d20c992ce`)
- pnpm13: 13.0.0-alpha.1 (`70cc58274ce04eeed9ca7f827fc69cbbeb4c00756a69aeb72d84b80d16e0404d`)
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
| First install, ever<br><sub>no cache · no lockfile · no node_modules</sub> | lpm | 5/5 | 3321 / 3512 ms | 1.00× | 300.4 MiB / 311.9 MiB | 1.00× | 98599 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 3204 / 3242 ms | 1.04× | 286.0 MiB / 314.9 MiB | 1.05× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 2837 / 3185 ms | 1.17× | 441.0 MiB / 513.9 MiB | 0.68× | 87476 | n/a |
|  | pnpm | 5/5 | 6307 / 6731 ms | 0.53× | 765.4 MiB / 838.5 MiB | 0.39× | 99764 | n/a |
|  | pnpm13 | 5/5 | 6908 / 7594 ms | 0.48× | 700.6 MiB / 762.6 MiB | 0.43× | 1551 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 5/5 | 9418 / 10248 ms | 0.35× | 3929.3 MiB / 3995.9 MiB | 0.08× | 86597 | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 7781 / 9867 ms | 0.43× | 2564.9 MiB / 2627.3 MiB | 0.12× | 86855 | n/a |
| Fresh checkout, warm cache<br><sub>no lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 1082 / 1228 ms | 1.00× | 95.6 MiB / 99.0 MiB | 1.00× | 98599 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 360 / 373 ms | 3.01× | 116.1 MiB / 125.3 MiB | 0.82× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 810 / 824 ms | 1.34× | 188.1 MiB / 188.6 MiB | 0.51× | 87472 | n/a |
|  | pnpm | 5/5 | 1595 / 1624 ms | 0.68× | 800.9 MiB / 981.9 MiB | 0.12× | 99764 | n/a |
|  | pnpm13 | 5/5 | 764 / 785 ms | 1.42× | 705.2 MiB / 734.7 MiB | 0.14× | 1551 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 1610 / 1820 ms | 0.67× | 1681.6 MiB / 1699.6 MiB | 0.06× | 86855 | n/a |
| Cache two hours old<br><sub>no lockfile · warm cache written --stale-age-secs ago, by each manager’s own clocks · no node_modules</sub> | lpm | 5/5 | 1398 / 1515 ms | 1.00× | 242.7 MiB / 244.1 MiB | 1.00× | 98599 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 714 / 780 ms | 1.96× | 150.4 MiB / 154.2 MiB | 1.61× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 1357 / 1424 ms | 1.03× | 207.3 MiB / 207.9 MiB | 1.17× | 87476 | n/a |
|  | pnpm | 5/5 | 1562 / 1647 ms | 0.90× | 805.0 MiB / 882.0 MiB | 0.30× | 99764 | n/a |
|  | pnpm13 | 5/5 | 769 / 846 ms | 1.82× | 790.5 MiB / 855.9 MiB | 0.31× | 1551 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| Expired metadata, warm store<br><sub>no lockfile · registry metadata expired by each manager’s own clock · warm package store · no node_modules</sub> | lpm | 5/5 | 1428 / 1498 ms | 1.00× | 230.6 MiB / 241.5 MiB | 1.00× | 98599 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 689 / 843 ms | 2.07× | 153.0 MiB / 155.9 MiB | 1.51× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 1359 / 1368 ms | 1.05× | 206.0 MiB / 206.7 MiB | 1.12× | 87474 | n/a |
|  | pnpm | 5/5 | 2300 / 2499 ms | 0.62× | 737.1 MiB / 797.6 MiB | 0.31× | 99764 | n/a |
|  | pnpm13 | 5/5 | 1586 / 1697 ms | 0.90× | 677.4 MiB / 756.0 MiB | 0.34× | 1551 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | unsupported | n/a | n/a | n/a | n/a | n/a | n/a |
| CI without a cache<br><sub>lockfile · cold dependency cache · no node_modules</sub> | lpm | 5/5 | 2418 / 2439 ms | 1.00× | 269.2 MiB / 302.5 MiB | 1.00× | 98599 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 2361 / 2419 ms | 1.02× | 169.6 MiB / 181.5 MiB | 1.59× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 1906 / 1920 ms | 1.27× | 255.8 MiB / 281.5 MiB | 1.05× | 87483 | n/a |
|  | pnpm | 5/5 | 3654 / 3773 ms | 0.66× | 629.4 MiB / 695.9 MiB | 0.43× | 99764 | n/a |
|  | pnpm13 | 5/5 | 3579 / 3668 ms | 0.68× | 638.4 MiB / 654.0 MiB | 0.42× | 1551 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 2392 / 2466 ms | 1.01× | 488.6 MiB / 506.0 MiB | 0.55× | 86546 | n/a |
| CI with a warm cache<br><sub>lockfile · warm dependency cache · no node_modules</sub> | lpm | 5/5 | 915 / 941 ms | 1.00× | 75.5 MiB / 76.4 MiB | 1.00× | 98599 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 193 / 201 ms | 4.74× | 75.4 MiB / 76.2 MiB | 1.00× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 716 / 733 ms | 1.28× | 26.5 MiB / 26.7 MiB | 2.85× | 87478 | n/a |
|  | pnpm | 5/5 | 1164 / 1186 ms | 0.79× | 222.6 MiB / 226.7 MiB | 0.34× | 99764 | n/a |
|  | pnpm13 | 5/5 | 221 / 231 ms | 4.14× | 211.9 MiB / 215.9 MiB | 0.36× | 1551 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 729 / 750 ms | 1.26× | 176.9 MiB / 185.2 MiB | 0.43× | 86546 | n/a |
| node_modules there, cache gone<br><sub>lockfile · node_modules present · cold dependency cache</sub> | lpm | 5/5 | 9 / 9 ms | 1.00× | 17.6 MiB / 17.7 MiB | 1.00× | 98599 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 13 / 13 ms | 0.69× | 19.7 MiB / 19.7 MiB | 0.89× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 30 / 31 ms | 0.30× | 24.9 MiB / 25.2 MiB | 0.71× | 87477 | n/a |
|  | pnpm | 5/5 | 19 / 23 ms | 0.47× | 41.4 MiB / 46.1 MiB | 0.43× | 99764 | n/a |
|  | pnpm13 | 5/5 | 2773 / 2834 ms | 0.00× | 392.6 MiB / 399.5 MiB | 0.04× | 1551 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 11 / 12 ms | 0.82× | 25.4 MiB / 27.4 MiB | 0.69× | 86855 | n/a |
| Everything already up to date<br><sub>lockfile · warm dependency cache · node_modules present</sub> | lpm | 5/5 | 10 / 10 ms | 1.00× | 17.7 MiB / 17.8 MiB | 1.00× | 98599 | n/a / n/a / n/a |
|  | lpm-stable | 5/5 | 8 / 8 ms | 1.25× | 18.8 MiB / 18.8 MiB | 0.94× | 344 | n/a / n/a / n/a |
|  | bun | 5/5 | 30 / 33 ms | 0.33× | 25.1 MiB / 25.1 MiB | 0.71× | 87475 | n/a |
|  | pnpm | 5/5 | 18 / 21 ms | 0.56× | 41.0 MiB / 43.3 MiB | 0.43× | 99764 | n/a |
|  | pnpm13 | 5/5 | 238 / 245 ms | 0.04× | 219.1 MiB / 223.1 MiB | 0.08× | 1551 | n/a |
|  | npm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | nub | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | deno | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | vlt | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | upm | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | yarn | 0/5 | n/a | n/a | n/a | n/a | n/a | n/a |
|  | aube | 5/5 | 12 / 13 ms | 0.83× | 25.4 MiB / 25.4 MiB | 0.70× | 86855 | n/a |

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
