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
  isValidThemeId,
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
  // Start from defaultTheme so the first client render matches SSR output.
  // The stored theme is synced in an effect after mount; pair this with
  // getThemeInitScript() in <head> to avoid any visible theme flash.
  const [theme, setThemeState] = useState<ThemeId>(defaultTheme);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const fromDom = document.documentElement.getAttribute('data-theme');
    const initial = isValidThemeId(fromDom)
      ? fromDom
      : persist
        ? getStoredTheme(storageKey, defaultTheme)
        : defaultTheme;
    setThemeState(initial);
    applyTheme(initial);
    setHydrated(true);
    // Run once on mount; later changes go through setTheme.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (hydrated) applyTheme(theme);
  }, [theme, hydrated]);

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
