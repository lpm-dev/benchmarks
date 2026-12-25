import { type ReactNode, useEffect, useState, useSyncExternalStore } from 'react';
import lpmIcon from './assets/managers/lpm.svg';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { ExplainDialog } from './components/ExplainDialog.tsx';
import { HistoryView } from './components/HistoryView.tsx';
import { LatestView, type Layout } from './components/LatestView.tsx';
import { ReleaseAgeView } from './components/ReleaseAgeView.tsx';
import { type Filters, Sidebar } from './components/Sidebar.tsx';
import { ThemeSwitcher } from './components/ThemeSwitcher.tsx';
import { DEFAULT_SELECTION } from './lib/catalog.ts';
import { type Dashboard, fetchDashboard, SCENARIO_IDS } from './lib/data.ts';
import type { ExplainerId } from './lib/explainers.ts';
import { useTheme } from './lib/theme.ts';

const TIMESERIES_URL = 'https://github.com/lpm-dev/benchmarks/blob/results/history/timeseries.jsonl';
const REPORT_URL = 'https://github.com/lpm-dev/benchmarks/blob/results/LATEST.md';
const DOCS_URL = 'https://cli.lpm.dev/docs/benchmarks';

type Tab = 'history' | 'time' | 'memory' | 'age';
const TABS: { id: Tab; label: string }[] = [
  { id: 'history', label: 'History' },
  { id: 'time', label: 'Install time' },
  { id: 'memory', label: 'Peak memory' },
  { id: 'age', label: 'Release age' },
];

const wideScreen = matchMedia('(min-width: 64rem)');
/** Matches Tailwind's `lg`. The layout moves parts around there, and so does the order the Tab key visits them. */
const useWideScreen = () =>
  useSyncExternalStore(
    (onChange) => {
      wideScreen.addEventListener('change', onChange);
      return () => wideScreen.removeEventListener('change', onChange);
    },
    () => wideScreen.matches,
  );

export function App() {
  const wide = useWideScreen();
  const [theme, setTheme] = useTheme();
  const [data, setData] = useState<Dashboard | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [tab, setTab] = useState<Tab>('history');

  useEffect(() => {
    const request = new AbortController();
    fetchDashboard(request.signal).then(setData, (reason: unknown) => {
      if (!request.signal.aborted) setError(reason instanceof Error ? reason.message : String(reason));
    });
    return () => request.abort();
  }, [attempt]);

  const problem = (reason: string) => (
    <Status>
      <p>The benchmark results didn’t load. {reason}</p>
      <button
        type="button"
        className="rounded-md border border-line-active bg-raised px-3 py-1.5 text-ink"
        onClick={() => {
          setError(null);
          setData(null);
          setAttempt(attempt + 1);
        }}
      >
        Try again
      </button>
    </Status>
  );

  return (
    <div className="flex flex-col lg:h-dvh">
      <header className="flex flex-wrap items-center gap-x-2 border-b border-line lg:gap-x-7 px-4 sm:px-6">
        <a href="/" className="flex items-center gap-2.5 py-4">
          <img src={lpmIcon} alt="" className="size-6" />
          <span className="font-display text-[17px] font-semibold min-[360px]:text-[19px] tracking-[-0.01em]">
            LPM <span className="font-medium text-subtle">Benchmarks</span>
          </span>
        </a>
        {!wide && <ThemeSwitcher choice={theme} onChange={setTheme} className="ml-auto" />}
        <nav aria-label="Charts" className="flex w-full items-center gap-4 overflow-x-auto sm:gap-5 lg:w-auto lg:flex-1 lg:gap-6.5">
          {TABS.map(({ id, label }, index) => (
            <span key={id} className="contents">
              {index === 1 && <span aria-hidden="true" className="h-4.5 w-px shrink-0 bg-line-strong max-lg:hidden" />}
              <button
                type="button"
                aria-current={tab === id ? 'page' : undefined}
                onClick={() => setTab(id)}
                className={`border-b-2 pt-2 pb-2.5 font-medium whitespace-nowrap -outline-offset-2! lg:pt-4.75 lg:pb-4.25 ${
                  tab === id ? 'border-accent text-ink' : 'border-transparent text-muted hover:text-ink'
                }`}
              >
                {label}
              </button>
            </span>
          ))}
        </nav>
        {wide && <ThemeSwitcher choice={theme} onChange={setTheme} />}
      </header>
      {error ? (
        problem(error)
      ) : data ? (
        <ErrorBoundary key={attempt} fallback={problem('The file isn’t in the format this page reads.')}>
          <Results data={data} tab={tab} wide={wide} />
        </ErrorBoundary>
      ) : (
        <Status>
          <p>Loading results…</p>
        </Status>
      )}
    </div>
  );
}

function Status({ children }: { children: ReactNode }) {
  return (
    <main className="flex-1">
      <h1 className="sr-only">LPM Benchmarks</h1>
      <div role="status" className="grid place-content-center justify-items-center gap-3 px-6 py-30 text-center text-subtle">
        {children}
      </div>
    </main>
  );
}

function Results({ data, tab, wide }: { data: Dashboard; tab: Tab; wide: boolean }) {
  const [filters, setFilters] = useState<Filters>({
    managers: DEFAULT_SELECTION,
    scenarios: new Set(SCENARIO_IDS),
    fixture: 't3-install',
    policy: 'default',
  });
  const [layout, setLayout] = useState<Layout>('bars');
  const [explained, setExplained] = useState<ExplainerId | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const latest = data.runs.at(-1);
  if (!latest) {
    return (
      <Status>
        <p>No runs have been published yet.</p>
      </Status>
    );
  }
  const view = { data, filters, onExplain: setExplained };
  const sidebar = (
    <aside
      id="filters"
      aria-label="Filters"
      className={`flex-col gap-4 border-line px-4 py-5 max-lg:border-b sm:px-6 lg:flex lg:min-h-0 lg:overflow-y-auto lg:border-l lg:pr-3.5 lg:[scrollbar-gutter:stable] ${filtersOpen ? 'flex' : 'hidden'}`}
    >
      <Sidebar
        filters={filters}
        latest={latest}
        onChange={(change) => setFilters((current) => ({ ...current, ...change }))}
        onReset={() => setFilters((current) => ({ ...current, managers: DEFAULT_SELECTION }))}
      />
    </aside>
  );

  return (
    <div className="flex min-h-0 flex-1 flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_304px]">
      <button
        type="button"
        aria-expanded={filtersOpen}
        aria-controls="filters"
        onClick={() => setFiltersOpen(!filtersOpen)}
        className="flex items-center justify-between border-b border-line px-4 py-3 font-medium -outline-offset-2! sm:px-6 lg:hidden"
      >
        Filters and managers
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={filtersOpen ? 'rotate-180' : ''}>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {!wide && sidebar}
      <main className="flex min-w-0 flex-col px-4 sm:px-7 lg:min-h-0 lg:overflow-y-auto lg:pr-4.5 lg:[scrollbar-gutter:stable]">
        <div className="flex-1">
          {tab === 'history' && <HistoryView {...view} />}
          {tab === 'time' && <LatestView {...view} metric="wallMs" layout={layout} onLayout={setLayout} />}
          {tab === 'memory' && <LatestView {...view} metric="rssMiB" layout={layout} onLayout={setLayout} />}
          {tab === 'age' && <ReleaseAgeView {...view} />}
        </div>
        <footer className="flex flex-wrap justify-between gap-x-6 gap-y-1.5 border-t border-line py-3.5 text-[12.5px] text-subtle">
          <span>
            {data.sample && (
              <>
                <span className="mr-2 rounded border border-sample-line px-1.75 py-0.5 text-sample">Sample data</span>
                Placeholder numbers until the first published run ·{' '}
              </>
            )}
            median of {latest.samples} samples · {data.runner}
          </span>
          <span className="flex gap-4.5 text-muted">
            <a href={REPORT_URL} className="underline hover:text-ink">
              Latest report
            </a>
            <a href={TIMESERIES_URL} className="underline hover:text-ink">
              Raw data
            </a>
            <a href={DOCS_URL} className="underline hover:text-ink">
              Methodology
            </a>
          </span>
        </footer>
      </main>
      {wide && sidebar}
      {explained && <ExplainDialog id={explained} onClose={() => setExplained(null)} />}
    </div>
  );
}
