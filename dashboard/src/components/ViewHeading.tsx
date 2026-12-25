import type { ReactNode } from 'react';

/** The view's title and controls, which stay in place while its charts scroll. */
export function ViewHeading({ title, sub, children }: { title: string; sub?: string; children?: ReactNode }) {
  return (
    <>
      <div className="sticky top-0 z-10 -mx-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-line bg-page px-4 py-3 sm:-mx-7 sm:px-7 lg:-mr-4.5 lg:pr-4.5">
        <h1 className="font-display text-[22px] font-semibold tracking-[-0.01em]">{title}</h1>
        <div className="flex flex-wrap gap-x-7.5 gap-y-2 text-[13px]">{children}</div>
      </div>
      {sub && <p className="mt-4 text-[13px] text-subtle">{sub}</p>}
    </>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return (
    <p className="my-6.5 grid h-60 place-items-center rounded-lg border border-dashed border-line text-subtle">{children}</p>
  );
}

export const NO_MANAGERS = 'Select a manager to see its results';

export function Choice<T extends string>(props: {
  label: string;
  value: T;
  options: { id: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={props.label} className="flex gap-4">
      {props.options.map((option) => {
        const active = option.id === props.value;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={active}
            onClick={() => props.onChange(option.id)}
            className={`border-b-2 py-1 ${active ? 'border-accent text-ink' : 'border-transparent text-subtle hover:text-ink'}`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export type ScaleChoice = 'linear' | 'log';
export const SCALES: { id: ScaleChoice; label: string }[] = [
  { id: 'linear', label: 'Linear' },
  { id: 'log', label: 'Log' },
];
