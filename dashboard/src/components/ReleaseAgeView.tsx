import { useState } from 'react';
import { POLICIES } from '../lib/catalog.ts';
import { type Dashboard, isMeasured, POLICY_IDS, resultOf, runsWith } from '../lib/data.ts';
import type { ExplainerId } from '../lib/explainers.ts';
import { formatChange, formatDay, formatVersion } from '../lib/format.ts';
import { fixtureLabel, leadOf, METRICS, rangeLabel, shownManagers, shownScenarios, withoutResults } from '../lib/view.ts';
import { type HoverRow, type Line, LineChart, type Point } from './LineChart.tsx';
import type { Filters } from './Sidebar.tsx';
import { Choice, Empty, NO_MANAGERS, type ScaleChoice, SCALES, ViewHeading } from './ViewHeading.tsx';

const at = (index: number) => (index + 0.5) / POLICIES.length;

export function ReleaseAgeView(props: { data: Dashboard; filters: Filters; onExplain: (id: ExplainerId) => void }) {
  const { data, filters, onExplain } = props;
  const [scale, setScale] = useState<ScaleChoice>('log');
  const { fixture } = filters;
  const { format, formatTick } = METRICS.wallMs;
  const managers = shownManagers(filters.managers);
  const lead = leadOf(managers);
  const scenario = shownScenarios(filters.scenarios)[0]!;
  // Policies are only comparable within one run, and daily runs measure just the default.
  const run = runsWith(data.runs, fixture, POLICY_IDS).at(-1);

  const lines: Line[] = managers.map((manager) => {
    const points: Point[] = [];
    let base: number | undefined;
    POLICIES.forEach((policy, index) => {
      const result = run && resultOf(run, fixture, policy.id, scenario.id, manager.id);
      if (!isMeasured(result)) return;
      const [value, min, max] = result.wallMs;
      const rows: HoverRow[] = [
        { label: 'Median wall time', value: format(value) },
        { label: rangeLabel(result.samples, run!.samples), value: `${format(min)} – ${format(max)}` },
      ];
      if (index === 0) base = value;
      else if (base) {
        const change = (value / base - 1) * 100;
        const tone = Math.abs(change) < 0.05 ? undefined : change > 0 ? 'bad' : 'good';
        rows.push({ label: 'vs default', value: formatChange(change), tone });
      }
      rows.push({ label: 'Version', value: formatVersion(run!.versions[manager.id]) });
      points.push({
        at: at(index),
        value,
        dot: true,
        xLabel: policy.label,
        sub: index === 0 ? 'Product defaults, no override' : `Minimum release age: ${policy.label}`,
        rows,
      });
    });
    return { manager, lead: manager.id === lead, points };
  });
  const missing = lines.filter((line) => !line.points.length).map((line) => line.manager);

  return (
    <>
      <ViewHeading
        title="Release age"
        sub={`${run ? `Run of ${formatDay(run.date)}, the latest with every release age` : 'No run has measured every release age yet'} · ${fixtureLabel(fixture)} · first selected install state · the same minimum release age, set through each manager’s own option, which vlt lacks · hover or tap a point for details`}
      >
        <Choice label="Scale" value={scale} options={SCALES} onChange={setScale} />
      </ViewHeading>
      {managers.length === 0 ? (
        <Empty>{NO_MANAGERS}</Empty>
      ) : (
        <div className="pt-6.5 pb-7.5">
          <LineChart
            title={scenario.title}
            sub={withoutResults(`${scenario.sub} · median wall time`, missing)}
            explainer={scenario.id}
            onExplain={onExplain}
            lines={lines}
            xTicks={POLICIES.map((policy, index) => ({ at: at(index), label: policy.label }))}
            height={500}
            log={scale === 'log'}
            formatTick={formatTick}
            formatValue={format}
          />
        </div>
      )}
    </>
  );
}
