import { EXPLAINERS, type ExplainerId } from '../lib/explainers.ts';

export function ChartHeading(props: {
  title: string;
  sub: string;
  explainer: ExplainerId;
  onExplain: (id: ExplainerId) => void;
}) {
  return (
    <>
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
        <h2 className="text-[15px] font-semibold">{props.title}</h2>
        <button
          type="button"
          aria-label={`Explain ${EXPLAINERS[props.explainer].title}`}
          onClick={() => props.onExplain(props.explainer)}
          className="flex items-center gap-1.25 rounded-full border border-line-strong py-px pr-2.25 pl-0.75 text-[11.5px] text-muted hover:text-ink"
        >
          <span aria-hidden="true" className="grid size-3.75 place-items-center rounded-full bg-line text-[10.5px] font-semibold">
            ?
          </span>
          Explain
        </button>
      </div>
      <p className="mt-0.5 text-xs text-subtle">{props.sub}</p>
    </>
  );
}
