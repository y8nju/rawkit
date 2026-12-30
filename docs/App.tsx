import { useEffect, useState, type ReactNode } from 'react';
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
  Separator,
  Statistic,
  THEMES,
  Tag,
  useTheme,
} from '../src/index.js';
import { CATEGORIES, COMPONENTS, findComponent } from './registry.js';
import { CSS_CLASSES } from './classes.js';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  return (
    <div className="docs-theme-switcher" role="radiogroup" aria-label="테마">
      {THEMES.map((item) => (
        <button
          key={item.id}
          type="button"
          role="radio"
          aria-checked={theme === item.id}
          className={`docs-theme-btn${theme === item.id ? ' docs-theme-btn--active' : ''}`}
          onClick={() => setTheme(item.id)}
          title={item.name}
        >
          <span
            className="docs-theme-swatch"
            style={{
              backgroundColor: item.preview.paper,
              borderColor: item.preview.line,
            }}
          >
            <span style={{ backgroundColor: item.preview.accent }} />
          </span>
          <span className="docs-theme-label">{item.tag}</span>
        </button>
      ))}
    </div>
  );
}

function Layout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);
  return (
    <div className="docs-shell">
      <header className="docs-topbar">
        <Link to="/" className="docs-logo">
          rawkit<span className="docs-logo-dot">.</span>
        </Link>
        <button
          type="button"
          className="docs-menu-btn"
          aria-expanded={menuOpen}
          aria-label="메뉴 열기/닫기"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
        <div className={`docs-topbar-menu${menuOpen ? ' docs-topbar-menu--open' : ''}`}>
        <nav className="docs-topnav" aria-label="주요 메뉴">
          <NavLink to="/docs" className={({ isActive }) => (isActive ? 'docs-topnav-link docs-topnav-link--active' : 'docs-topnav-link')}>
            문서
          </NavLink>
          <NavLink to="/components" className={({ isActive }) => (isActive ? 'docs-topnav-link docs-topnav-link--active' : 'docs-topnav-link')}>
            컴포넌트
          </NavLink>
          <NavLink to="/themes" className={({ isActive }) => (isActive ? 'docs-topnav-link docs-topnav-link--active' : 'docs-topnav-link')}>
            테마
          </NavLink>
          <a
            className="docs-topnav-link"
            href="https://github.com/y8nju/rawkit"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
        </nav>
        <div className="docs-topbar-theme">
          <ThemeSwitcher />
        </div>
        </div>
      </header>
      {children}
      <footer className="docs-footer">
        <Separator />
        <p>
          rawkit — 브루탈리즘 React 컴포넌트 라이브러리 · MIT License ·{' '}
          <a href="https://github.com/y8nju/rawkit" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </p>
      </footer>
    </div>
  );
}

function Sidebar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  return (
    <aside className="docs-sidebar">
      <button
        type="button"
        className="docs-sidebar-toggle"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        목차 {open ? '▴' : '▾'}
      </button>
      <nav aria-label="문서 목차" className={open ? 'docs-sidebar-nav docs-sidebar-nav--open' : 'docs-sidebar-nav'}>
        <p className="docs-sidebar-heading">시작하기</p>
        <NavLink to="/docs" end className={({ isActive }) => (isActive ? 'docs-nav-link docs-nav-link--active' : 'docs-nav-link')}>
          소개
        </NavLink>
        <NavLink to="/docs/installation" className={({ isActive }) => (isActive ? 'docs-nav-link docs-nav-link--active' : 'docs-nav-link')}>
          설치
        </NavLink>
        <NavLink to="/themes" className={({ isActive }) => (isActive ? 'docs-nav-link docs-nav-link--active' : 'docs-nav-link')}>
          테마
        </NavLink>
        {CATEGORIES.map((category) => (
          <div key={category}>
            <p className="docs-sidebar-heading">{category}</p>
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
  return (
    <div className="docs-layout">
      <Sidebar />
      <main className="docs-main">{children}</main>
    </div>
  );
}

function Code({ children }: { children: string }) {
  return (
    <pre className="docs-code">
      <code>{children}</code>
    </pre>
  );
}

function HomePage() {
  return (
    <main className="docs-home">
      <section className="docs-hero">
        <Badge numeric>컴포넌트 {COMPONENTS.length}종 · 테마 6종 · 의존성 0</Badge>
        <h1 className="docs-hero-title">
          굵은 먹선,
          <br />
          하드 섀도우,
          <br />
          <span className="docs-hero-accent">rawkit.</span>
        </h1>
        <p className="docs-lead">
          rawkit은 런타임 의존성이 없는 브루탈리즘 React 컴포넌트
          라이브러리예요. Tailwind 없이 순수 CSS 토큰으로 동작하고, 토큰만
          바꿔 6가지 테마로 전환됩니다. shadcn/ui처럼 소스를 복사해 쓰는
          방식도 지원해요.
        </p>
        <div className="docs-row">
          <Link to="/docs/installation">
            <Button size="lg">시작하기</Button>
          </Link>
          <Link to="/components">
            <Button size="lg" variant="secondary">
              컴포넌트 둘러보기
            </Button>
          </Link>
        </div>
        <Code>{'npm install rawkit'}</Code>
      </section>

      <section className="docs-home-section">
        <div className="docs-stats">
          <Statistic label="컴포넌트" value={COMPONENTS.length} suffix="종" />
          <Statistic label="내장 테마" value={6} suffix="종" />
          <Statistic label="런타임 의존성" value={0} />
          <Statistic label="테스트" value={20} suffix="개" delta="전부 통과" deltaTone="positive" />
        </div>
      </section>

      <section className="docs-home-section">
        <div className="docs-feature-grid">
          <Link to="/themes" className="docs-component-card">
            <span className="docs-component-name">테마 6종</span>
            <span className="docs-component-desc">
              data-theme 하나로 전환되는 토큰 테마를 둘러보세요.
            </span>
          </Link>
          <Link to="/components" className="docs-component-card">
            <span className="docs-component-name">컴포넌트 {COMPONENTS.length}종</span>
            <span className="docs-component-desc">
              폼, 데이터 표시, 오버레이까지 카테고리별로 정리했어요.
            </span>
          </Link>
          <Link to="/docs/installation" className="docs-component-card">
            <span className="docs-component-name">설치 가이드</span>
            <span className="docs-component-desc">
              npm 설치부터 SSR 테마 설정, 복사해 쓰기까지.
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}

function ThemeGrid() {
  return (
    <div className="docs-theme-grid">
      {THEMES.map((item) => (
        <div key={item.id} className="docs-theme-card" data-theme={item.id}>
          <div className="docs-theme-card-head">
            <strong>{item.name}</strong>
            <Badge size="sm">{item.tag}</Badge>
          </div>
          <p>{item.description}</p>
          <div className="docs-row">
            <Button size="sm">버튼</Button>
            <Button size="sm" variant="secondary">
              보조
            </Button>
            <Tag tone="accent">태그</Tag>
          </div>
          <code className="docs-theme-id">data-theme="{item.id}"</code>
        </div>
      ))}
    </div>
  );
}

function ComponentGrid() {
  return (
    <>
      {CATEGORIES.map((category) => (
        <div key={category} className="docs-category">
          <h3 className="docs-category-title">{category}</h3>
          <div className="docs-component-grid">
            {COMPONENTS.filter((c) => c.category === category).map((c) => (
              <Link key={c.slug} to={`/components/${c.slug}`} className="docs-component-card">
                <span className="docs-component-name">{c.name}</span>
                <span className="docs-component-desc">{c.description}</span>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

function IntroPage() {
  return (
    <article>
      <h1 className="docs-page-title">소개</h1>
      <p className="docs-lead">
        rawkit은 브루탈리즘 디자인 시스템을 재사용 가능한 React 컴포넌트
        라이브러리와 CSS 토큰 패키지로 구현한 디자인 시스템이에요.
      </p>
      <ul className="docs-list">
        <li><strong>의존성 0</strong> — react peer dependency만으로 동작해요.</li>
        <li><strong>순수 CSS 토큰</strong> — Tailwind 없이 CSS 변수로 테마를 바꿔요.</li>
        <li><strong>테마 6종</strong> — data-theme 속성 하나로 즉시 전환돼요.</li>
        <li><strong>복사해 쓰기</strong> — shadcn/ui처럼 필요한 파일만 복사할 수 있어요.</li>
        <li><strong>접근성 기본기</strong> — 포커스 트랩, aria 속성, 키보드 이동을 갖췄어요.</li>
      </ul>
      <Alert tone="positive" title="이 가이드 자체가 rawkit으로 만들어졌어요">
        상단 테마 스위처를 누르면 모든 페이지와 데모가 즉시 전환돼요.
      </Alert>
    </article>
  );
}

function InstallationPage() {
  return (
    <article>
      <h1 className="docs-page-title">설치</h1>
      <h2 className="docs-h2">패키지 설치</h2>
      <Code>{'npm install rawkit'}</Code>
      <h2 className="docs-h2">스타일 불러오기</h2>
      <Code>{`// 앱 진입점에서 한 번 import
import 'rawkit/styles.css';

// 전역 스타일이 충돌하면 base.css를 빼고 분리 import
import 'rawkit/tokens.css';
import 'rawkit/components.css';`}</Code>
      <h2 className="docs-h2">사용하기</h2>
      <Code>{`import { Button, ThemeProvider } from 'rawkit';

export function App() {
  return (
    <ThemeProvider defaultTheme="brutalist">
      <Button>시작하기</Button>
    </ThemeProvider>
  );
}`}</Code>
      <h2 className="docs-h2">SSR 테마 깜빡임 방지</h2>
      <p className="docs-text">
        Next.js 같은 SSR 환경에서는 <code>getThemeInitScript()</code>를{' '}
        <code>&lt;head&gt;</code>에 넣어 첫 페인트 전에 저장된 테마를
        적용하고, <code>&lt;html&gt;</code>에{' '}
        <code>suppressHydrationWarning</code>을 지정하세요.
      </p>
      <Code>{`import { getThemeInitScript, ThemeProvider } from 'rawkit';

export default function RootLayout({ children }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: getThemeInitScript() }} />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}`}</Code>
      <h2 className="docs-h2">복사해 쓰기</h2>
      <p className="docs-text">
        패키지를 설치하지 않고 <code>src/styles/</code>,{' '}
        <code>src/utils/</code>, 필요한 컴포넌트 파일만 프로젝트로 복사해
        커스터마이징할 수도 있어요.
      </p>
    </article>
  );
}

function ThemesPage() {
  return (
    <article>
      <h1 className="docs-page-title">테마</h1>
      <p className="docs-lead">
        <code>data-theme</code> 속성 하나로 전환됩니다. 특정 영역만 다른
        테마로 중첩할 수도 있어요.
      </p>
      <Code>{`<html data-theme="cobalt">\n\n<div data-theme="paper">\n  이 영역만 페이퍼 테마\n</div>`}</Code>
      <ThemeGrid />
    </article>
  );
}

function ComponentsPage() {
  return (
    <article>
      <h1 className="docs-page-title">컴포넌트</h1>
      <p className="docs-lead">
        총 {COMPONENTS.length}종. 각 컴포넌트 페이지에서 라이브 데모와 코드,
        props를 확인할 수 있어요.
      </p>
      <ComponentGrid />
    </article>
  );
}

function ComponentPage() {
  const { slug } = useParams();
  const entry = findComponent(slug);
  if (!entry) return <Navigate to="/components" replace />;
  const Demo = entry.demo;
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
        <p className="docs-eyebrow">{entry.category}</p>
        <h1 className="docs-page-title">{entry.name}</h1>
        <p className="docs-lead">{entry.description}</p>

        <div className="docs-preview" id="preview">
          <Demo />
        </div>

        <h2 className="docs-h2" id="usage">사용법</h2>
        <p className="docs-text">컴포넌트를 import해서 사용하세요.</p>
        <Code>{`import { ${importName} } from 'rawkit';`}</Code>
        <Code>{entry.code}</Code>

        <h2 className="docs-h2" id="api-reference">API 레퍼런스</h2>
        <h3 className="docs-h3">{entry.name} Props</h3>
        <div className="docs-api">
          {entry.props.map((prop) => (
            <details key={prop.name} className="docs-api-row">
              <summary>
                <code className="docs-api-name">{prop.name}</code>
                <code className="docs-api-type">{prop.type}</code>
                <code className="docs-api-default">{prop.defaultValue ?? '—'}</code>
              </summary>
              <div className="docs-api-body">
                <p>
                  <span className="docs-api-label">설명</span>
                  {prop.description ?? '기본 HTML 속성과 함께 전달돼요.'}
                </p>
                <p>
                  <span className="docs-api-label">타입</span>
                  <code>{prop.type}</code>
                </p>
                <p>
                  <span className="docs-api-label">기본값</span>
                  <code>{prop.defaultValue ?? '—'}</code>
                </p>
              </div>
            </details>
          ))}
        </div>
        <p className="docs-text">
          그 외 기본 HTML 속성은 루트 요소로 그대로 전달돼요. 전체 타입은{' '}
          <code>{entry.name}Props</code>를 참고하세요.
        </p>

        {classes.length > 0 && (
          <>
            <h3 className="docs-h3">CSS 클래스</h3>
            <p className="docs-text">
              스타일을 덮어쓸 때 사용할 수 있는 클래스예요.
            </p>
            <div className="docs-props-wrap">
              <table className="docs-props">
                <thead>
                  <tr>
                    <th>클래스</th>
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
      <aside className="docs-toc" aria-label="이 페이지 목차">
        <p className="docs-sidebar-heading">이 페이지</p>
        <a href="#preview" className="docs-toc-link">미리보기</a>
        <a href="#usage" className="docs-toc-link">사용법</a>
        <a href="#api-reference" className="docs-toc-link">API 레퍼런스</a>
      </aside>
    </div>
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
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
