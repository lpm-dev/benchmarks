import type { ScenarioId } from './data.ts';

export type ExplainerId = ScenarioId | 'entries' | 'download';
export type Fact = { label: string; value: string; tone?: 'good' | 'warn' };
export type Explainer = {
  kicker: string;
  title: string;
  lead: string;
  facts: Fact[];
  example: string;
  command?: string;
  tells: string;
};

const state = (lockfile: boolean, cache: string, cacheWarm: boolean, nodeModules: boolean): Fact[] => [
  { label: 'Lockfile', value: lockfile ? 'present' : 'none', tone: lockfile ? 'good' : 'warn' },
  { label: 'Dependency cache', value: cache, tone: cacheWarm ? 'good' : 'warn' },
  { label: 'node_modules', value: nodeModules ? 'present' : 'absent', tone: nodeModules ? 'good' : 'warn' },
];

export const EXPLAINERS: Record<ExplainerId, Explainer> = {
  'first-install': {
    kicker: 'Install state · first-install',
    title: 'First install',
    lead: 'The coldest start there is: nothing cached, no lockfile and no node_modules. The manager has to resolve every version, download every tarball, then extract and link all of it.',
    facts: state(false, 'cold', false, false),
    example: 'You join a team, clone the repository on a brand-new laptop and run install for the first time.',
    command: '# empty cache · no lockfile\n# no node_modules\nlpm install',
    tells: 'The end-to-end cost of resolution, network and disk together. A minimum release age matters here too, because every version is resolved.',
  },
  'fresh-checkout-warm-cache': {
    kicker: 'Install state · fresh-checkout-warm-cache',
    title: 'Fresh / warm',
    lead: 'A new checkout on a machine that has installed these packages before. There is still no lockfile, so versions are resolved again, but the tarballs come from the local cache.',
    facts: state(false, 'warm', true, false),
    example: 'You clone a second project that uses the same stack as one you already work on, or you delete node_modules and the lockfile to start clean.',
    command: '# warm cache · no lockfile\n# no node_modules\nlpm install',
    tells: 'How fast resolution and linking are once downloads are out of the way.',
  },
  'stale-cache-warm': {
    kicker: 'Install state · stale-cache-warm',
    title: 'Stale cache (2h)',
    lead: 'The same as Fresh / warm, except the cache was written two hours ago by each manager’s own clock. The cached registry metadata is no longer new, so the manager has to decide what it still trusts and what it checks again.',
    facts: state(false, 'warm, 2 hours old', true, false),
    example: 'You installed in the morning, then set up another checkout of the same project after lunch.',
    command: '# cache written 2 h ago · no lockfile\n# no node_modules\nlpm install',
    tells: 'How much revalidation a manager does on slightly old metadata. The harness can age the cache only for LPM CLI, Bun, pnpm and npm.',
  },
  'expired-metadata-warm': {
    kicker: 'Install state · expired-metadata-warm',
    title: 'Expired metadata',
    lead: 'Package tarballs are still in the store, but the cached registry metadata has expired by each manager’s own clock. The metadata is fetched again while the package files are reused.',
    facts: state(false, 'packages warm, metadata expired', true, false),
    example: 'You come back to a project after a long weekend: nothing needs downloading, but the manager no longer trusts what it knows about the registry.',
    command: '# warm package store · expired metadata\n# no lockfile\nlpm install',
    tells: 'The cost of metadata requests on their own, separate from downloading packages. The harness can expire metadata only for LPM CLI, Bun, pnpm and npm.',
  },
  'ci-cold-cache': {
    kicker: 'Install state · ci-cold-cache',
    title: 'CI cold',
    lead: 'A lockfile is present, so nothing needs resolving, but the cache is empty and every tarball is downloaded.',
    facts: state(true, 'cold', false, false),
    example: 'A CI job on a fresh runner with no dependency cache restored.',
    command: '# lockfile · empty cache\n# no node_modules\nlpm install',
    tells: 'Download, extract and link speed with resolution taken out. Each manager runs its normal install command, not a dedicated ci command.',
  },
  'ci-warm-cache': {
    kicker: 'Install state · ci-warm-cache',
    title: 'CI warm',
    lead: 'A lockfile and a warm cache, but no node_modules. Nothing is resolved and almost nothing is downloaded; the manager only has to build the tree.',
    facts: state(true, 'warm', true, false),
    example: 'A CI job that restored its dependency cache, or switching branches after deleting node_modules.',
    command: '# lockfile · warm cache\n# no node_modules\nlpm install',
    tells: 'Extract-and-link speed with resolution and the network both out of the picture.',
  },
  'installed-cache-gone': {
    kicker: 'Install state · installed-cache-gone',
    title: 'Cache gone',
    lead: 'The project is already installed and has a lockfile, but the dependency cache has been removed. Two managers keep the package files that node_modules links to: LPM CLI its package store, and pnpm 13 its global virtual store.',
    facts: state(true, 'removed', false, true),
    example: 'You cleared the package cache to free disk space, then ran install in a project that was already set up.',
    command: '# lockfile · node_modules present\n# cache removed\nlpm install',
    tells: 'Whether a manager can tell the tree is already complete without its cache, or downloads everything again.',
  },
  'up-to-date': {
    kicker: 'Install state · up-to-date',
    title: 'Up to date',
    lead: 'Lockfile, warm cache and node_modules are all in place and nothing has changed. The install should be a no-op.',
    facts: state(true, 'warm', true, true),
    example: 'You run install again right after a successful install, or a script runs it before every build.',
    command: '# nothing to change\nlpm install',
    tells: 'The fixed overhead of starting the manager and checking that nothing changed. Differences of a few milliseconds here are within noise.',
  },
  entries: {
    kicker: 'Run metric',
    title: 'node_modules entries',
    lead: 'The number of files, folders and links inside node_modules after a first install of the selected fixture.',
    facts: [
      { label: 'Measured after', value: 'First install' },
      { label: 'Unit', value: 'entries' },
      { label: 'Lower means', value: 'less in each project' },
    ],
    example: 'Most managers place every package file in the project, about 20,000 entries for the T3 app. LPM CLI, and pnpm 13 with its global virtual store, link packages from a shared store, so the project holds far fewer.',
    tells: 'How much an install creates inside the project itself, and so how much each extra checkout adds. Files in a shared store aren’t counted.',
  },
  download: {
    kicker: 'Run metric',
    title: 'Download size',
    lead: 'The size of the release file the runner downloads to get each manager. It is not the installed size.',
    facts: [
      { label: 'Platform', value: 'Linux arm64' },
      { label: 'Unit', value: 'MB' },
      { label: 'Changes when', value: 'a new version ships' },
    ],
    example: 'A CI job that installs the package manager on every run downloads this much each time.',
    tells: 'The download cost of adopting a manager, and whether a release made it noticeably larger.',
  },
};
