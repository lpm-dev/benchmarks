# Benchmarks dashboard

The page for `benchmarks.lpm.dev`: a static site built with Vite, React, TypeScript and Tailwind CSS v4. It isn't deployed yet and shows sample data.

```bash
npm install
npm run dev          # local server
npm test             # unit tests for the scales, versions and sample file
npm run build        # type-check, then write dist/
npm run sample-data  # rewrite public/data/dashboard.json
```

## Data

The page makes one request, for `/data/dashboard.json`. `src/lib/data.ts` defines its shape, which the real results have to follow too.

`scripts/generate-sample-data.mjs` writes the sample. Its last run comes from test runs on the `results` branch, so it needs that branch fetched. Earlier runs are invented, and so are the download sizes of npm, vlt and UPM. While the file says `"sample": true`, the footer shows a "Sample data" badge.

## Changing what it shows

- **Managers** (names, icons, and which are selected at first): `src/lib/catalog.ts`
- **"Explain" texts:** `src/lib/explainers.ts`
- **Colours and fonts:** `src/index.css`, with a light and a dark value for each colour, including the managers’
