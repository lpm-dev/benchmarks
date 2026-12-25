/** The shape of /data/dashboard.json, and the lookups the views share. */

export const MANAGER_IDS = [
  'lpm', 'lpm-stable', 'bun', 'pnpm', 'pnpm13', 'npm', 'yarn', 'deno', 'nub', 'vlt', 'upm', 'aube',
] as const;
export const SCENARIO_IDS = [
  'first-install', 'fresh-checkout-warm-cache', 'stale-cache-warm', 'expired-metadata-warm',
  'ci-cold-cache', 'ci-warm-cache', 'installed-cache-gone', 'up-to-date',
] as const;
export const FIXTURE_IDS = ['t3-install', 'peer-heavy-storybook', 'create-t3-turbo'] as const;
export const POLICY_IDS = ['default', 'mra-1d', 'mra-3d', 'mra-7d'] as const;

export type ManagerId = (typeof MANAGER_IDS)[number];
export type ScenarioId = (typeof SCENARIO_IDS)[number];
export type FixtureId = (typeof FIXTURE_IDS)[number];
export type PolicyId = (typeof POLICY_IDS)[number];
export type Metric = 'wallMs' | 'rssMiB';

/** Median, minimum and maximum of a run's samples. */
export type Stats = [median: number, min: number, max: number];
export type Measured = {
  wallMs: Stats;
  rssMiB: Stats;
  entries: number;
  /** Successful samples, which the numbers come from. */
  samples: number;
};
/**
 * Why a manager has no numbers: the harness can't set the state up for it, the
 * install or preparing its state failed, or it has no minimum-release-age flag.
 */
export type Missing = 'unsupported' | 'failed' | 'no-flag';
export type Result = Measured | Missing;

export type Run = {
  id: string;
  date: string;
  /** Samples taken of each result. */
  samples: number;
  versions: Partial<Record<ManagerId, string>>;
  downloadBytes: Partial<Record<ManagerId, number>>;
  /** A run holds only the fixtures and policies it measured. */
  results: Partial<
    Record<
      FixtureId,
      Partial<Record<PolicyId, Partial<Record<ScenarioId, Partial<Record<ManagerId, Result>>>>>>
    >
  >;
  /**
   * LPM nightly results the report flagged. It checks each against the previous
   * run and against the median of up to five earlier runs, in that order.
   */
  regressions: {
    fixture: FixtureId;
    policy: PolicyId;
    scenario: ScenarioId;
    metric: Metric;
    baseline: 'previous' | 'rolling';
    pct: number;
  }[];
};

export type Dashboard = {
  schemaVersion: 1;
  sample: boolean;
  runner: string;
  /** Oldest first. */
  runs: Run[];
};

export async function fetchDashboard(signal: AbortSignal): Promise<Dashboard> {
  const response = await fetch('/data/dashboard.json', { signal });
  if (!response.ok) throw new Error(`The results request returned ${response.status}.`);
  const data = (await response.json()) as Dashboard;
  if (data.schemaVersion !== 1) throw new Error(`Unknown results format ${data.schemaVersion}.`);
  if (!Array.isArray(data.runs)) throw new Error('The results file has no runs.');
  return data;
}

export const isMeasured = (result: Result | undefined): result is Measured => typeof result === 'object' && result !== null;

export const resultOf = (
  run: Run,
  fixture: FixtureId,
  policy: PolicyId,
  scenario: ScenarioId,
  manager: ManagerId,
): Result | undefined => run.results[fixture]?.[policy]?.[scenario]?.[manager];

/** The runs that measured a fixture under every given policy. Daily runs measure only `default`. */
export const runsWith = (runs: Run[], fixture: FixtureId, policies: readonly PolicyId[]): Run[] =>
  runs.filter((run) => policies.every((policy) => run.results[fixture]?.[policy]));
