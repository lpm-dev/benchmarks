import { FIXTURES, type Manager, MANAGERS, POLICIES, SCENARIOS } from './catalog.ts';
import type { FixtureId, ManagerId, Metric, PolicyId } from './data.ts';
import { formatMiB, formatMiBTick, formatMs, formatMsTick } from './format.ts';

export const METRICS: Record<
  Metric,
  { label: string; format: (value: number) => string; formatTick: (value: number) => string }
> = {
  wallMs: { label: 'median wall time', format: formatMs, formatTick: formatMsTick },
  rssMiB: { label: 'median peak RSS', format: formatMiB, formatTick: formatMiBTick },
};

export const fixtureLabel = (id: FixtureId) => FIXTURES.find((fixture) => fixture.id === id)!.label;
export const policyLabel = (id: PolicyId) => POLICIES.find((policy) => policy.id === id)!.label;
export const describePolicy = (id: PolicyId) =>
  id === 'default' ? 'product defaults' : `min release age ${policyLabel(id)}`;

export const shownManagers = (selected: ReadonlySet<ManagerId>) => MANAGERS.filter(({ id }) => selected.has(id));
export const shownScenarios = (selected: ReadonlySet<string>) => SCENARIOS.filter(({ id }) => selected.has(id));

/** The manager the charts emphasise: LPM if it's shown, otherwise its nightly. */
export const leadOf = (managers: Manager[]): ManagerId | undefined =>
  (managers.find(({ id }) => id === 'lpm-stable') ?? managers.find(({ id }) => id === 'lpm'))?.id;

export const withoutResults = (sub: string, missing: Manager[]) =>
  missing.length ? `${sub} · no results for ${missing.map(({ name }) => name).join(', ')}` : sub;

/** What a result's minimum and maximum cover, which is less than the run took when samples failed. */
export const rangeLabel = (successful: number, taken: number) =>
  `Range of ${successful < taken ? `${successful}/${taken}` : taken} samples`;

/** A manager's color, moved towards the text color so small labels stay readable. */
export const labelColor = (manager: Manager) => `color-mix(in srgb, ${manager.color} 75%, var(--color-ink))`;

export const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
export const percent = (fraction: number) => `${(fraction * 100).toFixed(2)}%`;
