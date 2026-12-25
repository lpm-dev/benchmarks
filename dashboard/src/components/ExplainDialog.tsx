import { useEffect, useRef } from 'react';
import { EXPLAINERS, type ExplainerId } from '../lib/explainers.ts';

const TONES = { good: 'text-good', warn: 'text-warn' };

export function ExplainDialog({ id, onClose }: { id: ExplainerId; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const content = EXPLAINERS[id];

  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="explain-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-auto max-h-[calc(100dvh-48px)] w-[min(580px,calc(100vw-32px))] overflow-y-auto rounded-[14px] border border-line-strong bg-panel text-ink shadow-dialog backdrop:bg-backdrop"
    >
      <div className="px-7 pt-6.5 pb-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs text-muted">{content.kicker}</p>
            <h2 id="explain-title" className="mt-0.75 font-display text-[22px] font-semibold tracking-[-0.01em]">
              {content.title}
            </h2>
          </div>
          <button type="button" aria-label="Close" onClick={onClose} className="-mt-1 -mr-1.5 p-1.5 text-muted hover:text-ink">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <p className="mt-3.5 text-sm leading-[1.55]">{content.lead}</p>
        <dl className="mt-4.5 grid grid-cols-[repeat(auto-fit,minmax(min(140px,100%),1fr))] gap-2.5">
          {content.facts.map((fact) => (
            <div key={fact.label} className="rounded-lg border border-line bg-page px-3 py-2.5">
              <dt className="text-[11.5px] text-muted">{fact.label}</dt>
              <dd className={`mt-0.5 text-[13.5px] font-semibold ${fact.tone ? TONES[fact.tone] : ''}`}>{fact.value}</dd>
            </div>
          ))}
        </dl>
        <h3 className="mt-5.5 mb-1.5 text-[13px] font-semibold">Example</h3>
        <p className="text-[13.5px] leading-[1.55] text-ink-soft">{content.example}</p>
        {content.command && (
          <pre className="mt-3 rounded-lg border border-line bg-page px-3.5 py-3 font-mono text-[12.5px] leading-[1.6] whitespace-pre-wrap text-ink-soft">
            {content.command}
          </pre>
        )}
        <h3 className="mt-5.5 mb-1.5 text-[13px] font-semibold">What it tells you</h3>
        <p className="text-[13.5px] leading-[1.55] text-ink-soft">{content.tells}</p>
      </div>
    </dialog>
  );
}
