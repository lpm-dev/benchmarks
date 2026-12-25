export const formatMs = (value: number) =>
  value < 1000 ? `${Math.round(value)} ms` : `${(value / 1000).toFixed(value < 10_000 ? 2 : 1)} s`;

export const formatMsTick = (value: number) =>
  value < 1000 ? `${Number(value.toFixed(1))} ms` : `${Number((value / 1000).toFixed(2))} s`;

export const formatMiB = (value: number) =>
  value < 1024 ? `${Math.round(value)} MiB` : `${(value / 1024).toFixed(2)} GiB`;

export const formatMiBTick = (value: number) => `${Math.round(value).toLocaleString('en-US')} MiB`;

export const formatCount = (value: number) => Math.round(value).toLocaleString('en-US');

export const formatMegabytes = (bytes: number) => `${Number((bytes / 1e6).toFixed(1))} MB`;

export const formatChange = (percent: number) =>
  Math.abs(percent) < 0.05 ? '0.0%' : `${percent > 0 ? '+' : '−'}${Math.abs(percent).toFixed(1)}%`;

const day = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
export const formatDay = (iso: string) => day.format(new Date(iso));

/** `bun-v1.5.0` → `1.5.0`, `v0.91.0-nightly.20261223.319.541d3fa` → `0.91.0-nightly.20261223`. */
export const formatVersion = (version = '') =>
  version.replace(/^\D*?v?(?=\d)/, '').replace(/(-nightly\.\d{8}).*$/, '$1');

/** The sidebar's version, which has no room for a nightly's date. */
export const formatShortVersion = (version = '') => formatVersion(version).replace(/(-nightly).*$/, '$1');
