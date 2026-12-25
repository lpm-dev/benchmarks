/** How the page names, colours and orders what the results identify by id. */
import aube from '../assets/managers/aube.svg';
import bun from '../assets/managers/bun.svg';
import deno from '../assets/managers/deno.svg';
import lpmNightly from '../assets/managers/lpm-nightly.svg';
import lpm from '../assets/managers/lpm.svg';
import npmLight from '../assets/managers/npm-light.svg';
import npm from '../assets/managers/npm.svg';
import nub from '../assets/managers/nub.svg';
import pnpmLight from '../assets/managers/pnpm-light.svg';
import pnpm from '../assets/managers/pnpm.svg';
import upm from '../assets/managers/upm.svg';
import vlt from '../assets/managers/vlt.png';
import yarn from '../assets/managers/yarn.svg';
import type { FixtureId, ManagerId, Missing, PolicyId, ScenarioId } from './data.ts';

export type Manager = {
  id: ManagerId;
  name: string;
  note?: string;
  /** A variable from index.css, which gives each theme its own color. */
  color: string;
  icon: string;
  /** For icons that vanish on the light page: their replacement, or 'black' to paint them black. */
  iconOnLight?: string;
  /** Listed apart from the rest, and not selected when the page opens. */
  preview?: boolean;
};

export const MANAGERS: Manager[] = [
  { id: 'lpm-stable', name: 'LPM CLI', color: 'var(--manager-lpm-stable)', icon: lpm },
  { id: 'bun', name: 'Bun', color: 'var(--manager-bun)', icon: bun },
  { id: 'pnpm', name: 'pnpm', color: 'var(--manager-pnpm)', icon: pnpm, iconOnLight: pnpmLight },
  { id: 'npm', name: 'npm', color: 'var(--manager-npm)', icon: npm, iconOnLight: npmLight },
  { id: 'yarn', name: 'Yarn 6', color: 'var(--manager-yarn)', icon: yarn },
  { id: 'deno', name: 'Deno', color: 'var(--manager-deno)', icon: deno },
  { id: 'nub', name: 'Nub', color: 'var(--manager-nub)', icon: nub },
  { id: 'vlt', name: 'vlt', color: 'var(--manager-vlt)', icon: vlt, iconOnLight: 'black' },
  { id: 'upm', name: 'UPM', color: 'var(--manager-upm)', icon: upm, iconOnLight: 'black' },
  { id: 'aube', name: 'Aube', color: 'var(--manager-aube)', icon: aube, iconOnLight: 'black' },
  { id: 'lpm', name: 'LPM CLI nightly', color: 'var(--manager-lpm)', icon: lpmNightly, preview: true },
  { id: 'pnpm13', name: 'pnpm 13', note: 'global', color: 'var(--manager-pnpm13)', icon: pnpm, iconOnLight: pnpmLight, preview: true },
];

export const DEFAULT_SELECTION: ReadonlySet<ManagerId> = new Set(
  MANAGERS.filter((manager) => !manager.preview).map((manager) => manager.id),
);

export const SCENARIOS: { id: ScenarioId; title: string; sub: string }[] = [
  { id: 'first-install', title: 'First install', sub: 'no lockfile · cold cache' },
  { id: 'fresh-checkout-warm-cache', title: 'Fresh / warm', sub: 'no lockfile · warm cache' },
  { id: 'stale-cache-warm', title: 'Stale cache (2h)', sub: 'warm cache, two hours old' },
  { id: 'expired-metadata-warm', title: 'Expired metadata', sub: 'tarballs cached · metadata expired' },
  { id: 'ci-cold-cache', title: 'CI cold', sub: 'lockfile · cold cache' },
  { id: 'ci-warm-cache', title: 'CI warm', sub: 'lockfile · warm cache' },
  { id: 'installed-cache-gone', title: 'Cache gone', sub: 'installed tree · cache removed' },
  { id: 'up-to-date', title: 'Up to date', sub: 'nothing to change' },
];

export const FIXTURES: { id: FixtureId; label: string }[] = [
  { id: 't3-install', label: 'T3 app' },
  { id: 'peer-heavy-storybook', label: 'Storybook + Radix' },
  { id: 'create-t3-turbo', label: 'Monorepo' },
];

export const POLICIES: { id: PolicyId; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'mra-1d', label: '1 day' },
  { id: 'mra-3d', label: '3 days' },
  { id: 'mra-7d', label: '7 days' },
];

export const MISSING_LABELS: Record<Missing, string> = {
  unsupported: 'unsupported',
  failed: 'failed',
  'no-flag': 'no flag',
};
export const MISSING_REASONS: Record<Missing, string> = {
  unsupported: 'The harness can’t set up this state for this manager',
  failed: 'Its install failed, or the harness couldn’t prepare this state with it',
  'no-flag': 'It has no minimum release age flag',
};
