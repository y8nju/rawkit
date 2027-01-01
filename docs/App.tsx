import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Link,
  NavLink,
  Navigate,
  Route,
  Routes,
  useLocation,
  useParams,
} from 'react-router-dom';
import {
  Alert,
  Badge,
  Button,
  DropdownMenu,
  Separator,
  Statistic,
  THEMES,
  Tag,
  useTheme,
} from '../src/index.js';
import { CATEGORIES, COMPONENTS, findComponent } from './registry.js';
import { EXAMPLES, findExample } from './examples.js';
import { CSS_CLASSES } from './classes.js';
import { CATEGORY_EN, STRINGS, type Lang } from './i18n.js';

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: 'ko',
  setLang: () => {},
});

function useLang() {
  const { lang, setLang } = useContext(LangContext);
  return { lang, setLang, t: STRINGS[lang] };
}

function categoryLabel(category: string, lang: Lang): string {
  return lang === 'en' ? (CATEGORY_EN[category] ?? category) : category;
}

type Section = 'docs' | 'components' | 'examples' | 'themes' | 'home';

function sectionOf(pathname: string): Section {
  if (pathname === '/docs' || pathname.startsWith('/docs/')) return 'docs';
  if (pathname === '/components' || pathname.startsWith('/components/')) return 'components';
  if (pathname === '/examples' || pathname.startsWith('/examples/')) return 'examples';
  if (pathname === '/themes' || pathname.startsWith('/themes/')) return 'themes';
  return 'home';
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function ThemeSwitcher() {
  const { lang, t } = useLang();
  const { theme, setTheme } = useTheme();
  const current = THEMES.find((item) => item.id === theme) ?? THEMES[0];
  return (
    <DropdownMenu
      align="end"
      trigger={
        <button type="button" className="docs-theme-dropdown" aria-label={t.themeSwitcher} title={lang === 'en' ? current.nameEn : current.name}>
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M10 2a8 8 0 0 1 0 16Z" fill="currentColor" />
          </svg>
        </button>
      }
      items={THEMES.map((item) => ({
        key: item.id,
        icon: (
          <span
            className="docs-theme-swatch docs-theme-swatch--menu"
            style={{
              backgroundColor: item.preview.paper,
              borderColor: item.preview.line,
            }}
          >
            <span style={{ backgroundColor: item.preview.accent }} />
          </span>
        ),
        label: `${item.id === theme ? '✓ ' : ''}${lang === 'en' ? item.nameEn : item.name} (${item.tag})`,
        onSelect: () => setTheme(item.id),
      }))}
    />
  );
}

function GitHubIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

function Layout({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      return localStorage.getItem('rawkit_docs_lang') === 'en' ? 'en' : 'ko';
    } catch {
      return 'ko';
    }
  });
  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem('rawkit_docs_lang', next);
    } catch {
      // ignore
    }
  };
  const t = STRINGS[lang];
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.docTitle;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t.metaDescription);
  }, [lang, t]);
  return (
    <LangContext.Provider value={{ lang, setLang }}>
    <div className="docs-shell">
      <header className="docs-topbar">
        <Link to="/" className="docs-logo">
          rawkit<span className="docs-logo-dot">.</span>
        </Link>
        <button
          type="button"
          className="docs-menu-btn"
          aria-expanded={menuOpen}
          aria-label={t.menu}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
        <div className={`docs-topbar-menu${menuOpen ? ' docs-topbar-menu--open' : ''}`}>
        <nav className="docs-topnav" aria-label={t.docs}>
          {([
            { section: 'docs', to: '/docs', label: t.docs },
            { section: 'components', to: '/components', label: t.components },
            { section: 'themes', to: '/themes', label: t.themes },
            { section: 'examples', to: '/examples', label: t.examples },
          ] as const).map((item) => (
            <Link
              key={item.section}
              to={item.to}
              aria-current={sectionOf(pathname) === item.section ? 'page' : undefined}
              className={sectionOf(pathname) === item.section ? 'docs-topnav-link docs-topnav-link--active' : 'docs-topnav-link'}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="docs-topbar-theme">
          <a
            className="docs-github-link"
            href="https://github.com/y8nju/rawkit"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            title="GitHub"
          >
            <GitHubIcon />
          </a>
          <span className="docs-header-divider" aria-hidden="true" />
          <button
            type="button"
            className="docs-lang-btn"
            onClick={() => setLang(lang === 'ko' ? 'en' : 'ko')}
            aria-label={t.switchLanguage}
          >
            {lang === 'ko' ? 'EN' : 'KO'}
          </button>
          <span className="docs-header-divider" aria-hidden="true" />
          <ThemeSwitcher />
        </div>
        </div>
      </header>
      {children}
      <footer className="docs-footer">
        <Separator />
        <p>
          {t.footer}
          <a href="https://github.com/y8nju/rawkit" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </p>
      </footer>
    </div>
    </LangContext.Provider>
  );
}

function Sidebar() {
  const { lang, t } = useLang();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  const section = sectionOf(pathname);
  // 테마 페이지는 헤더 nav로 충분해 사이드바를 비운다.
  if (section === 'themes' || section === 'home') return null;
  return (
    <aside className="docs-sidebar">
      <button
        type="button"
        className="docs-sidebar-toggle"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {t.toc} {open ? '▴' : '▾'}
      </button>
      <nav aria-label={t.sidebarNavLabel} className={open ? 'docs-sidebar-nav docs-sidebar-nav--open' : 'docs-sidebar-nav'}>
        {section === 'docs' && (
          <>
            <p className="docs-sidebar-heading">{t.gettingStarted}</p>
            <NavLink to="/docs" end className={({ isActive }) => (isActive ? 'docs-nav-link docs-nav-link--active' : 'docs-nav-link')}>
              {t.introduction}
            </NavLink>
            <NavLink to="/docs/installation" className={({ isActive }) => (isActive ? 'docs-nav-link docs-nav-link--active' : 'docs-nav-link')}>
              {t.installation}
            </NavLink>
          </>
        )}
        {section === 'examples' && (
          <>
            <p className="docs-sidebar-heading">{t.examples}</p>
            <NavLink to="/examples" end className={({ isActive }) => (isActive ? 'docs-nav-link docs-nav-link--active' : 'docs-nav-link')}>
              {t.examples}
            </NavLink>
            {EXAMPLES.map((e) => (
              <NavLink
                key={e.slug}
                to={`/examples/${e.slug}`}
                className={({ isActive }) => (isActive ? 'docs-nav-link docs-nav-link--active' : 'docs-nav-link')}
              >
                {e.title[lang]}
              </NavLink>
            ))}
          </>
        )}
        {section === 'components' &&
          CATEGORIES.map((category) => (
            <div key={category}>
              <p className="docs-sidebar-heading">{categoryLabel(category, lang)}</p>
              {COMPONENTS.filter((c) => c.category === category).map((c) => (
                <NavLink
                  key={c.slug}
                  to={`/components/${c.slug}`}
                  className={({ isActive }) => (isActive ? 'docs-nav-link docs-nav-link--active' : 'docs-nav-link')}
                >
                  {c.name}
                </NavLink>
              ))}
            </div>
          ))}
      </nav>
    </aside>
  );
}

function DocsLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const solo = sectionOf(pathname) === 'themes';
  return (
    <div className={solo ? 'docs-layout docs-layout--solo' : 'docs-layout'}>
      <Sidebar />
      <main className="docs-main">{children}</main>
    </div>
  );
}

function CopyButton({ text }: { text: string }) {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement('textarea');
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  };
  return (
    <button
      type="button"
      className="docs-copy-btn"
      onClick={copy}
      aria-label={copied ? t.copiedCode : t.copyCode}
      title={copied ? t.copiedCode : t.copyCode}
    >
      {copied ? (
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="m2.5 8.5 3.5 3.5 7-8" />
        </svg>
      ) : (
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="5" y="5" width="9" height="9" rx="1.5" />
          <path d="M11 5V3.5A1.5 1.5 0 0 0 9.5 2h-6A1.5 1.5 0 0 0 2 3.5v6A1.5 1.5 0 0 0 3.5 11H5" />
        </svg>
      )}
    </button>
  );
}

function Code({ children }: { children: string }) {
  return (
    <div className="docs-code-wrap">
      <CopyButton text={children} />
      <pre className="docs-code">
        <code>{children}</code>
      </pre>
    </div>
  );
}

const PACKAGE_MANAGERS = ['pnpm', 'npm', 'yarn', 'bun'] as const;
type PackageManager = (typeof PACKAGE_MANAGERS)[number];

const INSTALL_COMMANDS: Record<PackageManager, string> = {
  pnpm: 'pnpm add github:y8nju/rawkit',
  npm: 'npm install github:y8nju/rawkit',
  yarn: 'yarn add github:y8nju/rawkit',
  bun: 'bun add github:y8nju/rawkit',
};

function InstallCommand() {
  const { t } = useLang();
  const [pm, setPm] = useState<PackageManager>(() => {
    try {
      const saved = localStorage.getItem('rawkit_docs_pm');
      return (PACKAGE_MANAGERS as readonly string[]).includes(saved ?? '')
        ? (saved as PackageManager)
        : 'npm';
    } catch {
      return 'npm';
    }
  });
  const select = (next: PackageManager) => {
    setPm(next);
    try {
      localStorage.setItem('rawkit_docs_pm', next);
    } catch {
      // ignore
    }
  };
  const command = INSTALL_COMMANDS[pm];
  return (
    <div className="docs-command">
      <div className="docs-command-head">
        <span className="docs-command-icon" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="m3 4 4 4-4 4" />
            <path d="M8.5 12.5H13" />
          </svg>
        </span>
        <div className="docs-command-chips" role="group" aria-label={t.packageManager}>
          {PACKAGE_MANAGERS.map((name) => (
            <button
              key={name}
              type="button"
              className={name === pm ? 'docs-command-chip docs-command-chip--active' : 'docs-command-chip'}
              aria-pressed={name === pm}
              onClick={() => select(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <CopyButton text={command} />
      </div>
      <pre className="docs-command-body">
        <code>{command}</code>
      </pre>
    </div>
  );
}

function HomePage() {
  const { t } = useLang();
  return (
    <main className="docs-home">
      <section className="docs-hero">
        <Badge numeric>{t.heroBadge(COMPONENTS.length)}</Badge>
        <h1 className="docs-hero-title">
          {t.heroTitle1}
          <br />
          {t.heroTitle2}
          <br />
          <span className="docs-hero-accent">rawkit.</span>
        </h1>
        <p className="docs-lead">{t.heroLead}</p>
        <div className="docs-row">
          <Link to="/docs/installation">
            <Button size="lg">{t.getStarted}</Button>
          </Link>
          <Link to="/components">
            <Button size="lg" variant="secondary">
              {t.browseComponents}
            </Button>
          </Link>
        </div>
        <InstallCommand />
      </section>

      <section className="docs-home-section">
        <div className="docs-stats">
          <Statistic label={t.statComponents} value={COMPONENTS.length} suffix={t.unitKinds} />
          <Statistic label={t.statThemes} value={6} suffix={t.unitKinds} />
          <Statistic label={t.statDeps} value={0} />
          <Statistic label={t.statTests} value={20} suffix={t.unitCount} delta={t.testsPass} deltaTone="positive" />
        </div>
      </section>

      <section className="docs-home-section">
        <div className="docs-feature-grid">
          <Link to="/themes" className="docs-component-card">
            <span className="docs-component-name">{t.cardThemes}</span>
            <span className="docs-component-desc">
              {t.cardThemesDesc}
            </span>
          </Link>
          <Link to="/components" className="docs-component-card">
            <span className="docs-component-name">{t.cardComponents(COMPONENTS.length)}</span>
            <span className="docs-component-desc">
              {t.cardComponentsDesc}
            </span>
          </Link>
          <Link to="/docs/installation" className="docs-component-card">
            <span className="docs-component-name">{t.cardInstall}</span>
            <span className="docs-component-desc">
              {t.cardInstallDesc}
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}

function ThemeGrid() {
  const { lang, t } = useLang();
  return (
    <div className="docs-theme-grid">
      {THEMES.map((item) => (
        <div key={item.id} className="docs-theme-card" data-theme={item.id}>
          <div className="docs-theme-card-head">
            <strong>{lang === 'en' ? item.nameEn : item.name}</strong>
            <Badge size="sm">{item.tag}</Badge>
          </div>
          <p>{lang === 'en' ? item.descriptionEn : item.description}</p>
          <div className="docs-row">
            <Button size="sm">{lang === 'en' ? 'Button' : '버튼'}</Button>
            <Button size="sm" variant="secondary">
              {lang === 'en' ? 'Secondary' : '보조'}
            </Button>
            <Tag tone="accent">{lang === 'en' ? 'Tag' : '태그'}</Tag>
          </div>
          <code className="docs-theme-id">data-theme="{item.id}"</code>
        </div>
      ))}
    </div>
  );
}

function ComponentGrid() {
  const { lang } = useLang();
  return (
    <>
      {CATEGORIES.map((category) => (
        <div key={category} className="docs-category">
          <h3 className="docs-category-title">{categoryLabel(category, lang)}</h3>
          <div className="docs-component-grid">
            {COMPONENTS.filter((c) => c.category === category).map((c) => (
              <Link key={c.slug} to={`/components/${c.slug}`} className="docs-component-card">
                <span className="docs-component-name">{c.name}</span>
                <span className="docs-component-desc">{lang === 'en' ? c.descriptionEn : c.description}</span>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

function IntroPage() {
  const { t } = useLang();
  return (
    <article>
      <h1 className="docs-page-title">{t.introduction}</h1>
      <p className="docs-lead">{t.introLead}</p>
      <ul className="docs-list">
        {t.introItems.map(([title, body]) => (
          <li key={title}>
            <strong>{title}</strong> — {body}
          </li>
        ))}
      </ul>
      <Alert tone="positive" title={t.introAlertTitle}>
        {t.introAlertBody}
      </Alert>
    </article>
  );
}

function InstallationPage() {
  const { lang, t } = useLang();
  return (
    <article>
      <h1 className="docs-page-title">{t.installation}</h1>
      <h2 className="docs-h2">{t.installPackage}</h2>
      <InstallCommand />
      <h2 className="docs-h2">{t.installStyles}</h2>
      <Code>{lang === 'en'
        ? `// Import once at the app entry point
import 'rawkit/styles.css';

// If global styles conflict, drop base.css and import separately
import 'rawkit/tokens.css';
import 'rawkit/components.css';`
        : `// 앱 진입점에서 한 번 import
import 'rawkit/styles.css';

// 전역 스타일이 충돌하면 base.css를 빼고 분리 import
import 'rawkit/tokens.css';
import 'rawkit/components.css';`}</Code>
      <h2 className="docs-h2">{t.installUse}</h2>
      <Code>{`import { Button, ThemeProvider } from 'rawkit';

export function App() {
  return (
    <ThemeProvider defaultTheme="brutalist">
      <Button>${lang === 'en' ? 'Get started' : '시작하기'}</Button>
    </ThemeProvider>
  );
}`}</Code>
      <h2 className="docs-h2">{t.installSsr}</h2>
      <p className="docs-text">
        {t.installSsrParts[0]}
        <code>getThemeInitScript()</code>
        {t.installSsrParts[1]}
        <code>&lt;head&gt;</code>
        {t.installSsrParts[2]}
        <code>&lt;html&gt;</code>
        {t.installSsrParts[3]}
        <code>suppressHydrationWarning</code>
        {t.installSsrParts[4]}
      </p>
      <Code>{`import { getThemeInitScript, ThemeProvider } from 'rawkit';

export default function RootLayout({ children }) {
  return (
    <html lang="${lang}" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: getThemeInitScript() }} />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}`}</Code>
      <h2 className="docs-h2">{t.installCopy}</h2>
      <p className="docs-text">{t.installCopyText}</p>
    </article>
  );
}

function ThemesPage() {
  const { lang, t } = useLang();
  return (
    <article>
      <h1 className="docs-page-title">{t.themes}</h1>
      <p className="docs-lead">{t.themesLead}</p>
      <Code>{`<html data-theme="cobalt">\n\n<div data-theme="paper">\n  ${lang === 'en' ? 'Paper theme only in this region' : '이 영역만 페이퍼 테마'}\n</div>`}</Code>
      <ThemeGrid />
    </article>
  );
}

function ComponentsPage() {
  const { t } = useLang();
  return (
    <article>
      <h1 className="docs-page-title">{t.components}</h1>
      <p className="docs-lead">{t.componentsLead(COMPONENTS.length)}</p>
      <ComponentGrid />
    </article>
  );
}

function ComponentPage() {
  const { lang, t } = useLang();
  const { slug } = useParams();
  const entry = findComponent(slug);
  if (!entry) return <Navigate to="/components" replace />;
  const importName =
    entry.slug === 'toast'
      ? 'ToastProvider, useToast'
      : entry.slug === 'card'
        ? 'Card, CardHeader, CardTitle, CardContent'
        : entry.slug === 'table'
          ? 'Table, TableHeader, TableBody, TableRow, TableHead, TableCell'
          : entry.slug === 'tabs'
            ? 'Tabs, TabsList, TabsTrigger, TabsContent'
            : entry.name;
  const classes = CSS_CLASSES[entry.slug] ?? [];
  return (
    <div className="docs-component-layout">
      <article className="docs-component-article">
        <p className="docs-eyebrow">{categoryLabel(entry.category, lang)}</p>
        <h1 className="docs-page-title">{entry.name}</h1>
        <p className="docs-lead">{lang === 'en' ? entry.descriptionEn : entry.description}</p>

        <div className="docs-preview" id="preview">
          {entry.demo(lang)}
        </div>

        <h2 className="docs-h2" id="usage">{t.usage}</h2>
        <p className="docs-text">{t.usageText}</p>
        <Code>{`import { ${importName} } from 'rawkit';`}</Code>
        <Code>{lang === 'en' ? (entry.codeEn ?? entry.code) : entry.code}</Code>

        <h2 className="docs-h2" id="api-reference">{t.apiReference}</h2>
        <h3 className="docs-h3">{entry.name} Props</h3>
        <div className="docs-api">
          {entry.props.map((prop) => (
            <details key={prop.name} className="docs-api-row">
              <summary>
                <code className="docs-api-name">{lang === 'en' ? (prop.nameEn ?? prop.name) : prop.name}</code>
                <code className="docs-api-type">{lang === 'en' ? (prop.typeEn ?? prop.type) : prop.type}</code>
                <code className="docs-api-default">{(lang === 'en' ? (prop.defaultValueEn ?? prop.defaultValue) : prop.defaultValue) ?? '—'}</code>
              </summary>
              <div className="docs-api-body">
                <p>
                  <span className="docs-api-label">{t.description}</span>
                  {(lang === 'en' ? prop.descriptionEn : prop.description) ?? t.propFallback}
                </p>
                <p>
                  <span className="docs-api-label">{t.type}</span>
                  <code>{lang === 'en' ? (prop.typeEn ?? prop.type) : prop.type}</code>
                </p>
                <p>
                  <span className="docs-api-label">{t.defaultValue}</span>
                  <code>{(lang === 'en' ? (prop.defaultValueEn ?? prop.defaultValue) : prop.defaultValue) ?? '—'}</code>
                </p>
              </div>
            </details>
          ))}
        </div>
        <p className="docs-text">
          {t.propsNote} 
          <code>{entry.name}Props</code>{t.propsNoteSuffix}
        </p>

        {classes.length > 0 && (
          <>
            <h3 className="docs-h3">{t.cssClasses}</h3>
            <p className="docs-text">
              {t.cssClassesText}
            </p>
            <div className="docs-props-wrap">
              <table className="docs-props">
                <thead>
                  <tr>
                    <th>{t.classColumn}</th>
                  </tr>
                </thead>
                <tbody>
                  {classes.map((cls) => (
                    <tr key={cls}>
                      <td>
                        <code>.{cls}</code>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </article>
      <aside className="docs-toc" aria-label={t.tocLabel}>
        <p className="docs-sidebar-heading">{t.onThisPage}</p>
        <a href="#preview" className="docs-toc-link">{t.preview}</a>
        <a href="#usage" className="docs-toc-link">{t.usage}</a>
        <a href="#api-reference" className="docs-toc-link">{t.apiReference}</a>
      </aside>
    </div>
  );
}

function ExamplesPage() {
  const { lang, t } = useLang();
  return (
    <article>
      <h1 className="docs-page-title">{t.examples}</h1>
      <p className="docs-lead">{t.examplesLead}</p>
      <div className="docs-component-grid">
        {EXAMPLES.map((e) => (
          <Link key={e.slug} to={`/examples/${e.slug}`} className="docs-component-card">
            <span className="docs-component-name">{e.title[lang]}</span>
            <span className="docs-component-desc">{e.description[lang]}</span>
          </Link>
        ))}
      </div>
    </article>
  );
}

function ExamplePage() {
  const { lang, t } = useLang();
  const { slug } = useParams();
  const entry = findExample(slug);
  if (!entry) return <Navigate to="/examples" replace />;
  return (
    <article>
      <p className="docs-eyebrow">{t.examples}</p>
      <h1 className="docs-page-title">{entry.title[lang]}</h1>
      <p className="docs-lead">{entry.description[lang]}</p>
      <div className="ex-frame">{entry.render(lang)}</div>
      <h2 className="docs-h2">{t.exampleUses}</h2>
      <div className="docs-row">
        {entry.uses.map((name) => (
          <Tag key={name} tone="muted">{name}</Tag>
        ))}
      </div>
    </article>
  );
}

export function App() {
  return (
    <Layout>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/docs"
          element={
            <DocsLayout>
              <IntroPage />
            </DocsLayout>
          }
        />
        <Route
          path="/docs/installation"
          element={
            <DocsLayout>
              <InstallationPage />
            </DocsLayout>
          }
        />
        <Route
          path="/themes"
          element={
            <DocsLayout>
              <ThemesPage />
            </DocsLayout>
          }
        />
        <Route
          path="/components"
          element={
            <DocsLayout>
              <ComponentsPage />
            </DocsLayout>
          }
        />
        <Route
          path="/components/:slug"
          element={
            <DocsLayout>
              <ComponentPage />
            </DocsLayout>
          }
        />
        <Route
          path="/examples"
          element={
            <DocsLayout>
              <ExamplesPage />
            </DocsLayout>
          }
        />
        <Route
          path="/examples/:slug"
          element={
            <DocsLayout>
              <ExamplePage />
            </DocsLayout>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
