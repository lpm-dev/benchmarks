import type { ReactNode } from 'react';
import { DEFAULT_SELECTION, FIXTURES, MANAGERS, type Manager, POLICIES, SCENARIOS } from '../lib/catalog.ts';
import type { FixtureId, ManagerId, PolicyId, Run, ScenarioId } from '../lib/data.ts';
import { formatShortVersion } from '../lib/format.ts';
import { ManagerIcon } from './ManagerIcon.tsx';

export type Filters = {
  managers: ReadonlySet<ManagerId>;
  scenarios: ReadonlySet<ScenarioId>;
  fixture: FixtureId;
  policy: PolicyId;
};

function toggled<T>(set: ReadonlySet<T>, item: T): ReadonlySet<T> {
  const next = new Set(set);
  if (!next.delete(item)) next.add(item);
  return next;
}

export function Sidebar(props: {
  filters: Filters;
  latest: Run;
  onChange: (change: Partial<Filters>) => void;
  onReset: () => void;
}) {
  const { filters, latest, onChange } = props;
  const isDefault = MANAGERS.every(({ id }) => filters.managers.has(id) === DEFAULT_SELECTION.has(id));
  const row = (manager: Manager) => (
    <ManagerToggle
      key={manager.id}
      manager={manager}
      version={formatShortVersion(latest.versions[manager.id])}
      on={filters.managers.has(manager.id)}
      onToggle={() => onChange({ managers: toggled(filters.managers, manager.id) })}
    />
  );

  return (
    <>
      <h2 className="sr-only">Filters</h2>
      <ChipGroup title="Platform">
        <Chip on locked>
          Linux arm64
        </Chip>
        <Chip disabled>
          macOS arm64 <span className="rounded border border-line-strong px-1.25 text-[10.5px]">soon</span>
        </Chip>
      </ChipGroup>
      <ChipGroup title="Install state">
        {SCENARIOS.map(({ id, title }) => {
          const on = filters.scenarios.has(id);
          return (
            <Chip
              key={id}
              on={on}
              // One state always stays on, so the views are never empty.
              locked={on && filters.scenarios.size === 1}
              onClick={() => onChange({ scenarios: toggled(filters.scenarios, id) })}
            >
              {title}
            </Chip>
          );
        })}
      </ChipGroup>
      <ChipGroup title="Fixture">
        {FIXTURES.map(({ id, label }) => (
          <Chip key={id} on={filters.fixture === id} onClick={() => onChange({ fixture: id })}>
            {label}
          </Chip>
        ))}
      </ChipGroup>
      <ChipGroup title="Minimum release age">
        {POLICIES.map(({ id, label }) => (
          <Chip key={id} on={filters.policy === id} onClick={() => onChange({ policy: id })}>
            {label}
          </Chip>
        ))}
      </ChipGroup>

      <div role="group" aria-label="Package managers">
        <div className="mb-1 flex min-h-5 items-baseline gap-2.5">
          <h3 className="text-[13px] font-semibold">Package managers</h3>
          <span className="text-xs text-subtle">
            {filters.managers.size} of {MANAGERS.length}
          </span>
          {!isDefault && (
            <button
              type="button"
              aria-label="Reset package managers"
              onClick={props.onReset}
              className="ml-auto rounded-md border border-line px-1.75 py-px text-[11.5px] text-muted hover:border-line-active hover:text-ink"
            >
              Reset
            </button>
          )}
        </div>
        {MANAGERS.filter((manager) => !manager.preview).map(row)}
        <hr className="my-2.5 border-line" />
        {MANAGERS.filter((manager) => manager.preview).map(row)}
      </div>
    </>
  );
}

function ChipGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div role="group" aria-label={title}>
      <h3 className="mb-2 text-[13px] font-semibold">{title}</h3>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

function Chip(props: { on?: boolean; locked?: boolean; disabled?: boolean; onClick?: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={props.disabled ? undefined : (props.on ?? false)}
      aria-disabled={props.locked}
      disabled={props.disabled}
      onClick={props.locked ? undefined : props.onClick}
      className={`flex items-center gap-1.5 rounded-md border px-2.25 py-0.75 text-[12.5px] ${
        props.on ? 'border-line-active bg-raised text-ink' : 'border-line text-subtle enabled:hover:text-ink'
      }`}
    >
      {props.children}
    </button>
  );
}

function ManagerToggle(props: { manager: Manager; version: string; on: boolean; onToggle: () => void }) {
  const { manager, on } = props;
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={props.onToggle}
      className={`group flex w-full items-center gap-2.5 py-1 text-left ${on ? '' : 'text-subtle hover:text-ink'}`}
    >
      <ManagerIcon manager={manager} className={`size-4.5 ${on ? '' : 'opacity-50 group-hover:opacity-80'}`} />
      <span className="flex-1">
        {manager.name} {manager.note && <span className="text-subtle">{manager.note}</span>}
      </span>
      <span className="text-xs text-subtle">{props.version}</span>
      <span
        aria-hidden="true"
        className="size-2 rounded-full border-[1.5px]"
        style={{ borderColor: manager.color, background: on ? manager.color : 'transparent' }}
      />
    </button>
  );
}
