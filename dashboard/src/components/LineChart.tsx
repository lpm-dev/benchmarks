import { type KeyboardEvent, type PointerEvent, useEffect, useRef, useState } from 'react';
import type { Manager } from '../lib/catalog.ts';
import type { ExplainerId } from '../lib/explainers.ts';
import { scaleOf, spreadLabels } from '../lib/scale.ts';
import { useWidth } from '../lib/use-width.ts';
import { labelColor } from '../lib/view.ts';
import { ManagerIcon } from './ManagerIcon.tsx';
import { ChartHeading } from './ChartHeading.tsx';

export type HoverRow = { label: string; value: string; tone?: 'good' | 'bad' };
export type Point = {
  /** Position across the plot, from 0 to 1. */
  at: number;
  value: number;
  dot?: boolean;
  /** Text of the flag drawn beside the point. */
  flag?: string;
  xLabel: string;
  sub: string;
  rows: HoverRow[];
};
export type Line = { manager: Manager; lead: boolean; points: Point[] };

const LABEL_GAP = 21;
const CARD_WIDTH = 280;
/** Below this width the lines end in icons without names. */
const NARROW = 520;

export function LineChart(props: {
  title: string;
  sub: string;
  explainer: ExplainerId;
  onExplain: (id: ExplainerId) => void;
  lines: Line[];
  xTicks: { at: number; label: string }[];
  height: number;
  log: boolean;
  formatTick: (value: number) => string;
  formatValue: (value: number) => string;
}) {
  const { height, log, formatTick, formatValue } = props;
  const frame = useRef<HTMLDivElement>(null);
  const width = useWidth(frame);
  const [hover, setHover] = useState<{ line: string; point: number } | null>(null);

  const hovering = hover !== null;
  useEffect(() => {
    if (!hovering) return;
    const dismiss = (event: Event) => {
      if (!frame.current?.contains(event.target as Node)) setHover(null);
    };
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [hovering]);

  const lines = props.lines.filter((line) => line.points.length > 0);
  const narrow = width < NARROW;
  const plotWidth = Math.max(width - (narrow ? 46 : Math.max(width * 0.16, 158)), 0);
  const scale = scaleOf(
    lines.flatMap((line) => line.points.map((point) => point.value)),
    log,
  );
  const x = (point: Point) => point.at * plotWidth;
  const y = (value: number) => height * (1 - scale.at(value));
  const labelYs = spreadLabels(
    lines.map((line) => y(line.points.at(-1)!.value)),
    LABEL_GAP,
    height,
  );
  const tickGap = props.xTicks.length > 1 ? (props.xTicks[1]!.at - props.xTicks[0]!.at) * plotWidth : plotWidth;
  const xTicks = props.xTicks.filter((_, index) => tickGap >= 48 || (props.xTicks.length - 1 - index) % 2 === 0);
  const lastAt = Math.max(...lines.map((line) => line.points.at(-1)!.at));

  const track = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const [mouseX, mouseY] = [event.clientX - box.left, event.clientY - box.top];
    if (mouseX > plotWidth + 16) return setHover(null);
    let nearest: { line: string; point: number } | null = null;
    let shortest = Number.POSITIVE_INFINITY;
    for (const line of lines) {
      line.points.forEach((point, index) => {
        const distance = 3 * (x(point) - mouseX) ** 2 + (y(point.value) - mouseY) ** 2;
        if (distance < shortest) {
          shortest = distance;
          nearest = { line: line.manager.id, point: index };
        }
      });
    }
    // Keeping the same object for the same point spares a render on most moves.
    setHover((current) =>
      current?.line === nearest?.line && current?.point === nearest?.point ? current : nearest,
    );
  };

  /** Left and right move along a line, up and down between the lines, starting from the lead's last point. */
  const step = (event: KeyboardEvent) => {
    // Such as Alt+Left, the browser's Back.
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'Escape') return setHover(null);
    const along = { ArrowLeft: -1, ArrowRight: 1 }[event.key] ?? 0;
    const across = { ArrowUp: -1, ArrowDown: 1 }[event.key] ?? 0;
    if ((!along && !across) || !lines.length) return;
    event.preventDefault();
    const line = hover && lines.find((item) => item.manager.id === hover.line);
    const point = line?.points[hover!.point];
    if (!line || !point) {
      const first = lines.find((item) => item.lead) ?? lines[0]!;
      return setHover({ line: first.manager.id, point: first.points.length - 1 });
    }
    if (along) {
      const next = Math.min(Math.max(hover!.point + along, 0), line.points.length - 1);
      return setHover({ line: line.manager.id, point: next });
    }
    const height = (item: Line) => labelYs[lines.indexOf(item)]!;
    const order = [...lines].sort((a, b) => height(a) - height(b));
    const target = order[order.indexOf(line) + across];
    if (!target) return;
    const gap = (index: number) => Math.abs(target.points[index]!.at - point.at);
    const nearest = target.points.reduce((best, _, index) => (gap(index) < gap(best) ? index : best), 0);
    setHover({ line: target.manager.id, point: nearest });
  };

  const hovered = hover && lines.find((line) => line.manager.id === hover.line);
  const hoveredPoint = hovered?.points[hover!.point];
  const summary = lines
    .map((line) => {
      const last = line.points.at(-1)!;
      return `${line.manager.name} ${formatValue(last.value)} (${last.xLabel})`;
    })
    .join(', ');

  return (
    <section className="min-w-0">
      <ChartHeading title={props.title} sub={props.sub} explainer={props.explainer} onExplain={props.onExplain} />
      <div className="mt-4.5 mb-7.5 pl-15">
        <div
          ref={frame}
          role="group"
          aria-roledescription="chart"
          aria-label={
            lines.length ? `${props.title}, last values: ${summary}. Arrow keys read each point.` : `${props.title}: no results`
          }
          tabIndex={0}
          onKeyDown={step}
          onBlur={() => setHover(null)}
          className="relative touch-pan-y"
          style={{ height }}
          onPointerMove={track}
          onPointerDown={track}
          // A touch that turns into scrolling the page.
          onPointerCancel={() => setHover(null)}
          onPointerLeave={(event) => {
            // Lifting a finger also leaves, and a tapped card should stay.
            if (event.pointerType === 'mouse') setHover(null);
          }}
        >
          {lines.length === 0 && (
            <p className="absolute inset-0 -left-15 grid place-items-center rounded-lg border border-dashed border-line text-subtle">
              No results for this selection
            </p>
          )}
          {lines.length > 0 && width > 0 && (
            <>
              <svg aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
                {scale.ticks.map((tick) => (
                  <line key={tick} x2={plotWidth} y1={y(tick)} y2={y(tick)} className="stroke-line" strokeDasharray="3 3" />
                ))}
                <line x2={plotWidth} y1={height} y2={height} className="stroke-line-strong" />
                {lines.map((line, index) => {
                  const end = line.points.at(-1)!;
                  return (
                    <g key={line.manager.id} fill="none" style={{ stroke: line.manager.color }}>
                      <line
                        x1={x(end)}
                        y1={y(end.value)}
                        x2={plotWidth + (narrow ? 12 : 18)}
                        y2={labelYs[index]}
                        strokeOpacity={0.3}
                        // A line that ends early only points to its name; it has no more values.
                        strokeDasharray={end.at < lastAt ? '1 5' : undefined}
                      />
                      <polyline
                        points={line.points.map((point) => `${x(point)},${y(point.value)}`).join(' ')}
                        strokeWidth={line.lead ? 2.4 : 1.6}
                        strokeLinejoin="round"
                        strokeLinecap="round"
                      />
                    </g>
                  );
                })}
                {lines.flatMap((line) =>
                  line.points
                    .filter((point) => point.dot || point.flag)
                    .map((point) => (
                      <circle
                        key={`${line.manager.id}/${point.at}`}
                        cx={x(point)}
                        cy={y(point.value)}
                        r={5}
                        strokeWidth={2}
                        className="stroke-page"
                        style={{ fill: line.manager.color }}
                      />
                    )),
                )}
              </svg>

              {scale.ticks.map((tick) => (
                <span
                  key={tick}
                  className="absolute right-full mr-2 -translate-y-1/2 text-[11.5px] whitespace-nowrap text-subtle tabular-nums"
                  style={{ top: y(tick) }}
                >
                  {formatTick(tick)}
                </span>
              ))}
              {xTicks.map((tick) => (
                <span
                  key={tick.at}
                  className="absolute top-full -translate-x-1/2 pt-2 text-[11.5px] whitespace-nowrap text-subtle tabular-nums"
                  style={{ left: tick.at * plotWidth }}
                >
                  {tick.label}
                </span>
              ))}
              {lines.map((line, index) => (
                <span
                  key={line.manager.id}
                  className="absolute flex -translate-y-1/2 items-center gap-1.75 text-[12.5px] font-semibold whitespace-nowrap"
                  style={{ left: plotWidth + (narrow ? 18 : 26), top: labelYs[index], color: labelColor(line.manager) }}
                >
                  <ManagerIcon manager={line.manager} className="size-4" />
                  {!narrow && line.manager.name}
                </span>
              ))}
              {lines.flatMap((line) =>
                line.points
                  .filter((point) => point.flag)
                  .map((point) => (
                    <span
                      key={`${line.manager.id}/${point.at}`}
                      className={`absolute -translate-y-[70%] rounded border border-bad-line bg-bad-fill px-1.75 py-px text-[11px] whitespace-nowrap text-bad ${
                        // Near the right edge it would cover the managers' names.
                        x(point) > plotWidth - 110 ? '-translate-x-[calc(100%+10px)]' : 'translate-x-2.5'
                      }`}
                      style={{ left: x(point), top: y(point.value) }}
                    >
                      {point.flag}
                    </span>
                  )),
              )}
            </>
          )}
          <p aria-live="polite" className="sr-only">
            {hovered &&
              hoveredPoint &&
              [hovered.manager.name, hoveredPoint.sub, ...hoveredPoint.rows.map((row) => `${row.label} ${row.value}`)].join(', ')}
          </p>
          {hovered && hoveredPoint && (
            <HoverCard
              manager={hovered.manager}
              point={hoveredPoint}
              x={x(hoveredPoint)}
              y={y(hoveredPoint.value)}
              plotWidth={plotWidth}
              width={width}
              height={height}
              narrow={narrow}
              value={formatValue(hoveredPoint.value)}
            />
          )}
        </div>
      </div>
    </section>
  );
}

const TONES = { good: 'text-good', bad: 'text-bad' };

function HoverCard(props: {
  manager: Manager;
  point: Point;
  x: number;
  y: number;
  plotWidth: number;
  width: number;
  height: number;
  /** Leaves out the date under the point, which the card would cover. */
  narrow: boolean;
  value: string;
}) {
  const { manager, point, x, y, height } = props;
  const cardHeight = point.rows.length * 25 + 78;
  // Beside the point where there's room; on a phone, wherever the card fits.
  const beside = x < props.plotWidth * 0.55 ? x + 18 : x - 18 - CARD_WIDTH;
  const left = Math.max(Math.min(beside, props.width - CARD_WIDTH), -52);
  const top = Math.max(Math.min(y - height * 0.14, height - cardHeight), 0);
  const chip = 'absolute bg-page px-1 text-[11.5px] whitespace-nowrap tabular-nums';

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-3">
      <div className="absolute inset-y-0 border-l border-dashed border-guide" style={{ left: x }} />
      <div className="absolute left-0 border-t border-dashed border-guide" style={{ top: y, width: props.plotWidth }} />
      <div className={`${chip} left-1 -translate-y-[125%]`} style={{ top: y }}>
        {props.value}
      </div>
      {!props.narrow && (
        <div className={`${chip} bottom-1 ${x < props.plotWidth * 0.9 ? 'translate-x-2' : '-translate-x-[calc(100%+8px)]'}`} style={{ left: x }}>
          {point.xLabel}
        </div>
      )}
      <div
        className="absolute size-3 -translate-1/2 rounded-full"
        style={{
          left: x,
          top: y,
          background: manager.color,
          boxShadow: `0 0 0 2px var(--color-page), 0 0 0 3.5px ${manager.color}`,
        }}
      />
      <div
        className="absolute rounded-[10px] border border-line-strong bg-panel px-3.5 py-3 text-[12.5px] shadow-card"
        style={{ left, top, width: CARD_WIDTH }}
      >
        <div className="flex items-center gap-2 text-[13.5px] font-semibold">
          <ManagerIcon manager={manager} className="size-4" />
          {manager.name}
        </div>
        <div className="mt-0.5 mb-2 text-muted">{point.sub}</div>
        {point.rows.map((row) => (
          <div key={row.label} className="flex justify-between gap-3 py-0.75 whitespace-nowrap">
            <span className="text-muted">{row.label}</span>
            <span className={`truncate tabular-nums ${row.tone ? TONES[row.tone] : ''}`}>{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
