// @vitest-environment jsdom
import { readFileSync } from 'node:fs';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { getThemeInitScript } from '../src/theme/themes.js';
import { ThemeProvider, useTheme } from '../src/theme/ThemeProvider.js';

afterEach(() => {
  cleanup();
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
});

describe('getThemeInitScript', () => {
  it('applies the stored theme before paint', () => {
    localStorage.setItem('rawkit_theme_v1', 'cobalt');
    eval(getThemeInitScript());
    expect(document.documentElement.getAttribute('data-theme')).toBe('cobalt');
  });

  it('falls back for invalid stored values', () => {
    localStorage.setItem('rawkit_theme_v1', 'nope');
    eval(getThemeInitScript());
    expect(document.documentElement.getAttribute('data-theme')).toBe('brutalist');
  });
});

function ThemeProbe() {
  const { theme } = useTheme();
  return <span>{theme}</span>;
}

describe('ThemeProvider', () => {
  it('syncs the stored theme after mount', () => {
    localStorage.setItem('rawkit_theme_v1', 'paper');
    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>
    );
    expect(screen.getByText('paper')).toBeTruthy();
    expect(document.documentElement.getAttribute('data-theme')).toBe('paper');
  });
});

describe('tokens.css', () => {
  const css = readFileSync('src/styles/tokens.css', 'utf-8');

  it('muted and pastel themes define a visible accent', () => {
    for (const id of ['brutalist-muted', 'brutalist-pastel']) {
      const block = css.split(`[data-theme="${id}"] {`)[1]?.split('}')[0] ?? '';
      expect(block).toContain('--accent:');
      expect(block).toContain('--accent-ink:');
    }
  });

  it('contains no global element styles', () => {
    expect(css).not.toContain(':where(body)');
    expect(css).not.toContain('::-webkit-scrollbar');
  });
});
