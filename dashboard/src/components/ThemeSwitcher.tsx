import type { ReactNode } from 'react';
import type { ThemeChoice } from '../lib/theme.ts';

const OPTIONS: { id: ThemeChoice; label: string; icon: ReactNode }[] = [
  { id: 'system', label: 'System theme', icon: <path d="M4 5h16v11H4zM9 20h6M12 16v4" /> },
  {
    id: 'light',
    label: 'Light theme',
    icon: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" />
      </>
    ),
  },
  { id: 'dark', label: 'Dark theme', icon: <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" /> },
];

/** Three icon radios, like lpm.dev's: system, light or dark. */
export function ThemeSwitcher(props: {
  choice: ThemeChoice;
  onChange: (choice: ThemeChoice) => void;
  className?: string;
}) {
  const { choice, onChange, className = '' } = props;
  return (
    <div role="radiogroup" aria-label="Theme" className={`flex items-center gap-0.5 rounded-full border border-line p-0.5 ${className}`}>
      {OPTIONS.map(({ id, label, icon }) => (
        <label key={id} title={label} className="relative cursor-pointer">
          <input
            type="radio"
            name="theme"
            value={id}
            aria-label={label}
            checked={choice === id}
            onChange={() => onChange(id)}
            className="peer sr-only"
          />
          <span className="grid size-7 place-items-center rounded-full text-subtle outline-offset-1 outline-focus peer-checked:bg-raised peer-checked:text-ink peer-focus-visible:outline-2 hover:text-ink min-[360px]:size-8 lg:size-7.5">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              {icon}
            </svg>
          </span>
        </label>
      ))}
    </div>
  );
}
