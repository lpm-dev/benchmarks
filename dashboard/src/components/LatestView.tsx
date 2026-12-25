import { useState } from 'react';
import { type Manager, MISSING_LABELS, MISSING_REASONS, SCENARIOS } from '../lib/catalog.ts';
import { type Dashboard, isMeasured, type Metric, type Missing, resultOf, runsWith } from '../lib/data.ts';
import type { ExplainerId } from '../lib/explainers.ts';
import { formatDay } from '../lib/format.ts';
import { scaleOf } from '../lib/scale.ts';
import { describePolicy, fixtureLabel, leadOf, METRICS, percent, shownManagers, shownScenarios, withoutResults } from '../lib/view.ts';
import { ChartHeading } from './ChartHeading.tsx';
import type { Filters } from './Sidebar.tsx';
import { ManagerIcon } from './ManagerIcon.tsx';
import { Choice, type ScaleChoice, SCALES, ViewHeading } from './ViewHeading.tsx';

type Layout = 'bars' | 'heatmap' | 'dots';
const LAYOUTS: { id: Layout; label: string }[] = [
  { id: 'bars', label: 'Bars' },
  { id: 'heatmap', label: 'Heatmap' },
  { id: 'dots', label: 'Dot plot' },
];
const HINTS: Record<Layout, string> = {
  bars: 'ranked per install state, lower is better',
  heatmap: '× is the gap to the best in each column',
  dots: 'one dot per manager on a shared axis, further left is better',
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
  const view = { rows, metric, lead: leadOf(managers), onExplain: props.onExplain };

  return (
    <>
      <ViewHeading
        title={metric === 'wallMs' ? 'Install time' : 'Peak memory'}
        sub={`Latest run${run ? `, ${formatDay(run.date)}` : ''} · ${METRICS[metric].label} · ${fixtureLabel(fixture)} · ${describePolicy(policy)} · ${HINTS[layout]}`}
      >
        <Choice label="Layout" value={layout} options={LAYOUTS} onChange={props.onLayout} />
        {layout === 'dots' && <Choice label="Scale" value={scale} options={SCALES} onChange={setScale} />}
      </ViewHeading>
      {rows.every((row) => row.cells.length === 0) ? (
        <p className="my-6.5 grid h-60 place-items-center rounded-lg border border-dashed border-line text-subtle">
          {managers.length ? 'No results for this selection' : 'Select a manager to see its results'}
        </p>
      ) : layout === 'bars' ? (
        <Bars {...view} />
      ) : layout === 'heatmap' ? (
        <Heatmap {...view} managers={managers} />
      ) : (
        <DotPlot {...view} log={scale === 'log'} />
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
                  className="grid h-6 grid-cols-[18px_88px_minmax(0,1fr)_78px] items-center gap-2.5 text-[13.5px] sm:grid-cols-[18px_104px_minmax(0,1fr)_78px]"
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
                    <span className="text-right text-xs whitespace-nowrap text-subtle" title={MISSING_REASONS[cell.missing]}>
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
      // Ranked by the average gap to the best; managers missing results come after complete ones.
      const gaps = cells.map((cell, index) =>
        cell && 'value' in cell ? Math.log(cell.value / bounds[index]!.min) : 99,
      );
      return { manager, cells, score: gaps.reduce((sum, gap) => sum + gap, 0) };
    })
    .sort((a, b) => a.score - b.score);

  return (
    <div className="overflow-x-auto pt-6.5 pb-7.5">
      <table className="w-full min-w-195 table-fixed border-separate border-spacing-0 text-[12.5px]">
        <thead className="text-subtle">
          <tr>
            <th scope="col" className="w-[15%] pr-2 pb-2.5 text-left font-medium">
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
              <th scope="row" className={`pr-2 text-left font-medium ${manager.id.startsWith('lpm') ? 'text-ink' : 'text-ink-soft'}`}>
                <span className="flex items-center gap-2 whitespace-nowrap">
                  <ManagerIcon manager={manager} className="size-4" />
                  {manager.name}
                </span>
              </th>
              {cells.map((cell, index) => {
                const key = columns[index]!.scenario.id;
                const base = 'border-r-2 border-b-2 border-page px-2.5 py-1.25 text-right';
                if (!cell || 'missing' in cell) {
                  return (
                    <td key={key} className={`${base} bg-track text-xs text-subtle`} title={cell && MISSING_REASONS[cell.missing]}>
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
                    className={`${base} tabular-nums`}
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
  const strips = rows.map((row) => ({ ...row, ranked: measured(row.cells) })).filter(({ ranked }) => ranked.length > 0);
  const scale = scaleOf(
    strips.flatMap(({ ranked }) => ranked.map(({ value }) => value)),
    log,
  );
  const left = (value: number) => percent(scale.at(value));

  return (
    <div className="overflow-x-auto pt-6.5 pb-7.5">
      <div className="relative min-w-160 pb-8.5">
        <div aria-hidden="true" className="absolute top-0 right-30 bottom-8.5 left-50">
          {scale.ticks.map((tick) => (
            <div key={tick} className="absolute inset-y-0 border-l border-dashed border-line" style={{ left: left(tick) }}>
              <span className="absolute top-full -translate-x-1/2 pt-2.25 text-[11.5px] whitespace-nowrap text-subtle tabular-nums">
                {formatTick(tick)}
              </span>
            </div>
          ))}
        </div>
        {strips.map(({ scenario, cells, ranked }) => {
          const best = ranked[0]!;
          const worst = ranked.at(-1)!;
          const named = ranked.find(({ manager }) => manager.id === lead) ?? best;
          // The lead is drawn last, so it stays visible where dots overlap.
          const dots = [...ranked].sort((a, b) => Number(a === named) - Number(b === named));
          return (
            <section key={scenario.id} className="relative grid min-h-14.5 grid-cols-[200px_minmax(0,1fr)_120px] items-center border-t border-track">
              <div className="py-1.5 pr-3">
                <h2 className="flex items-center gap-1.75 text-[13px] font-semibold">
                  {scenario.title}
                  <button
                    type="button"
                    aria-label={`Explain ${scenario.title}`}
                    onClick={() => onExplain(scenario.id)}
                    className="grid size-4 place-items-center rounded-full border border-line-strong bg-track text-[10.5px] text-muted hover:text-ink"
                  >
                    ?
                  </button>
                </h2>
                <p className="text-[11.5px] text-subtle">
                  {withoutResults(scenario.sub, missingOf(cells).map(({ manager }) => manager))}
                </p>
              </div>
              <div
                role="img"
                aria-label={ranked.map(({ manager, value }) => `${manager.name} ${format(value)}`).join(', ')}
                className="relative h-full"
              >
                <div
                  className="absolute top-1/2 -mt-px h-0.5 bg-line-strong"
                  style={{ left: left(best.value), width: percent(scale.at(worst.value) - scale.at(best.value)) }}
                />
                {dots.map((cell) => (
                  <div
                    key={cell.manager.id}
                    title={`${cell.manager.name} · ${format(cell.value)}`}
                    className={`absolute top-1/2 -translate-1/2 rounded-full ring-2 ring-page ${cell.manager.id === lead ? 'size-3.25' : 'size-2.25'}`}
                    style={{ left: left(cell.value), background: cell.manager.color }}
                  />
                ))}
                <div
                  className="absolute top-1/2 -mt-6.5 -translate-x-1/2 text-[11.5px] font-semibold whitespace-nowrap"
                  style={{ left: left(named.value), color: named.manager.color }}
                >
                  {named.manager.name} {format(named.value)}
                </div>
                {worst !== named && (
                  <div className="absolute top-1/2 translate-x-3 -translate-y-1/2 text-[11.5px] whitespace-nowrap text-subtle" style={{ left: left(worst.value) }}>
                    {worst.manager.name} {format(worst.value)}
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
