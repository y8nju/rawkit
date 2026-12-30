import { useState, type ReactNode } from 'react';
import {
  Accordion,
  Alert,
  Avatar,
  AvatarGroup,
  Badge,
  Breadcrumb,
  Button,
  Calendar,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  DatePicker,
  Drawer,
  DropdownMenu,
  Empty,
  Input,
  InputNumber,
  Kbd,
  Modal,
  Pagination,
  Popover,
  Progress,
  RadioGroup,
  Rate,
  Segmented,
  Select,
  Separator,
  Skeleton,
  Slider,
  Spinner,
  Statistic,
  Steps,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Tag,
  Textarea,
  THEMES,
  Timeline,
  ToastProvider,
  Tooltip,
  useTheme,
  useToast,
} from '../src/index.js';

function Section({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="docs-section">
      <h2 className="docs-section-title">{title}</h2>
      {description && <p className="docs-section-desc">{description}</p>}
      {children}
    </section>
  );
}

function Demo({
  name,
  code,
  children,
  wide,
}: {
  name: string;
  code: string;
  children: ReactNode;
  wide?: boolean;
}) {
  const [showCode, setShowCode] = useState(false);
  return (
    <div className={`docs-demo${wide ? ' docs-demo--wide' : ''}`}>
      <div className="docs-demo-head">
        <span className="docs-demo-name">{name}</span>
        <button
          type="button"
          className="docs-code-toggle"
          onClick={() => setShowCode((v) => !v)}
          aria-expanded={showCode}
        >
          {showCode ? '코드 숨기기' : '</> 코드'}
        </button>
      </div>
      <div className="docs-demo-body">{children}</div>
      {showCode && (
        <pre className="docs-code">
          <code>{code}</code>
        </pre>
      )}
    </div>
  );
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

function ToastDemo() {
  const { toast } = useToast();
  return (
    <div className="docs-row">
      <Button onClick={() => toast({ title: '저장 완료', message: '변경 사항이 저장됐어요.' })}>
        기본 토스트
      </Button>
      <Button
        variant="secondary"
        onClick={() =>
          toast({ title: '오류', message: '다시 시도해 주세요.', tone: 'error' })
        }
      >
        오류 토스트
      </Button>
    </div>
  );
}

const NAV = [
  ['intro', '소개'],
  ['install', '설치'],
  ['themes', '테마'],
  ['general', '일반'],
  ['form', '폼 입력'],
  ['display', '데이터 표시'],
  ['feedback', '피드백'],
  ['navigation', '내비게이션'],
  ['overlay', '오버레이'],
] as const;

export function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [page, setPage] = useState(3);
  const [tags, setTags] = useState(['디자인', '개발', '기획']);

  return (
    <ToastProvider>
      <div className="docs-layout">
        <aside className="docs-sidebar">
          <a className="docs-logo" href="#intro">
            rawkit<span className="docs-logo-dot">.</span>
          </a>
          <p className="docs-sidebar-tagline">
            브루탈리즘 디자인 시스템
            <br />
            컴포넌트 38종 · 테마 6종
          </p>
          <nav className="docs-nav" aria-label="문서 목차">
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="docs-nav-link">
                {label}
              </a>
            ))}
          </nav>
          <div className="docs-sidebar-theme">
            <span className="rawkit-field-label">테마 전환</span>
            <ThemeSwitcher />
          </div>
        </aside>

        <main className="docs-main">
          <Section id="intro" title="rawkit">
            <p className="docs-lead">
              rawkit은 런타임 의존성이 없는 브루탈리즘 React 컴포넌트
              라이브러리예요. 굵은 먹선, 하드 섀도우, 각진 모서리라는
              골격은 그대로 두고, CSS 토큰만 바꿔 6가지 테마로 전환됩니다.
              Tailwind 없이 순수 CSS 변수로 동작하고, shadcn/ui처럼 소스를
              복사해 쓰는 방식도 지원해요.
            </p>
            <div className="docs-stats">
              <Statistic label="컴포넌트" value={38} suffix="종" />
              <Statistic label="내장 테마" value={6} suffix="종" />
              <Statistic label="런타임 의존성" value={0} />
              <Statistic label="테스트" value={20} suffix="개" delta="전부 통과" deltaTone="positive" />
            </div>
            <Alert tone="positive" title="왼쪽 테마 스위처를 눌러보세요">
              이 페이지 전체가 rawkit 컴포넌트로 만들어졌고, 테마를 바꾸면
              모든 데모가 즉시 전환돼요. 선택한 테마는 localStorage에
              저장됩니다.
            </Alert>
          </Section>

          <Section
            id="install"
            title="설치"
            description="패키지를 설치하거나, 필요한 파일만 복사해 쓸 수 있어요."
          >
            <pre className="docs-code">
              <code>{`npm install rawkit

// 앱 진입점에서 스타일 한 번 import
import 'rawkit/styles.css';

// 전역 스타일이 충돌하면 base.css를 빼고 분리 import
import 'rawkit/tokens.css';
import 'rawkit/components.css';

import { Button, ThemeProvider } from 'rawkit';`}</code>
            </pre>
            <p className="docs-text">
              SSR(Next.js 등)에서는 <code>getThemeInitScript()</code>를{' '}
              <code>&lt;head&gt;</code>에 넣어 첫 페인트 전에 저장된 테마를
              적용하면 깜빡임이 없어요. 폰트는 Pretendard와 Space Grotesk를
              권장하고, 없으면 시스템 폰트로 자연스럽게 대체됩니다.
            </p>
          </Section>

          <Section
            id="themes"
            title="테마"
            description="data-theme 속성 하나로 전환됩니다. 특정 영역만 다른 테마로 중첩할 수도 있어요."
          >
            <div className="docs-theme-grid">
              {THEMES.map((item) => (
                <div
                  key={item.id}
                  className="docs-theme-card"
                  data-theme={item.id}
                >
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
          </Section>

          <Section id="general" title="일반">
            <div className="docs-grid">
              <Demo
                name="Button"
                code={`<Button>기본</Button>\n<Button variant="secondary">보조</Button>\n<Button variant="danger">삭제</Button>\n<Button loading>저장 중</Button>`}
              >
                <div className="docs-row">
                  <Button>기본</Button>
                  <Button variant="secondary">보조</Button>
                  <Button variant="danger">삭제</Button>
                  <Button variant="ghost">고스트</Button>
                  <Button loading>저장 중</Button>
                </div>
              </Demo>
              <Demo
                name="Badge · Tag"
                code={`<Badge numeric>D-7</Badge>\n<Tag tone="accent" closable onClose={...}>디자인</Tag>`}
              >
                <div className="docs-row">
                  <Badge>기본</Badge>
                  <Badge numeric dot>
                    D-7
                  </Badge>
                  {tags.map((tag) => (
                    <Tag
                      key={tag}
                      tone="accent"
                      closable
                      onClose={() => setTags(tags.filter((t) => t !== tag))}
                    >
                      {tag}
                    </Tag>
                  ))}
                </div>
              </Demo>
              <Demo
                name="Avatar · AvatarGroup"
                code={`<AvatarGroup max={3}>\n  <Avatar fallback="김" /> ...\n</AvatarGroup>`}
              >
                <div className="docs-row">
                  <Avatar fallback="김" />
                  <Avatar fallback="AB" shape="circle" />
                  <AvatarGroup max={3}>
                    <Avatar fallback="가" />
                    <Avatar fallback="나" />
                    <Avatar fallback="다" />
                    <Avatar fallback="라" />
                    <Avatar fallback="마" />
                  </AvatarGroup>
                </div>
              </Demo>
              <Demo
                name="Kbd · Separator · Spinner"
                code={`<Kbd>⌘</Kbd> + <Kbd>K</Kbd>\n<Separator label="또는" />\n<Spinner />`}
              >
                <div className="docs-stack">
                  <div className="docs-row">
                    <Kbd>⌘</Kbd> + <Kbd>K</Kbd>
                    <Spinner size="sm" />
                    <Spinner />
                  </div>
                  <Separator label="또는" />
                </div>
              </Demo>
            </div>
          </Section>

          <Section id="form" title="폼 입력">
            <div className="docs-grid">
              <Demo
                name="Input · Textarea"
                code={`<Input label="이메일" placeholder="you@example.com" />\n<Textarea label="메모" error="필수 입력" />`}
              >
                <div className="docs-stack">
                  <Input label="이메일" placeholder="you@example.com" />
                  <Input label="금액" numeric defaultValue="1,200,000" helperText="숫자 정렬 적용" />
                  <Textarea label="메모" placeholder="내용을 입력하세요" rows={2} />
                </div>
              </Demo>
              <Demo
                name="Select · DatePicker"
                code={`<Select label="등급" options={[...]} />\n<DatePicker label="시작일" clearable />`}
              >
                <div className="docs-stack">
                  <Select
                    label="등급"
                    placeholder="선택하세요"
                    options={[
                      { value: 'a', label: 'A등급' },
                      { value: 'b', label: 'B등급' },
                    ]}
                  />
                  <DatePicker label="시작일" clearable />
                </div>
              </Demo>
              <Demo
                name="Checkbox · Switch · RadioGroup"
                code={`<Checkbox label="동의합니다" />\n<Switch label="알림" defaultChecked />\n<RadioGroup options={[...]} />`}
              >
                <div className="docs-stack">
                  <Checkbox label="이용약관에 동의합니다" defaultChecked />
                  <Switch label="푸시 알림" description="중요한 소식만 보내요" defaultChecked />
                  <RadioGroup
                    label="배송 방법"
                    orientation="horizontal"
                    defaultValue="fast"
                    options={[
                      { value: 'fast', label: '빠른 배송' },
                      { value: 'normal', label: '일반 배송' },
                    ]}
                  />
                </div>
              </Demo>
              <Demo
                name="InputNumber · Slider · Rate"
                code={`<InputNumber label="수량" min={0} max={10} />\n<Slider label="볼륨" showValue />\n<Rate allowHalf defaultValue={3.5} />`}
              >
                <div className="docs-stack">
                  <InputNumber label="수량" defaultValue={3} min={0} max={10} />
                  <Slider label="볼륨" defaultValue={60} showValue />
                  <Rate allowHalf defaultValue={3.5} />
                </div>
              </Demo>
              <Demo
                name="Segmented"
                code={`<Segmented options={[{ value: 'day', label: '일간' }, ...]} />`}
              >
                <Segmented
                  options={[
                    { value: 'day', label: '일간' },
                    { value: 'week', label: '주간' },
                    { value: 'month', label: '월간' },
                  ]}
                />
              </Demo>
              <Demo
                name="Calendar"
                code={`<Calendar value={date} onSelect={setDate} />`}
              >
                <Calendar />
              </Demo>
            </div>
          </Section>

          <Section id="display" title="데이터 표시">
            <div className="docs-grid">
              <Demo
                name="Card"
                code={`<Card>\n  <CardHeader><CardTitle>제목</CardTitle></CardHeader>\n  <CardContent>내용</CardContent>\n</Card>`}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>프로젝트 rawkit</CardTitle>
                    <CardDescription>브루탈리즘 컴포넌트 라이브러리</CardDescription>
                  </CardHeader>
                  <CardContent>
                    하드 섀도우와 굵은 보더가 기본 골격이에요.
                  </CardContent>
                </Card>
              </Demo>
              <Demo
                name="Statistic · Progress"
                code={`<Statistic label="매출" value="1,240" suffix="만원" delta="+12.4%" deltaTone="positive" />\n<Progress value={72} label="목표 달성률" showValue />`}
              >
                <div className="docs-stack">
                  <Statistic
                    label="이번 달 매출"
                    value="1,240"
                    suffix="만원"
                    delta="+12.4%"
                    deltaTone="positive"
                    description="전월 대비"
                  />
                  <Progress value={72} label="목표 달성률" showValue />
                </div>
              </Demo>
              <Demo
                name="Table"
                wide
                code={`<Table>\n  <TableHeader><TableRow><TableHead>이름</TableHead>...</TableRow></TableHeader>\n  <TableBody>...</TableBody>\n</Table>`}
              >
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>이름</TableHead>
                      <TableHead>상태</TableHead>
                      <TableHead align="right" numeric>
                        금액
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>김 rawkit</TableCell>
                      <TableCell>
                        <Badge size="sm">완료</Badge>
                      </TableCell>
                      <TableCell align="right" numeric>
                        120,000
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>이 토큰</TableCell>
                      <TableCell>
                        <Badge size="sm">진행 중</Badge>
                      </TableCell>
                      <TableCell align="right" numeric>
                        84,500
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </Demo>
              <Demo
                name="Timeline"
                code={`<Timeline items={[{ key: '1', title: '배포 완료', time: '16:30', tone: 'positive' }]} />`}
              >
                <Timeline
                  items={[
                    { key: '1', title: '배포 완료', time: '16:30', tone: 'positive', description: '컴포넌트 16종 추가' },
                    { key: '2', title: '검토 중', time: '15:47', description: '단톡방 리뷰' },
                    { key: '3', title: '레포 생성', time: '14:33', tone: 'muted' },
                  ]}
                />
              </Demo>
              <Demo
                name="Accordion"
                code={`<Accordion items={[{ value: '1', title: '질문', content: '답변' }]} />`}
              >
                <Accordion
                  items={[
                    { value: '1', title: '테마는 어떻게 바꾸나요?', content: 'data-theme 속성이나 ThemeProvider의 setTheme으로 바꿔요.' },
                    { value: '2', title: 'Tailwind가 필요한가요?', content: '아니요. 순수 CSS 변수로 동작해요.' },
                  ]}
                />
              </Demo>
              <Demo
                name="Empty · Skeleton"
                code={`<Empty title="검색 결과가 없어요" action={<Button>초기화</Button>} />\n<Skeleton lines={3} />`}
              >
                <div className="docs-stack">
                  <Empty
                    title="검색 결과가 없어요"
                    description="다른 키워드로 시도해 보세요."
                    action={<Button size="sm" variant="secondary">필터 초기화</Button>}
                  />
                  <Skeleton lines={3} />
                </div>
              </Demo>
            </div>
          </Section>

          <Section id="feedback" title="피드백">
            <div className="docs-grid">
              <Demo
                name="Alert"
                code={`<Alert tone="warning" title="주의">내용</Alert>`}
              >
                <div className="docs-stack">
                  <Alert tone="positive" title="저장 완료">
                    변경 사항이 반영됐어요.
                  </Alert>
                  <Alert tone="warning" title="주의">
                    삭제하면 되돌릴 수 없어요.
                  </Alert>
                  <Alert tone="error" title="오류" onClose={() => {}}>
                    네트워크 연결을 확인해 주세요.
                  </Alert>
                </div>
              </Demo>
              <Demo
                name="Toast"
                code={`const { toast } = useToast();\ntoast({ title: '저장 완료', message: '...' });`}
              >
                <ToastDemo />
              </Demo>
            </div>
          </Section>

          <Section id="navigation" title="내비게이션">
            <div className="docs-grid">
              <Demo
                name="Tabs"
                wide
                code={`<Tabs defaultValue="a">\n  <TabsList><TabsTrigger value="a">개요</TabsTrigger></TabsList>\n  <TabsContent value="a">내용</TabsContent>\n</Tabs>`}
              >
                <Tabs defaultValue="overview">
                  <TabsList>
                    <TabsTrigger value="overview">개요</TabsTrigger>
                    <TabsTrigger value="spec">스펙</TabsTrigger>
                    <TabsTrigger value="review">리뷰</TabsTrigger>
                  </TabsList>
                  <TabsContent value="overview">
                    화살표 키로 탭을 이동할 수 있어요.
                  </TabsContent>
                  <TabsContent value="spec">의존성 0, CSS 토큰 기반.</TabsContent>
                  <TabsContent value="review">아직 리뷰가 없어요.</TabsContent>
                </Tabs>
              </Demo>
              <Demo
                name="Breadcrumb · Pagination"
                code={`<Breadcrumb items={[{ label: '홈', href: '/' }, { label: '컴포넌트' }]} />\n<Pagination page={page} totalPages={12} onPageChange={setPage} />`}
              >
                <div className="docs-stack">
                  <Breadcrumb
                    items={[
                      { label: '홈', href: '#intro' },
                      { label: '컴포넌트', href: '#general' },
                      { label: '버튼' },
                    ]}
                  />
                  <Pagination page={page} totalPages={12} onPageChange={setPage} />
                </div>
              </Demo>
              <Demo
                name="Steps"
                wide
                code={`<Steps current={1} items={[{ key: 'a', title: '입력' }, ...]} />`}
              >
                <Steps
                  current={1}
                  items={[
                    { key: 'a', title: '정보 입력', description: '기본 정보' },
                    { key: 'b', title: '확인', description: '내용 검토' },
                    { key: 'c', title: '완료' },
                  ]}
                />
              </Demo>
            </div>
          </Section>

          <Section id="overlay" title="오버레이">
            <div className="docs-grid">
              <Demo
                name="Modal · Drawer"
                code={`<Modal open={open} onClose={close} title="제목">내용</Modal>\n<Drawer open={open} onClose={close} side="right">내용</Drawer>`}
              >
                <div className="docs-row">
                  <Button onClick={() => setModalOpen(true)}>모달 열기</Button>
                  <Button variant="secondary" onClick={() => setDrawerOpen(true)}>
                    드로어 열기
                  </Button>
                </div>
              </Demo>
              <Demo
                name="DropdownMenu · Popover · Tooltip"
                code={`<DropdownMenu trigger={<Button>메뉴</Button>} items={[...]} />\n<Popover trigger={<Button>열기</Button>}>내용</Popover>\n<Tooltip content="도움말"><Button>버튼</Button></Tooltip>`}
              >
                <div className="docs-row">
                  <DropdownMenu
                    trigger={<Button variant="secondary">메뉴 ▾</Button>}
                    items={[
                      { key: 'edit', label: '수정하기' },
                      { key: 'copy', label: '복제하기' },
                      { key: 'del', label: '삭제하기', danger: true, separatorBefore: true },
                    ]}
                  />
                  <Popover
                    trigger={<Button variant="secondary">팝오버</Button>}
                    title="팝오버 제목"
                  >
                    바깥을 클릭하거나 Esc를 누르면 닫혀요.
                  </Popover>
                  <Tooltip content="툴팁이에요">
                    <Button variant="ghost">호버해 보세요</Button>
                  </Tooltip>
                </div>
              </Demo>
            </div>
          </Section>

          <footer className="docs-footer">
            <Separator />
            <p>
              rawkit — 브루탈리즘 React 컴포넌트 라이브러리. 전체 props는
              레포 README의 컴포넌트 Props 표를 참고하세요.
            </p>
          </footer>
        </main>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="모달 제목"
        description="포털로 렌더링되고, 중첩 모달도 순서대로 닫혀요."
        footer={
          <>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              취소
            </Button>
            <Button onClick={() => setModalOpen(false)}>확인</Button>
          </>
        }
      >
        Esc, 오버레이 클릭, 닫기 버튼으로 닫을 수 있어요. 포커스는 모달
        안에 갇히고, 닫으면 원래 위치로 돌아갑니다.
      </Modal>
      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="필터"
        footer={<Button onClick={() => setDrawerOpen(false)}>적용</Button>}
      >
        <div className="docs-stack">
          <Checkbox label="완료된 항목 숨기기" />
          <Switch label="내 항목만 보기" />
          <RadioGroup
            label="정렬"
            defaultValue="recent"
            options={[
              { value: 'recent', label: '최신순' },
              { value: 'name', label: '이름순' },
            ]}
          />
        </div>
      </Drawer>
    </ToastProvider>
  );
}
