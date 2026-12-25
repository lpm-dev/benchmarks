import { useState } from 'react';
import type { Manager } from '../lib/catalog.ts';
import { type Dashboard, isMeasured, type Metric, resultOf, type Run, runsWith } from '../lib/data.ts';
import type { ExplainerId } from '../lib/explainers.ts';
import { formatChange, formatCount, formatDay, formatMegabytes, formatVersion } from '../lib/format.ts';
import { capitalize, fixtureLabel, leadOf, METRICS, rangeLabel, shownManagers, shownScenarios, withoutResults } from '../lib/view.ts';
import { type HoverRow, type Line, LineChart, type Point } from './LineChart.tsx';
import type { Filters } from './Sidebar.tsx';
import { Choice, Empty, NO_MANAGERS, type ScaleChoice, SCALES, ViewHeading } from './ViewHeading.tsx';

const MAX_RUNS = 30;
const METRIC_OPTIONS: { id: Metric; label: string }[] = [
  { id: 'wallMs', label: 'Wall time' },
  { id: 'rssMiB', label: 'Peak memory' },
];

type Reading = { value: number; rows?: HoverRow[]; flag?: { text: string; note: string } };

/** One line per manager that has a reading in any of the runs. */
function historyLines(
  managers: Manager[],
  runs: Run[],
  label: string,
  format: (value: number) => string,
  read: (run: Run, manager: Manager) => Reading | undefined,
): Line[] {
  const lead = leadOf(managers);
  return managers.map((manager) => {
    const points: Point[] = [];
    let previous: Reading | undefined;
    runs.forEach((run, index) => {
      const reading = read(run, manager);
      const before = previous;
      previous = reading;
      if (!reading) return;
      const change = before && (reading.value / before.value - 1) * 100;
      const day = formatDay(run.date);
      const rows: HoverRow[] = [{ label, value: format(reading.value) }, ...(reading.rows ?? [])];
      if (change !== undefined) {
        const tone = Math.abs(change) < 0.05 ? undefined : change > 0 ? 'bad' : 'good';
        rows.push({ label: 'vs previous run', value: formatChange(change), tone });
      }
      rows.push({ label: 'Version', value: formatVersion(run.versions[manager.id]) });
      points.push({
        at: runs.length > 1 ? index / (runs.length - 1) : 1,
        value: reading.value,
        flag: reading.flag?.text,
        xLabel: day,
        sub: `${day} · run ${index + 1} of ${runs.length}${reading.flag ? ` · ${reading.flag.note}` : ''}`,
        rows,
      });
    });
    const last = points.at(-1);
    if (last) last.dot = true;
    return { manager, lead: manager.id === lead, points };
  });
}

/** Up to six evenly spaced runs, counted back from the latest. */
function runTicks(runs: Run[]) {
  const step = Math.max(Math.ceil(runs.length / 6), 1);
  const last = runs.length - 1;
  return runs
    .map((run, index) => ({ at: last ? index / last : 1, label: formatDay(run.date), index }))
    .filter(({ index }) => (last - index) % step === 0);
}

export function HistoryView(props: { data: Dashboard; filters: Filters; onExplain: (id: ExplainerId) => void }) {
  const { data, filters, onExplain } = props;
  const [metric, setMetric] = useState<Metric>('wallMs');
  const [scale, setScale] = useState<ScaleChoice>('log');
  const { fixture, policy } = filters;
  const { label, format, formatTick } = METRICS[metric];
  const managers = shownManagers(filters.managers);
  const runs = runsWith(data.runs, fixture, [policy]).slice(-MAX_RUNS);
  const allRuns = data.runs.slice(-MAX_RUNS);
  const shared = { height: 360, log: scale === 'log', onExplain };
  const subFor = (sub: string, lines: Line[]) => {
    const named = (match: (line: Line) => boolean) => lines.filter(match).map((line) => line.manager);
    const ended = named((line) => line.points.length > 0 && line.points.at(-1)!.at < 1);
    const note = withoutResults(sub, named((line) => line.points.length === 0));
    return ended.length ? `${note} · none in the latest run for ${ended.map(({ name }) => name).join(', ')}` : note;
  };

  const charts = shownScenarios(filters.scenarios).map((scenario) => {
    const lines = historyLines(managers, runs, capitalize(label), format, (run, manager) => {
      const result = resultOf(run, fixture, policy, scenario.id, manager.id);
      if (!isMeasured(result)) return;
      const [value, min, max] = result[metric];
      const regression =
        manager.id === 'lpm'
          ? run.regressions.find(
              (item) =>
                item.fixture === fixture &&
                item.policy === policy &&
                item.scenario === scenario.id &&
                item.metric === metric,
            )
          : undefined;
      return {
        value,
        rows: [{ label: rangeLabel(result.samples, run.samples), value: `${format(min)} – ${format(max)}` }],
        flag: regression && {
          text: `${formatChange(regression.pct)} flagged`,
          note: regression.baseline === 'previous' ? 'worse than previous run' : 'worse than recent median',
        },
      };
    });
    return { scenario, lines };
  });

  const entries = historyLines(managers, runs, 'Entries', formatCount, (run, manager) => {
    const result = resultOf(run, fixture, policy, 'first-install', manager.id);
    return isMeasured(result) && Number.isFinite(result.entries) ? { value: result.entries } : undefined;
  });
  const downloads = historyLines(managers, allRuns, 'Download size', formatMegabytes, (run, manager) => {
    const value = run.downloadBytes[manager.id];
    return value === undefined ? undefined : { value };
  });

  return (
    <>
      <ViewHeading title="History">
        <Choice label="Metric" value={metric} options={METRIC_OPTIONS} onChange={setMetric} />
        <Choice label="Scale" value={scale} options={SCALES} onChange={setScale} />
      </ViewHeading>
      {managers.length === 0 ? (
        <Empty>{NO_MANAGERS}</Empty>
      ) : (
        <div className="grid gap-8.5 pt-6.5 pb-7.5">
          {charts.map(({ scenario, lines }) => (
            <LineChart
              key={scenario.id}
              {...shared}
              title={scenario.title}
              sub={subFor(scenario.sub, lines)}
              explainer={scenario.id}
              lines={lines}
              xTicks={runTicks(runs)}
              formatTick={formatTick}
              formatValue={format}
            />
          ))}
          <LineChart
            {...shared}
            title="node_modules entries"
            sub={subFor(`entries in node_modules after a first install · ${fixtureLabel(fixture)}`, entries)}
            explainer="entries"
            lines={entries}
            xTicks={runTicks(runs)}
            formatTick={formatCount}
            formatValue={formatCount}
          />
          <LineChart
            {...shared}
            title="Download size"
            sub={subFor('size of the release file each manager ships · Linux arm64', downloads)}
            explainer="download"
            lines={downloads}
            xTicks={runTicks(allRuns)}
            formatTick={formatMegabytes}
            formatValue={formatMegabytes}
          />
        </div>
      )}
    </>
  );
}
