'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  applyTheme,
  DEFAULT_THEME,
  getStoredTheme,
  getThemeMeta,
  setStoredTheme,
  THEME_STORAGE_KEY,
  type ThemeId,
  type ThemeMeta,
} from './themes.js';

export interface ThemeContextValue {
  theme: ThemeId;
  meta: ThemeMeta;
  setTheme: (next: ThemeId) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export interface ThemeProviderProps {
  children: ReactNode;
  defaultTheme?: ThemeId;
  storageKey?: string;
  /** Disable automatic localStorage persistence when false. Defaults to true. */
  persist?: boolean;
}

export function ThemeProvider({
  children,
  defaultTheme = DEFAULT_THEME,
  storageKey = THEME_STORAGE_KEY,
  persist = true,
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<ThemeId>(() =>
    persist ? getStoredTheme(storageKey, defaultTheme) : defaultTheme
  );

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const setTheme = useCallback(
    (next: ThemeId) => {
      setThemeState(next);
      applyTheme(next);
      if (persist) {
        setStoredTheme(next, storageKey);
      }
    },
    [persist, storageKey]
  );

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      meta: getThemeMeta(theme),
      setTheme,
    }),
    [theme, setTheme]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider.');
  }
  return ctx;
}
