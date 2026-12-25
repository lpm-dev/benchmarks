/**
 * The theme choice, kept in localStorage as on lpm.dev. The script in
 * index.html applies it before the first paint, so its key and default have to
 * match these.
 */
import { useEffect, useState } from 'react';

export type ThemeChoice = 'system' | 'light' | 'dark';
const STORAGE_KEY = 'theme';
const DEFAULT_CHOICE: ThemeChoice = 'dark';

function readChoice(): ThemeChoice {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === 'system' || stored === 'light' || stored === 'dark' ? stored : DEFAULT_CHOICE;
  } catch {
    return DEFAULT_CHOICE;
  }
}

export function useTheme(): [ThemeChoice, (choice: ThemeChoice) => void] {
  const [choice, setChoice] = useState(readChoice);

  useEffect(() => {
    const system = matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = choice === 'dark' || (choice === 'system' && system.matches);
      document.documentElement.classList.toggle('dark', dark);
    };
    apply();
    system.addEventListener('change', apply);
    return () => system.removeEventListener('change', apply);
  }, [choice]);

  useEffect(() => {
    const sync = (event: StorageEvent) => {
      // The key is null when all of localStorage is cleared.
      if (event.key === STORAGE_KEY || event.key === null) setChoice(readChoice());
    };
    addEventListener('storage', sync);
    return () => removeEventListener('storage', sync);
  }, []);

  return [
    choice,
    (next) => {
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // The choice still applies to this page.
      }
      setChoice(next);
    },
  ];
}
