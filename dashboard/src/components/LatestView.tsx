import { type PointerEvent, useRef, useState } from 'react';
import { type Manager, MISSING_LABELS, MISSING_REASONS, SCENARIOS } from '../lib/catalog.ts';
import { type Dashboard, isMeasured, type ManagerId, type Metric, type Missing, resultOf, runsWith } from '../lib/data.ts';
import type { ExplainerId } from '../lib/explainers.ts';
import { formatDay } from '../lib/format.ts';
import { scaleOf } from '../lib/scale.ts';
import { useWidth } from '../lib/use-width.ts';
import { describePolicy, fixtureLabel, labelColor, leadOf, METRICS, percent, shownManagers, shownScenarios, withoutResults } from '../lib/view.ts';
import { ChartHeading } from './ChartHeading.tsx';
import type { Filters } from './Sidebar.tsx';
import { ManagerIcon } from './ManagerIcon.tsx';
import { Choice, Empty, NO_MANAGERS, type ScaleChoice, SCALES, ViewHeading } from './ViewHeading.tsx';

type Layout = 'bars' | 'heatmap' | 'dots';
const LAYOUTS: { id: Layout; label: string }[] = [
  { id: 'bars', label: 'Bars' },
  { id: 'heatmap', label: 'Heatmap' },
  { id: 'dots', label: 'Dot plot' },
];
const HINTS: Record<Layout, string> = {
  bars: 'ranked per install state, lower is better',
  heatmap: '× is the gap to the best in each column, sorted by the average gap',
  dots: 'one dot per manager on a shared axis, further left is better · point at or tap a dot for its name',
};

type Cell = { manager: Manager; value: number } | { manager: Manager; missing: Missing };
type Row = { scenario: (typeof SCENARIOS)[number]; cells: Cell[] };
type ViewProps = { rows: Row[]; metric: Metric; lead?: string; onExplain: (id: ExplainerId) => void };

const measured = (cells: Cell[]) => cells.filter((cell) => 'value' in cell).sort((a, b) => a.value - b.value);
const missingOf = (cells: Cell[]) => cells.filter((cell) => 'missing' in cell);

export function LatestView(props: {
  metric: Metric;
  layout: Layout;
  onLayout: (layout: Layout) => void;
  data: Dashboard;
  filters: Filters;
  onExplain: (id: ExplainerId) => void;
}) {
  const { metric, layout, filters } = props;
  const [scale, setScale] = useState<ScaleChoice>('log');
  const { fixture, policy } = filters;
  const run = runsWith(props.data.runs, fixture, [policy]).at(-1);
  const managers = shownManagers(filters.managers);
  const rows: Row[] = shownScenarios(filters.scenarios).map((scenario) => ({
    scenario,
    cells: managers.flatMap((manager): Cell[] => {
      const result = run && resultOf(run, fixture, policy, scenario.id, manager.id);
      if (!result) return [];
      return [isMeasured(result) ? { manager, value: result[metric][0] } : { manager, missing: result }];
    }),
  }));
  const missing = new Set(rows.flatMap((row) => missingOf(row.cells).map((cell) => cell.missing)));
  const view = { rows, metric, lead: leadOf(managers), onExplain: props.onExplain };

  return (
    <>
      <ViewHeading
        title={metric === 'wallMs' ? 'Install time' : 'Peak memory'}
        sub={`${run === props.data.runs.at(-1) ? 'Latest run' : 'Latest run with these settings'}${run ? `, ${formatDay(run.date)}` : ''} · ${METRICS[metric].label} · ${fixtureLabel(fixture)} · ${describePolicy(policy)} · ${HINTS[layout]}`}
      >
        {layout === 'dots' && <Choice label="Scale" value={scale} options={SCALES} onChange={setScale} />}
        <Choice label="Layout" value={layout} options={LAYOUTS} onChange={props.onLayout} />
      </ViewHeading>
      {rows.every((row) => row.cells.length === 0) ? (
        <Empty>{managers.length ? 'No results for this selection' : NO_MANAGERS}</Empty>
      ) : layout === 'bars' ? (
        <Bars {...view} />
      ) : layout === 'heatmap' ? (
        <Heatmap {...view} managers={managers} />
      ) : (
        <DotPlot {...view} log={scale === 'log'} />
      )}
      {layout !== 'dots' && missing.size > 0 && (
        <dl className="mb-7.5 grid gap-1 text-xs text-subtle">
          {[...missing].map((reason) => (
            <div key={reason}>
              <dt className="inline text-muted">{MISSING_LABELS[reason]}:</dt> <dd className="inline">{MISSING_REASONS[reason]}</dd>
            </div>
          ))}
        </dl>
      )}
    </>
  );
}

export type { Layout };

function Bars({ rows, metric, onExplain }: ViewProps) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] gap-x-14 gap-y-10 pt-7 pb-8.5">
      {rows.map(({ scenario, cells }) => {
        const ranked = measured(cells);
        const max = ranked.at(-1)?.value ?? 1;
        return (
          <section key={scenario.id} className="min-w-0">
            <ChartHeading title={scenario.title} sub={scenario.sub} explainer={scenario.id} onExplain={onExplain} />
            <ul className="mt-3.5 flex flex-col gap-1.75">
              {[...ranked, ...missingOf(cells)].map((cell) => (
                <li
                  key={cell.manager.id}
                  className="grid h-6 grid-cols-[18px_102px_minmax(0,1fr)_78px] items-center gap-2.5 text-[13.5px] sm:grid-cols-[18px_108px_minmax(0,1fr)_78px]"
                >
                  <ManagerIcon manager={cell.manager} className="size-4.5" />
                  <span className={`truncate ${cell.manager.id.startsWith('lpm') ? 'font-medium text-ink' : 'text-ink-soft'}`}>
                    {cell.manager.name}
                  </span>
                  <span className="h-3 overflow-hidden rounded-[3px] bg-track">
                    {'value' in cell && (
                      <span
                        className="block h-full rounded-[3px]"
                        style={{ width: percent(Math.max(cell.value / max, 0.008)), background: cell.manager.color }}
                      />
                    )}
                  </span>
                  {'value' in cell ? (
                    <span className="text-right whitespace-nowrap tabular-nums">{METRICS[metric].format(cell.value)}</span>
                  ) : (
                    <span className="text-right text-xs whitespace-nowrap text-subtle">
                      {MISSING_LABELS[cell.missing]}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

/** 0 is the best result in the column, 1 the slowest. */
const heatColor = (heat: number) =>
  heat < 0.5
    ? `color-mix(in srgb, var(--heat-middle) ${percent(heat * 2)}, var(--heat-fast))`
    : `color-mix(in srgb, var(--heat-slow) ${percent(heat * 2 - 1)}, var(--heat-middle))`;

function Heatmap({ rows: columns, metric, managers }: ViewProps & { managers: Manager[] }) {
  const { format } = METRICS[metric];
  const bounds = columns.map(({ cells }) => {
    const ranked = measured(cells);
    const min = ranked[0]?.value ?? 1;
    return { min, spread: Math.log(Math.max((ranked.at(-1)?.value ?? 1) / min, 2)) };
  });
  const rows = managers
    .map((manager) => {
      const cells = columns.map(({ cells }) => cells.find((cell) => cell.manager.id === manager.id));
      const gaps = cells.flatMap((cell, index) =>
        cell && 'value' in cell ? [Math.log(cell.value / bounds[index]!.min)] : [],
      );
      const score = gaps.length ? gaps.reduce((sum, gap) => sum + gap, 0) / gaps.length : Number.MAX_VALUE;
      return { manager, cells, score };
    })
    .sort((a, b) => a.score - b.score);

  return (
    // Focusable, so the keyboard can scroll it on narrow screens.
    <div role="region" aria-label="Results table" tabIndex={0} className="mt-6.5 mb-7.5 overflow-x-auto">
      <table className="w-full min-w-212 table-fixed border-separate border-spacing-0 text-[12.5px]">
        <thead className="text-subtle">
          <tr>
            <th scope="col" className="sticky left-0 w-35 bg-page pr-2 pb-2.5 text-left font-medium">
              Manager
            </th>
            {columns.map(({ scenario }) => (
              <th key={scenario.id} scope="col" className="pr-2.5 pb-2.5 pl-1 text-right font-medium">
                {scenario.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ manager, cells }) => (
            <tr key={manager.id}>
              <th scope="row" className={`sticky left-0 bg-page pr-2 text-left font-medium ${manager.id.startsWith('lpm') ? 'text-ink' : 'text-ink-soft'}`}>
                <span className="flex items-center gap-2 whitespace-nowrap">
                  <ManagerIcon manager={manager} className="size-4" />
                  {manager.name}
                </span>
              </th>
              {cells.map((cell, index) => {
                const key = columns[index]!.scenario.id;
                const base = 'border-r-2 border-b-2 border-page py-1.25 text-right';
                if (!cell || 'missing' in cell) {
                  return (
                    <td key={key} className={`${base} bg-track px-1.5 text-xs text-muted`}>
                      {cell ? MISSING_LABELS[cell.missing] : '—'}
                    </td>
                  );
                }
                const { min, spread } = bounds[index]!;
                const ratio = cell.value / min;
                const heat = Math.log(ratio) / spread;
                const best = ratio < 1.005;
                return (
                  <td
                    key={key}
                    className={`${base} px-2.5 tabular-nums`}
                    style={{ background: heatColor(heat) }}
                  >
                    <div className={best ? 'font-semibold' : ''}>{format(cell.value)}</div>
                    <div className="text-[11px] text-ink-soft">{best ? 'best' : `${ratio.toFixed(ratio < 10 ? 1 : 0)}×`}</div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DotPlot({ rows, metric, lead, log, onExplain }: ViewProps & { log: boolean }) {
  const { format, formatTick } = METRICS[metric];
  const strips = rows.map((row) => ({ ...row, ranked: measured(row.cells) }));
  const scale = scaleOf(
    strips.flatMap(({ ranked }) => ranked.map(({ value }) => value)),
    log,
  );
  const left = (value: number) => percent(scale.at(value));
  const axis = useRef<HTMLDivElement>(null);
  const width = useWidth(axis);
  const ticks: number[] = [];
  for (const tick of scale.ticks) {
    if (!ticks.length || (scale.at(tick) - scale.at(ticks.at(-1)!)) * width >= 56) ticks.push(tick);
  }

  return (
    <div className="pt-6.5 pb-7.5">
      <div className="relative pb-8.5">
        <div ref={axis} aria-hidden="true" className="absolute top-0 right-30 bottom-8.5 left-2 sm:right-30 sm:left-50">
          {ticks.map((tick) => (
            <div key={tick} className="absolute inset-y-0 border-l border-dashed border-line" style={{ left: left(tick) }}>
              <span className="absolute top-full -translate-x-1/2 pt-2.25 text-[11.5px] whitespace-nowrap text-subtle tabular-nums">
                {formatTick(tick)}
              </span>
            </div>
          ))}
        </div>
        {strips.map(({ scenario, cells, ranked }) => {
          return (
            <section key={scenario.id} className="relative grid min-h-14.5 items-center border-t border-track sm:grid-cols-[200px_minmax(0,1fr)_120px]">
              <div className="py-1.5 pr-3">
                <div className="flex items-center gap-1.75">
                  <h2 className="text-[13px] font-semibold">{scenario.title}</h2>
                  <button
                    type="button"
                    aria-label={`Explain ${scenario.title}`}
                    onClick={() => onExplain(scenario.id)}
                    className="relative grid size-4 place-items-center rounded-full border border-line-strong bg-track text-[10.5px] font-semibold text-muted after:absolute after:-inset-2 hover:text-ink"
                  >
                    ?
                  </button>
                </div>
                <p className="text-[11.5px] text-subtle">
                  {withoutResults(scenario.sub, missingOf(cells).map(({ manager }) => manager))}
                </p>
              </div>
              {ranked.length > 0 ? (
                <Dots ranked={ranked} lead={lead} left={left} format={format} />
              ) : (
                <p className="text-[11.5px] text-subtle">No results</p>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}

function Dots(props: {
  ranked: ReturnType<typeof measured>;
  lead?: string;
  left: (value: number) => string;
  format: (value: number) => string;
}) {
  const { ranked, lead, left, format } = props;
  const best = ranked[0]!;
  const worst = ranked.at(-1)!;
  const named = ranked.find(({ manager }) => manager.id === lead) ?? best;
  const [active, setActive] = useState<ManagerId | null>(null);
  const labelled = ranked.find(({ manager }) => manager.id === active) ?? named;
  // The lead is drawn last, so it stays visible where dots overlap.
  const dots = [...ranked].sort((a, b) => Number(a === named) - Number(b === named));

  /** Names the dot nearest the pointer. */
  const pick = (event: PointerEvent<HTMLDivElement>) => {
    const pointer = event.clientX;
    const distances = [...event.currentTarget.querySelectorAll<HTMLElement>('[data-manager]')].map((dot) => {
      const box = dot.getBoundingClientRect();
      return { id: dot.dataset.manager as ManagerId, distance: Math.abs(box.left + box.width / 2 - pointer) };
    });
    setActive(distances.reduce((best, item) => (item.distance < best.distance ? item : best)).id);
  };

  return (
    <div
      role="img"
      aria-label={ranked.map(({ manager, value }) => `${manager.name} ${format(value)}`).join(', ')}
      className="relative mr-30 ml-2 h-14.5 sm:mx-0 sm:h-full"
      onPointerMove={pick}
      onPointerDown={pick}
      // A touch that turns into scrolling the page.
      onPointerCancel={() => setActive(null)}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') setActive(null);
      }}
    >
      <div
        className="absolute top-1/2 -mt-px h-0.5 bg-line-strong"
        style={{ left: left(best.value), width: `calc(${left(worst.value)} - ${left(best.value)})` }}
      />
      {dots.map((cell) => (
        <div
          key={cell.manager.id}
          data-manager={cell.manager.id}
          className={`absolute top-1/2 -translate-1/2 rounded-full ring-2 ring-page ${cell.manager.id === lead ? 'size-3.25' : 'size-2.25'}`}
          style={{ left: left(cell.value), background: cell.manager.color }}
        />
      ))}
      <div
        className="absolute top-1/2 -mt-6.5 text-[11.5px] font-semibold whitespace-nowrap"
        // Shifted by its own position, so it never reaches past either end of the axis.
        style={{ left: left(labelled.value), transform: `translateX(-${left(labelled.value)})`, color: labelColor(labelled.manager) }}
      >
        {labelled.manager.name} {format(labelled.value)}
      </div>
      {worst !== labelled && (
        <div className="absolute top-1/2 w-max max-w-27 translate-x-3 -translate-y-1/2 text-[11.5px] leading-tight text-subtle" style={{ left: left(worst.value) }}>
          {worst.manager.name} {format(worst.value)}
        </div>
      )}
    </div>
  );
}
