import { useCallback, useEffect, useState } from 'react';

export type Theme = 'dark' | 'light';

const THEME_STORAGE_KEY = 'theme';
const LIGHT_MEDIA_QUERY = '(prefers-color-scheme: light)';

function getSavedTheme(): Theme | null {
  try {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme;
    }
  } catch {
    // Ignore storage access errors (e.g. restricted browsing contexts)
  }

  return null;
}

function getSystemTheme(): Theme {
  if (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia(LIGHT_MEDIA_QUERY).matches
  ) {
    return 'light';
  }

  return 'dark';
}

function getInitialTheme(): Theme {
  const savedTheme = getSavedTheme();
  if (savedTheme) {
    return savedTheme;
  }

  if (typeof document !== 'undefined') {
    const domTheme = document.documentElement.dataset.theme;
    if (domTheme === 'light' || domTheme === 'dark') {
      return domTheme;
    }
  }

  return getSystemTheme();
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function'
    ) {
      return;
    }

    const mediaQuery = window.matchMedia(LIGHT_MEDIA_QUERY);
    const handleChange = (event: MediaQueryListEvent) => {
      if (getSavedTheme() === null) {
        setTheme(event.matches ? 'light' : 'dark');
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next: Theme = current === 'dark' ? 'light' : 'dark';
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage access errors
      }
      return next;
    });
  }, []);

  return { theme, toggleTheme };
}
