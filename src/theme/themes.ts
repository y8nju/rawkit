export const THEME_IDS = [
  'brutalist',
  'brutalist-muted',
  'brutalist-pastel',
  'brutalist-dark',
  'paper',
  'cobalt',
] as const;

export type ThemeId = (typeof THEME_IDS)[number];

export const DEFAULT_THEME: ThemeId = 'brutalist';
export const THEME_STORAGE_KEY = 'rawkit_theme_v1';

export interface ThemePreview {
  paper: string;
  surface: string;
  ink: string;
  muted: string;
  accent: string;
  line: string;
  radius: string;
  shadow: string;
  swatches?: readonly string[];
}

export interface ThemePalette {
  grid: string;
  axis: string;
  tick: string;
  tooltipBg: string;
  tooltipBorder: string;
  tooltipText: string;
  tooltipShadow: string;
  series: readonly string[];
}

export interface ThemeMeta {
  id: ThemeId;
  name: string;
  nameEn: string;
  tag: string;
  description: string;
  descriptionEn: string;
  colorScheme: 'light' | 'dark';
  metaThemeColor: string;
  preview: ThemePreview;
  palette: ThemePalette;
}

export const THEMES: readonly ThemeMeta[] = [
  {
    id: 'brutalist',
    name: '브루탈리스트 모노톤',
    nameEn: 'Brutalist Monotone',
    tag: 'DEFAULT',
    description: '기본 브랜드 컬러(#F4F4EE · #141414), 굵은 먹선, 하드 섀도우 기본 스타일',
    descriptionEn: 'Base brand colors (#F4F4EE · #141414), bold lines and hard shadows',
    colorScheme: 'light',
    metaThemeColor: '#141414',
    preview: {
      paper: '#F4F4EE',
      surface: '#FFFFFF',
      ink: '#141414',
      muted: '#EAEAE2',
      accent: '#141414',
      line: '#141414',
      radius: '4px',
      shadow: '3px 3px 0 #141414',
    },
    palette: {
      grid: '#D5D5CC',
      axis: '#141414',
      tick: '#525252',
      tooltipBg: '#FFFFFF',
      tooltipBorder: '#141414',
      tooltipText: '#141414',
      tooltipShadow: '3px 3px 0 #141414',
      series: ['#141414', '#303030', '#4F4F4F', '#6E6E6E', '#8C8C8C', '#A8A8A8', '#C8C8C4'],
    },
  },
  {
    id: 'brutalist-muted',
    name: '브루탈리즘 · 뮤트 잉크',
    nameEn: 'Brutalism · Muted Ink',
    tag: 'MUTED',
    description: '브루탈리스트 모노톤 골격에 차분한 인쇄 잉크 컬러 팔레트 조합',
    descriptionEn: 'Calm print-ink palette on the brutalist monotone frame',
    colorScheme: 'light',
    metaThemeColor: '#141414',
    preview: {
      paper: '#F4F4EE',
      surface: '#FFFFFF',
      ink: '#141414',
      muted: '#EAEAE2',
      accent: '#2F5D8A',
      line: '#141414',
      radius: '4px',
      shadow: '3px 3px 0 #141414',
      swatches: ['#2F5D8A', '#2B7553', '#C26B3A', '#6A558E', '#B04646'],
    },
    palette: {
      grid: '#D5D5CC',
      axis: '#141414',
      tick: '#525252',
      tooltipBg: '#FFFFFF',
      tooltipBorder: '#141414',
      tooltipText: '#141414',
      tooltipShadow: '3px 3px 0 #141414',
      series: ['#2F5D8A', '#2B7553', '#538A6C', '#C26B3A', '#6A558E', '#B04646', '#357C8A'],
    },
  },
  {
    id: 'brutalist-pastel',
    name: '브루탈리즘 · 파스텔',
    nameEn: 'Brutalism · Pastel',
    tag: 'PASTEL',
    description: '브루탈리스트 모노톤 보더 위에 부드러운 파스텔 팔레트 조합',
    descriptionEn: 'Soft pastel palette over brutalist monotone borders',
    colorScheme: 'light',
    metaThemeColor: '#141414',
    preview: {
      paper: '#F4F4EE',
      surface: '#FFFFFF',
      ink: '#141414',
      muted: '#EAEAE2',
      accent: '#7FB3F5',
      line: '#141414',
      radius: '4px',
      shadow: '3px 3px 0 #141414',
      swatches: ['#93C5FD', '#86EFAC', '#FDBA74', '#C4B5FD', '#FDA4AF'],
    },
    palette: {
      grid: '#D5D5CC',
      axis: '#141414',
      tick: '#525252',
      tooltipBg: '#FFFFFF',
      tooltipBorder: '#141414',
      tooltipText: '#141414',
      tooltipShadow: '3px 3px 0 #141414',
      series: ['#93C5FD', '#86EFAC', '#A7F3D0', '#FDBA74', '#C4B5FD', '#FDA4AF', '#FDE047'],
    },
  },
  {
    id: 'brutalist-dark',
    name: '다크 브루탈리즘',
    nameEn: 'Dark Brutalism',
    tag: 'DARK',
    description: '어두운 차콜 바탕과 크림색 보더의 고대비 모노톤 야간 모드',
    descriptionEn: 'High-contrast monotone night mode with charcoal base and cream borders',
    colorScheme: 'dark',
    metaThemeColor: '#0F0F0E',
    preview: {
      paper: '#0F0F0E',
      surface: '#1A1A18',
      ink: '#F2F2ED',
      muted: '#262622',
      accent: '#F2F2ED',
      line: '#E6E6DF',
      radius: '4px',
      shadow: '3px 3px 0 #E6E6DF',
    },
    palette: {
      grid: '#33332E',
      axis: '#E6E6DF',
      tick: '#A3A39B',
      tooltipBg: '#1A1A18',
      tooltipBorder: '#E6E6DF',
      tooltipText: '#F2F2ED',
      tooltipShadow: '3px 3px 0 #E6E6DF',
      series: ['#F2F2ED', '#D4D4CC', '#B6B6AC', '#98988E', '#7A7A71', '#5C5C54', '#42423B'],
    },
  },
  {
    id: 'paper',
    name: '아카이브 페이퍼',
    nameEn: 'Archive Paper',
    tag: 'EDITORIAL',
    description: '따뜻한 미색 종이 질감과 얇은 괘선 중심의 인쇄 장부 스타일',
    descriptionEn: 'Warm off-white paper texture with thin ruled lines, print-ledger style',
    colorScheme: 'light',
    metaThemeColor: '#1F1D1A',
    preview: {
      paper: '#F6F1E7',
      surface: '#FFFCF6',
      ink: '#1F1D1A',
      muted: '#EAE2D3',
      accent: '#2B2620',
      line: '#3D3730',
      radius: '4px',
      shadow: 'none',
    },
    palette: {
      grid: '#DCD2C0',
      axis: '#3D3730',
      tick: '#685F54',
      tooltipBg: '#FFFCF6',
      tooltipBorder: '#3D3730',
      tooltipText: '#1F1D1A',
      tooltipShadow: 'none',
      series: ['#1F1D1A', '#3D362E', '#5B5146', '#786B5B', '#968877', '#B4A796', '#D2C7B8'],
    },
  },
  {
    id: 'cobalt',
    name: '스위스 코발트',
    nameEn: 'Swiss Cobalt',
    tag: 'CLEAN',
    description: '밝은 뉴트럴 바탕에 절제된 코발트 블루 포인트의 모던 그리드',
    descriptionEn: 'Modern grid with restrained cobalt blue accents on a bright neutral base',
    colorScheme: 'light',
    metaThemeColor: '#1D4ED8',
    preview: {
      paper: '#F3F5F9',
      surface: '#FFFFFF',
      ink: '#111827',
      muted: '#E8EDF5',
      accent: '#1D4ED8',
      line: '#CBD5E1',
      radius: '8px',
      shadow: 'none',
    },
    palette: {
      grid: '#E2E8F0',
      axis: '#94A3B8',
      tick: '#475569',
      tooltipBg: '#FFFFFF',
      tooltipBorder: '#1D4ED8',
      tooltipText: '#111827',
      tooltipShadow: 'none',
      series: ['#1D4ED8', '#0F172A', '#334155', '#3B82F6', '#64748B', '#94A3B8', '#CBD5E1'],
    },
  },
] as const;

export function isValidThemeId(value: unknown): value is ThemeId {
  return typeof value === 'string' && (THEME_IDS as readonly string[]).includes(value);
}

export function getThemeMeta(id: ThemeId): ThemeMeta {
  const found = THEMES.find((theme) => theme.id === id);
  return found ?? THEMES[0]!;
}

export function applyTheme(theme: ThemeId, target?: HTMLElement | null): void {
  if (typeof document === 'undefined') return;
  const el = target ?? document.documentElement;
  el.setAttribute('data-theme', theme);

  if (!target) {
    const meta = getThemeMeta(theme);
    const metaTags = document.querySelectorAll('meta[name="theme-color"]');
    metaTags.forEach((tag) => tag.setAttribute('content', meta.metaThemeColor));
  }
}

export function getStoredTheme(
  storageKey: string = THEME_STORAGE_KEY,
  fallback: ThemeId = DEFAULT_THEME
): ThemeId {
  if (typeof window === 'undefined') return fallback;
  try {
    const saved = window.localStorage.getItem(storageKey);
    return isValidThemeId(saved) ? saved : fallback;
  } catch {
    return fallback;
  }
}

export function setStoredTheme(
  theme: ThemeId,
  storageKey: string = THEME_STORAGE_KEY
): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(storageKey, theme);
  } catch {
    // Ignore storage quota or privacy-mode errors.
  }
}

/**
 * Returns a small inline script that applies the stored theme to <html>
 * before first paint, preventing a theme flash / hydration mismatch in SSR
 * apps. Render it in <head> (e.g. Next.js app/layout.tsx) and add
 * suppressHydrationWarning to the <html> element.
 */
export function getThemeInitScript(
  storageKey: string = THEME_STORAGE_KEY,
  fallback: ThemeId = DEFAULT_THEME
): string {
  const ids = JSON.stringify(THEME_IDS);
  return `(function(){try{var t=localStorage.getItem(${JSON.stringify(storageKey)});if(${ids}.indexOf(t)===-1)t=${JSON.stringify(fallback)};document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme',${JSON.stringify(fallback)});}})();`;
}
