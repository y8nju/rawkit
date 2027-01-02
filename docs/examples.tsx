import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  Accordion,
  Alert,
  Avatar,
  AvatarGroup,
  Badge,
  Breadcrumb,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardEyebrow,
  CardHeader,
  CardTitle,
  Checkbox,
  DatePicker,
  Drawer,
  DropdownMenu,
  Empty,
  Input,
  InputNumber,
  Modal,
  Pagination,
  Popover,
  Progress,
  RadioGroup,
  Rate,
  Segmented,
  Select,
  Separator,
  Slider,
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
  Tooltip,
  getThemeMeta,
  useToast,
  type ThemeId,
} from '../src/index.js';
import type { Lang } from './i18n.js';

const L = (lang: Lang, ko: string, en: string) => (lang === 'en' ? en : ko);

export interface ExampleEntry {
  slug: string;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  uses: string[];
  render: (lang: Lang) => ReactNode;
}

function AppBar({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <div className="ex-appbar">
      <strong className="ex-appbar-title">{title}</strong>
      <div className="ex-appbar-actions">{children}</div>
    </div>
  );
}

/* ---------------------------------- 대시보드 --------------------------------- */

function DashboardExample({ lang }: { lang: Lang }) {
  const [period, setPeriod] = useState('week');
  const orders = [
    { id: '#1042', name: L(lang, '아루', 'aru'), item: L(lang, '브루탈 포스터 A2', 'Brutal poster A2'), amount: '₩38,000', status: L(lang, '배송 중', 'Shipping'), tone: 'accent' as const },
    { id: '#1041', name: L(lang, '아루', 'aru'), item: L(lang, '그리드 노트 3종', 'Grid notebook set'), amount: '₩24,500', status: L(lang, '완료', 'Done'), tone: 'positive' as const },
    { id: '#1040', name: L(lang, '아루', 'aru'), item: L(lang, '먹선 머그컵', 'Ink-line mug'), amount: '₩19,000', status: L(lang, '준비 중', 'Preparing'), tone: 'muted' as const },
    { id: '#1039', name: L(lang, '아루', 'aru'), item: L(lang, '하드 섀도우 티셔츠', 'Hard-shadow tee'), amount: '₩42,000', status: L(lang, '완료', 'Done'), tone: 'positive' as const },
  ];
  const factor = period === 'week' ? 1 : period === 'month' ? 4.2 : 48;
  const money = (v: number) => `₩${Math.round(v * factor).toLocaleString()}`;
  return (
    <div className="ex-screen">
      <AppBar title={L(lang, '스토어 대시보드', 'Store dashboard')}>
        <Segmented
          size="sm"
          value={period}
          onValueChange={setPeriod}
          options={[
            { value: 'week', label: L(lang, '주간', 'Week') },
            { value: 'month', label: L(lang, '월간', 'Month') },
            { value: 'year', label: L(lang, '연간', 'Year') },
          ]}
        />
        <DropdownMenu
          align="end"
          trigger={<Button size="sm" variant="secondary">{L(lang, '내보내기', 'Export')}</Button>}
          items={[
            { key: 'csv', label: 'CSV' },
            { key: 'pdf', label: 'PDF' },
            { key: 'share', label: L(lang, '링크 공유', 'Share link'), separatorBefore: true },
          ]}
        />
      </AppBar>
      <div className="ex-stat-grid">
        <Card><Statistic label={L(lang, '매출', 'Revenue')} value={money(1284000)} delta="+12.4%" deltaTone="positive" /></Card>
        <Card><Statistic label={L(lang, '주문', 'Orders')} value={Math.round(342 * factor).toLocaleString()} delta="+8.1%" deltaTone="positive" /></Card>
        <Card><Statistic label={L(lang, '방문자', 'Visitors')} value={Math.round(8930 * factor).toLocaleString()} delta="-2.3%" deltaTone="negative" /></Card>
        <Card><Statistic label={L(lang, '전환율', 'Conversion')} value="3.8" suffix="%" delta="+0.4%p" deltaTone="positive" /></Card>
      </div>
      <div className="ex-split">
        <Card className="ex-grow">
          <CardHeader>
            <CardTitle>{L(lang, '최근 주문', 'Recent orders')}</CardTitle>
            <CardDescription>{L(lang, '상태는 실시간으로 갱신돼요.', 'Statuses update in real time.')}</CardDescription>
          </CardHeader>
          <CardContent>
            <Table framed={false}>
              <TableHeader>
                <TableRow>
                  <TableHead>{L(lang, '주문', 'Order')}</TableHead>
                  <TableHead>{L(lang, '상품', 'Item')}</TableHead>
                  <TableHead align="right">{L(lang, '금액', 'Amount')}</TableHead>
                  <TableHead>{L(lang, '상태', 'Status')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((o) => (
                  <TableRow key={o.id}>
                    <TableCell>{o.id} · {o.name}</TableCell>
                    <TableCell>{o.item}</TableCell>
                    <TableCell align="right" numeric>{o.amount}</TableCell>
                    <TableCell><Tag tone={o.tone}>{o.status}</Tag></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <div className="ex-side-stack">
          <Card>
            <CardHeader><CardTitle>{L(lang, '이번 달 목표', 'Monthly goals')}</CardTitle></CardHeader>
            <CardContent className="ex-stack">
              <Progress value={72} label={L(lang, '매출 목표', 'Revenue goal')} showValue />
              <Progress value={45} label={L(lang, '신규 회원', 'New members')} showValue tone="positive" />
              <Progress value={91} label={L(lang, '재고 소진', 'Stock cleared')} showValue />
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>{L(lang, '팀 활동', 'Team activity')}</CardTitle></CardHeader>
            <CardContent className="ex-stack">
              <AvatarGroup max={3} overflowLabel={(n) => L(lang, `외 ${n}명`, `+${n} more`)}>
                <Avatar fallback="아" />
                <Avatar fallback="아" />
                <Avatar fallback="아" />
                <Avatar fallback="아" />
                <Avatar fallback="아" />
              </AvatarGroup>
              <Timeline
                items={[
                  { key: 'a', title: L(lang, '새 상품 등록', 'New product listed'), time: L(lang, '10분 전', '10m ago'), tone: 'positive' },
                  { key: 'b', title: L(lang, '재고 부족 경고', 'Low stock warning'), time: L(lang, '1시간 전', '1h ago'), tone: 'negative' },
                  { key: 'c', title: L(lang, '주간 리포트 발송', 'Weekly report sent'), time: L(lang, '어제', 'Yesterday'), tone: 'muted' },
                ]}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------- 로그인 ---------------------------------- */

function LoginExample({ lang }: { lang: Lang }) {
  const { toast } = useToast();
  const [tab, setTab] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const submit = () => {
    if (!email.includes('@')) {
      setError(L(lang, '이메일 형식이 올바르지 않아요.', 'Enter a valid email address.'));
      return;
    }
    if (password.length < 8) {
      setError(L(lang, '비밀번호는 8자 이상이어야 해요.', 'Password must be at least 8 characters.'));
      return;
    }
    setError('');
    toast({
      title: tab === 'login' ? L(lang, '로그인 완료', 'Signed in') : L(lang, '가입 완료', 'Account created'),
      message: L(lang, '환영해요! 대시보드로 이동합니다.', 'Welcome! Taking you to the dashboard.'),
      closeLabel: L(lang, '알림 닫기', 'Dismiss notification'),
    });
  };
  return (
    <div className="ex-screen ex-center">
      <Card className="ex-auth-card">
        <CardHeader>
          <CardTitle>{L(lang, 'rawkit에 오신 걸 환영해요', 'Welcome to rawkit')}</CardTitle>
          <CardDescription>{L(lang, '계정으로 계속하세요.', 'Continue with your account.')}</CardDescription>
        </CardHeader>
        <CardContent className="ex-stack">
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList>
              <TabsTrigger value="login">{L(lang, '로그인', 'Sign in')}</TabsTrigger>
              <TabsTrigger value="signup">{L(lang, '회원가입', 'Sign up')}</TabsTrigger>
            </TabsList>
            <TabsContent value="login">
              <p className="ex-muted">{L(lang, '기존 계정으로 로그인해요.', 'Sign in with your existing account.')}</p>
            </TabsContent>
            <TabsContent value="signup">
              <p className="ex-muted">{L(lang, '새 계정을 만들어요. 1분이면 충분해요.', 'Create a new account in under a minute.')}</p>
            </TabsContent>
          </Tabs>
          {tab === 'signup' && <Input label={L(lang, '이름', 'Name')} placeholder={L(lang, '아루', 'aru')} />}
          <Input
            label={L(lang, '이메일', 'Email')}
            type="email"
            placeholder="aru@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            label={L(lang, '비밀번호', 'Password')}
            type="password"
            placeholder="••••••••"
            helperText={L(lang, '8자 이상 입력하세요.', 'At least 8 characters.')}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && <Alert tone="error" title={error} />}
          <div className="ex-row-between">
            <Checkbox label={L(lang, '로그인 유지', 'Remember me')} defaultChecked />
            <Button variant="ghost" size="sm">{L(lang, '비밀번호 찾기', 'Forgot password?')}</Button>
          </div>
          <Button fullWidth size="lg" onClick={submit}>
            {tab === 'login' ? L(lang, '로그인', 'Sign in') : L(lang, '가입하기', 'Create account')}
          </Button>
          <Separator />
          <Button fullWidth variant="secondary">{L(lang, 'Google로 계속하기', 'Continue with Google')}</Button>
        </CardContent>
      </Card>
    </div>
  );
}

/* ----------------------------------- 설정 ----------------------------------- */

function SettingsExample({ lang }: { lang: Lang }) {
  const { toast } = useToast();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [volume, setVolume] = useState(60);
  const save = () =>
    toast({
      title: L(lang, '저장 완료', 'Saved'),
      message: L(lang, '설정이 적용됐어요.', 'Your settings were applied.'),
      closeLabel: L(lang, '알림 닫기', 'Dismiss notification'),
    });
  return (
    <div className="ex-screen">
      <AppBar title={L(lang, '설정', 'Settings')}>
        <Button size="sm" onClick={save}>{L(lang, '변경 사항 저장', 'Save changes')}</Button>
      </AppBar>
      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">{L(lang, '프로필', 'Profile')}</TabsTrigger>
          <TabsTrigger value="notify">{L(lang, '알림', 'Notifications')}</TabsTrigger>
          <TabsTrigger value="security">{L(lang, '보안', 'Security')}</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
          <Card>
            <CardContent className="ex-stack">
              <div className="ex-row">
                <Avatar size="xl" fallback="아" />
                <div className="ex-stack-sm">
                  <strong>{L(lang, '아루', 'aru')}</strong>
                  <span className="ex-muted">aru@example.com</span>
                  <Button size="sm" variant="secondary">{L(lang, '사진 변경', 'Change photo')}</Button>
                </div>
              </div>
              <div className="ex-form-grid">
                <Input label={L(lang, '표시 이름', 'Display name')} defaultValue={L(lang, '아루', 'aru')} />
                <Select
                  label={L(lang, '언어', 'Language')}
                  defaultValue={lang}
                  options={[
                    { value: 'ko', label: '한국어' },
                    { value: 'en', label: 'English' },
                    { value: 'ja', label: '日本語' },
                  ]}
                />
                <DatePicker label={L(lang, '생년월일', 'Date of birth')} placeholder={L(lang, '날짜 선택', 'Pick a date')} clearable clearLabel={L(lang, '지우기', 'Clear')} />
                <Select
                  label={L(lang, '시간대', 'Time zone')}
                  defaultValue="seoul"
                  options={[
                    { value: 'seoul', label: 'Asia/Seoul' },
                    { value: 'tokyo', label: 'Asia/Tokyo' },
                    { value: 'utc', label: 'UTC' },
                  ]}
                />
              </div>
              <Textarea label={L(lang, '소개', 'Bio')} rows={3} defaultValue={L(lang, '브루탈리즘 UI를 좋아해요.', 'I like brutalist UI.')} />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="notify">
          <Card>
            <CardContent className="ex-stack">
              <Switch label={L(lang, '이메일 알림', 'Email notifications')} description={L(lang, '주간 요약을 받아요.', 'Get a weekly summary.')} defaultChecked />
              <Switch label={L(lang, '푸시 알림', 'Push notifications')} description={L(lang, '새 댓글과 멘션을 알려요.', 'New comments and mentions.')} defaultChecked />
              <Switch label={L(lang, '마케팅 수신', 'Marketing emails')} description={L(lang, '신기능과 이벤트 소식.', 'Product news and events.')} />
              <Separator />
              <Slider label={L(lang, '알림 볼륨', 'Notification volume')} value={volume} onValueChange={setVolume} showValue />
              <RadioGroup
                label={L(lang, '요약 주기', 'Digest frequency')}
                orientation="horizontal"
                defaultValue="weekly"
                options={[
                  { value: 'daily', label: L(lang, '매일', 'Daily') },
                  { value: 'weekly', label: L(lang, '매주', 'Weekly') },
                  { value: 'never', label: L(lang, '안 받음', 'Never') },
                ]}
              />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="security">
          <div className="ex-stack">
            <Alert tone="positive" title={L(lang, '2단계 인증이 켜져 있어요', 'Two-factor authentication is on')}>
              {L(lang, '마지막 로그인: 오늘 09:12 · 서울', 'Last sign-in: today 09:12 · Seoul')}
            </Alert>
            <Card>
              <CardContent className="ex-stack">
                <div className="ex-form-grid">
                  <Input label={L(lang, '현재 비밀번호', 'Current password')} type="password" />
                  <Input label={L(lang, '새 비밀번호', 'New password')} type="password" helperText={L(lang, '8자 이상, 숫자 포함', '8+ characters with a number')} />
                </div>
                <div><Button variant="secondary" onClick={save}>{L(lang, '비밀번호 변경', 'Change password')}</Button></div>
              </CardContent>
            </Card>
            <Card variant="muted">
              <CardHeader>
                <CardTitle>{L(lang, '계정 삭제', 'Delete account')}</CardTitle>
                <CardDescription>{L(lang, '삭제하면 모든 데이터가 사라져요.', 'All of your data will be removed.')}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="danger" onClick={() => setConfirmOpen(true)}>{L(lang, '계정 삭제', 'Delete account')}</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title={L(lang, '정말 삭제할까요?', 'Delete your account?')}
        description={L(lang, '이 작업은 되돌릴 수 없어요.', 'This cannot be undone.')}
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirmOpen(false)}>{L(lang, '취소', 'Cancel')}</Button>
            <Button variant="danger" onClick={() => setConfirmOpen(false)}>{L(lang, '삭제', 'Delete')}</Button>
          </>
        }
      >
        {L(lang, '프로필, 게시물, 설정이 모두 삭제됩니다.', 'Your profile, posts and settings will all be deleted.')}
      </Modal>
    </div>
  );
}

/* ----------------------------------- 쇼핑 ----------------------------------- */

interface Product {
  id: number;
  name: Record<Lang, string>;
  category: string;
  price: number;
  rate: number;
  badge?: Record<Lang, string>;
}

const PRODUCTS: Product[] = [
  { id: 1, name: { ko: '브루탈 포스터 A2', en: 'Brutal poster A2' }, category: 'print', price: 38000, rate: 4.5, badge: { ko: '인기', en: 'Popular' } },
  { id: 2, name: { ko: '그리드 노트 3종', en: 'Grid notebook set' }, category: 'stationery', price: 24500, rate: 4 },
  { id: 3, name: { ko: '먹선 머그컵', en: 'Ink-line mug' }, category: 'living', price: 19000, rate: 5, badge: { ko: '신상', en: 'New' } },
  { id: 4, name: { ko: '하드 섀도우 티셔츠', en: 'Hard-shadow tee' }, category: 'living', price: 42000, rate: 4.5 },
  { id: 5, name: { ko: '토큰 스티커 팩', en: 'Token sticker pack' }, category: 'stationery', price: 9000, rate: 3.5 },
  { id: 6, name: { ko: '테마 스와치 북', en: 'Theme swatch book' }, category: 'print', price: 56000, rate: 5 },
];

function ShopExample({ lang }: { lang: Lang }) {
  const { toast } = useToast();
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState<Record<number, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [detail, setDetail] = useState<Product | null>(null);
  const [qty, setQty] = useState<number | null>(1);
  const items = PRODUCTS.filter(
    (p) =>
      (category === 'all' || p.category === category) &&
      p.name[lang].toLowerCase().includes(query.toLowerCase()),
  );
  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const cartTotal = Object.entries(cart).reduce(
    (sum, [id, n]) => sum + (PRODUCTS.find((p) => p.id === Number(id))?.price ?? 0) * n,
    0,
  );
  const add = (p: Product, n = 1) => {
    setCart((c) => ({ ...c, [p.id]: (c[p.id] ?? 0) + n }));
    toast({
      title: L(lang, '장바구니에 담았어요', 'Added to cart'),
      message: p.name[lang],
      closeLabel: L(lang, '알림 닫기', 'Dismiss notification'),
    });
  };
  return (
    <div className="ex-screen">
      <Breadcrumb
        ariaLabel={L(lang, '경로', 'Breadcrumb')}
        items={[
          { label: L(lang, '홈', 'Home'), href: '#' },
          { label: L(lang, '스토어', 'Store'), href: '#' },
          { label: L(lang, '전체 상품', 'All products') },
        ]}
      />
      <AppBar title={L(lang, 'rawkit 스토어', 'rawkit store')}>
        <Button size="sm" variant="secondary" onClick={() => setCartOpen(true)}>
          {L(lang, '장바구니', 'Cart')} {cartCount > 0 && <Badge numeric>{cartCount}</Badge>}
        </Button>
      </AppBar>
      <div className="ex-toolbar">
        <Segmented
          value={category}
          onValueChange={setCategory}
          options={[
            { value: 'all', label: L(lang, '전체', 'All') },
            { value: 'print', label: L(lang, '인쇄', 'Print') },
            { value: 'stationery', label: L(lang, '문구', 'Stationery') },
            { value: 'living', label: L(lang, '리빙', 'Living') },
          ]}
        />
        <Input
          placeholder={L(lang, '상품 검색', 'Search products')}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          containerClassName="ex-search"
        />
      </div>
      {items.length === 0 ? (
        <Empty
          title={L(lang, '검색 결과가 없어요', 'No results')}
          description={L(lang, '다른 검색어를 입력해 보세요.', 'Try a different keyword.')}
          action={<Button variant="secondary" onClick={() => setQuery('')}>{L(lang, '검색 초기화', 'Clear search')}</Button>}
        />
      ) : (
        <div className="ex-product-grid">
          {items.map((p) => (
            <Card key={p.id}>
              <CardContent className="ex-stack-sm">
                <div className="ex-product-thumb" aria-hidden="true">{p.name[lang].slice(0, 1)}</div>
                <div className="ex-row-between">
                  <strong>{p.name[lang]}</strong>
                  {p.badge && <Badge size="sm">{p.badge[lang]}</Badge>}
                </div>
                <Rate value={p.rate} readOnly allowHalf ratingLabel={(v, c) => L(lang, `${c}점 만점에 ${v}점`, `${v} out of ${c}`)} />
                <div className="ex-row-between">
                  <strong>₩{p.price.toLocaleString()}</strong>
                  <div className="ex-row">
                    <Button size="sm" variant="ghost" onClick={() => { setDetail(p); setQty(1); }}>{L(lang, '상세', 'Details')}</Button>
                    <Button size="sm" onClick={() => add(p)}>{L(lang, '담기', 'Add')}</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      <Modal
        open={detail !== null}
        onClose={() => setDetail(null)}
        title={detail?.name[lang]}
        footer={
          <>
            <Button variant="secondary" onClick={() => setDetail(null)}>{L(lang, '닫기', 'Close')}</Button>
            <Button onClick={() => { if (detail) add(detail, qty ?? 1); setDetail(null); }}>{L(lang, '장바구니 담기', 'Add to cart')}</Button>
          </>
        }
      >
        {detail && (
          <div className="ex-stack">
            <div className="ex-product-thumb ex-product-thumb--lg" aria-hidden="true">{detail.name[lang].slice(0, 1)}</div>
            <p className="ex-muted">
              {L(lang, '굵은 먹선과 하드 섀도우로 마감한 rawkit 굿즈예요. 테마가 바뀌어도 어울립니다.', 'rawkit goods finished with bold ink lines and hard shadows. Pairs with every theme.')}
            </p>
            <div className="ex-row-between">
              <strong>₩{detail.price.toLocaleString()}</strong>
              <InputNumber label={L(lang, '수량', 'Qty')} value={qty} onValueChange={setQty} min={1} max={99} />
            </div>
          </div>
        )}
      </Modal>
      <Drawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        title={L(lang, '장바구니', 'Cart')}
        closeLabel={L(lang, '닫기', 'Close')}
        footer={<Button fullWidth disabled={cartCount === 0}>{L(lang, '주문하기', 'Checkout')} · ₩{cartTotal.toLocaleString()}</Button>}
      >
        {cartCount === 0 ? (
          <Empty title={L(lang, '장바구니가 비었어요', 'Your cart is empty')} />
        ) : (
          <div className="ex-stack">
            <Steps
              current={1}
              items={[
                { key: 'cart', title: L(lang, '장바구니', 'Cart') },
                { key: 'ship', title: L(lang, '배송', 'Shipping') },
                { key: 'pay', title: L(lang, '결제', 'Payment') },
              ]}
            />
            {Object.entries(cart).map(([id, n]) => {
              const p = PRODUCTS.find((item) => item.id === Number(id))!;
              return (
                <div key={id} className="ex-row-between">
                  <span>{p.name[lang]} × {n}</span>
                  <strong>₩{(p.price * n).toLocaleString()}</strong>
                </div>
              );
            })}
            <Separator />
            <div className="ex-row-between">
              <span>{L(lang, '합계', 'Total')}</span>
              <strong>₩{cartTotal.toLocaleString()}</strong>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}

/* ----------------------------------- 게시판 ---------------------------------- */

const POSTS = [
  { id: 128, title: { ko: 'rawkit 0.1 릴리스 노트', en: 'rawkit 0.1 release notes' }, board: 'notice', author: { ko: '아루', en: 'aru' }, views: 1204, comments: 18 },
  { id: 127, title: { ko: '테마 토큰 커스터마이징 팁', en: 'Customizing theme tokens' }, board: 'tip', author: { ko: '아루', en: 'aru' }, views: 842, comments: 12 },
  { id: 126, title: { ko: 'Modal 포커스 트랩 질문', en: 'Question about Modal focus trap' }, board: 'qna', author: { ko: '아루', en: 'aru' }, views: 391, comments: 7 },
  { id: 125, title: { ko: '대시보드 예시 공유합니다', en: 'Sharing a dashboard example' }, board: 'tip', author: { ko: '아루', en: 'aru' }, views: 655, comments: 9 },
  { id: 124, title: { ko: 'DatePicker 로케일 문의', en: 'DatePicker locale question' }, board: 'qna', author: { ko: '아루', en: 'aru' }, views: 288, comments: 4 },
  { id: 123, title: { ko: '정기 점검 안내 (일요일)', en: 'Scheduled maintenance (Sunday)' }, board: 'notice', author: { ko: '아루', en: 'aru' }, views: 930, comments: 2 },
  { id: 122, title: { ko: 'Segmented joined 변형 사용기', en: 'Using the Segmented joined variant' }, board: 'tip', author: { ko: '아루', en: 'aru' }, views: 512, comments: 6 },
  { id: 121, title: { ko: 'Toast 위치 바꿀 수 있나요?', en: 'Can I move the Toast position?' }, board: 'qna', author: { ko: '아루', en: 'aru' }, views: 347, comments: 5 },
];
const PAGE_SIZE = 5;

function BoardExample({ lang }: { lang: Lang }) {
  const { toast } = useToast();
  const [board, setBoard] = useState('all');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [writeOpen, setWriteOpen] = useState(false);
  const boardLabel = (b: string) =>
    b === 'notice' ? L(lang, '공지', 'Notice') : b === 'tip' ? L(lang, '팁', 'Tips') : L(lang, '질문', 'Q&A');
  const filtered = useMemo(
    () =>
      POSTS.filter(
        (p) =>
          (board === 'all' || p.board === board) &&
          p.title[lang].toLowerCase().includes(query.toLowerCase()),
      ),
    [board, query, lang],
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const rows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  return (
    <div className="ex-screen">
      <AppBar title={L(lang, '커뮤니티', 'Community')}>
        <Button size="sm" onClick={() => setWriteOpen(true)}>{L(lang, '글쓰기', 'New post')}</Button>
      </AppBar>
      <div className="ex-toolbar">
        <Select
          value={board}
          onChange={(e) => { setBoard(e.target.value); setPage(1); }}
          options={[
            { value: 'all', label: L(lang, '전체 게시판', 'All boards') },
            { value: 'notice', label: L(lang, '공지', 'Notice') },
            { value: 'tip', label: L(lang, '팁', 'Tips') },
            { value: 'qna', label: L(lang, '질문', 'Q&A') },
          ]}
        />
        <Input
          placeholder={L(lang, '제목 검색', 'Search titles')}
          value={query}
          onChange={(e) => { setQuery(e.target.value); setPage(1); }}
          containerClassName="ex-search"
        />
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{L(lang, '번호', 'No.')}</TableHead>
            <TableHead>{L(lang, '제목', 'Title')}</TableHead>
            <TableHead>{L(lang, '작성자', 'Author')}</TableHead>
            <TableHead align="right">{L(lang, '조회', 'Views')}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4}>
                <Empty title={L(lang, '게시글이 없어요', 'No posts found')} description={L(lang, '검색 조건을 바꿔 보세요.', 'Try different filters.')} />
              </TableCell>
            </TableRow>
          ) : (
            rows.map((p) => (
              <TableRow key={p.id}>
                <TableCell numeric>{p.id}</TableCell>
                <TableCell>
                  <Tag tone={p.board === 'notice' ? 'accent' : 'muted'}>{boardLabel(p.board)}</Tag>{' '}
                  {p.title[lang]}{' '}
                  <Badge size="sm" numeric>{p.comments}</Badge>
                </TableCell>
                <TableCell>{p.author[lang]}</TableCell>
                <TableCell align="right" numeric>{p.views.toLocaleString()}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
      <div className="ex-center-row">
        <Pagination
          page={safePage}
          totalPages={totalPages}
          onPageChange={setPage}
          ariaLabel={L(lang, '페이지', 'Pagination')}
          prevLabel={L(lang, '이전 페이지', 'Previous page')}
          nextLabel={L(lang, '다음 페이지', 'Next page')}
          pageLabel={(p) => L(lang, `${p} 페이지`, `Page ${p}`)}
        />
      </div>
      <Modal
        open={writeOpen}
        onClose={() => setWriteOpen(false)}
        title={L(lang, '새 글 쓰기', 'New post')}
        footer={
          <>
            <Button variant="secondary" onClick={() => setWriteOpen(false)}>{L(lang, '취소', 'Cancel')}</Button>
            <Button
              onClick={() => {
                setWriteOpen(false);
                toast({ title: L(lang, '등록 완료', 'Posted'), message: L(lang, '게시글이 올라갔어요.', 'Your post is live.'), closeLabel: L(lang, '알림 닫기', 'Dismiss notification') });
              }}
            >
              {L(lang, '등록', 'Post')}
            </Button>
          </>
        }
      >
        <div className="ex-stack">
          <Select
            label={L(lang, '게시판', 'Board')}
            defaultValue="tip"
            options={[
              { value: 'notice', label: L(lang, '공지', 'Notice') },
              { value: 'tip', label: L(lang, '팁', 'Tips') },
              { value: 'qna', label: L(lang, '질문', 'Q&A') },
            ]}
          />
          <Input label={L(lang, '제목', 'Title')} placeholder={L(lang, '제목을 입력하세요', 'Enter a title')} />
          <Textarea label={L(lang, '내용', 'Body')} rows={5} placeholder={L(lang, '내용을 입력하세요', 'Write something')} />
        </div>
      </Modal>
    </div>
  );
}

/* ----------------------------------- 프로필 ---------------------------------- */

function ProfileExample({ lang }: { lang: Lang }) {
  const [following, setFollowing] = useState(false);
  const skills = ['React', 'TypeScript', 'CSS', L(lang, '디자인 시스템', 'Design systems'), 'a11y'];
  return (
    <div className="ex-screen">
      <Card>
        <CardContent className="ex-stack">
          <div className="ex-row ex-wrap">
            <Avatar size="xl" fallback="아" />
            <div className="ex-stack-sm ex-grow">
              <div className="ex-row">
                <strong className="ex-profile-name">{L(lang, '아루', 'aru')}</strong>
                <Badge size="sm">{L(lang, '메인테이너', 'Maintainer')}</Badge>
              </div>
              <span className="ex-muted">
                {L(lang, '브루탈리즘 디자인 시스템을 만들어요. rawkit 메인테이너.', 'Building brutalist design systems. Maintainer of rawkit.')}
              </span>
              <div className="ex-row ex-wrap">
                {skills.map((s) => (
                  <Tag key={s} tone="accent">{s}</Tag>
                ))}
              </div>
            </div>
            <div className="ex-row">
              <Popover
                trigger={<Button size="sm" variant="secondary">{L(lang, '공유', 'Share')}</Button>}
                title={L(lang, '프로필 공유', 'Share profile')}
              >
                <p className="ex-muted">rawkit.dev/@aru</p>
              </Popover>
              <Tooltip content={following ? L(lang, '팔로우 취소', 'Unfollow') : L(lang, '새 글을 받아보세요', 'Get new posts')}>
                <Button size="sm" variant={following ? 'secondary' : 'primary'} onClick={() => setFollowing((v) => !v)}>
                  {following ? L(lang, '팔로잉', 'Following') : L(lang, '팔로우', 'Follow')}
                </Button>
              </Tooltip>
            </div>
          </div>
          <Separator />
          <div className="ex-stat-grid ex-stat-grid--3">
            <Statistic label={L(lang, '게시물', 'Posts')} value={128} />
            <Statistic label={L(lang, '팔로워', 'Followers')} value={following ? '4,213' : '4,212'} />
            <Statistic label={L(lang, '팔로잉', 'Following')} value={312} />
          </div>
          <Progress value={68} label={L(lang, '레벨 7까지', 'To level 7')} showValue />
        </CardContent>
      </Card>
      <Tabs defaultValue="activity">
        <TabsList>
          <TabsTrigger value="activity">{L(lang, '활동', 'Activity')}</TabsTrigger>
          <TabsTrigger value="faq">FAQ</TabsTrigger>
        </TabsList>
        <TabsContent value="activity">
          <Card>
            <CardContent>
              <Timeline
                items={[
                  { key: '1', title: L(lang, 'rawkit v0.1.0 릴리스', 'Released rawkit v0.1.0'), description: L(lang, '컴포넌트 38종, 테마 6종', '38 components, 6 themes'), time: L(lang, '2일 전', '2d ago'), tone: 'positive' },
                  { key: '2', title: L(lang, '가이드에 예시 페이지 추가', 'Added example pages to the guide'), time: L(lang, '5일 전', '5d ago') },
                  { key: '3', title: L(lang, '접근성 점검 완료', 'Accessibility audit done'), description: L(lang, '키보드 이동과 포커스 트랩 확인', 'Keyboard navigation and focus traps verified'), time: L(lang, '1주 전', '1w ago'), tone: 'muted' },
                ]}
              />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="faq">
          <Accordion
            items={[
              {
                value: 'q1',
                title: L(lang, 'rawkit은 무료인가요?', 'Is rawkit free?'),
                content: L(lang, '네, MIT 라이선스로 자유롭게 쓸 수 있어요.', 'Yes, it is MIT licensed.'),
              },
              {
                value: 'q2',
                title: L(lang, 'Tailwind가 필요한가요?', 'Do I need Tailwind?'),
                content: L(lang, '아니요. 순수 CSS 토큰으로 동작하고, 원하면 Tailwind 브리지도 있어요.', 'No. It runs on pure CSS tokens, with an optional Tailwind bridge.'),
              },
              {
                value: 'q3',
                title: L(lang, '기여할 수 있나요?', 'Can I contribute?'),
                content: L(lang, 'GitHub 이슈와 PR을 환영해요.', 'Issues and PRs on GitHub are welcome.'),
              },
            ]}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}

/* ------------------------------ 테마 플레이그라운드 ------------------------------ */

function themeSnippet(lang: Lang, theme: ThemeId): string {
  const meta = getThemeMeta(theme);
  const p = meta.preview;
  return [
    `import 'rawkit/tokens.css';`,
    `import 'rawkit/components.css';`,
    ``,
    L(
      lang,
      `<!-- 전체 적용: <html data-theme="${theme}"> -->`,
      `<!-- Whole page: <html data-theme="${theme}"> -->`,
    ),
    L(
      lang,
      `<!-- 영역만 적용: <section data-theme="${theme}"> -->`,
      `<!-- One region: <section data-theme="${theme}"> -->`,
    ),
    ``,
    `/* ${lang === 'en' ? meta.nameEn : meta.name} ${L(lang, '주요 토큰', 'key tokens')} */`,
    `[data-theme="${theme}"] {`,
    `  --paper: ${p.paper};`,
    `  --surface: ${p.surface};`,
    `  --surface-muted: ${p.muted};`,
    `  --ink: ${p.ink};`,
    `  --line: ${p.line};`,
    `  --accent: ${p.accent};`,
    `  --radius: ${p.radius};`,
    `}`,
  ].join('\n');
}

function ThemePlaygroundExample({ lang }: { lang: Lang }) {
  const [theme, setTheme] = useState<ThemeId>('brutalist');
  const [copied, setCopied] = useState(false);
  const [notify, setNotify] = useState(true);
  const [volume, setVolume] = useState(64);
  const [period, setPeriod] = useState('week');
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const meta = getThemeMeta(theme);
  const snippet = themeSnippet(lang, theme);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
    } catch {
      const area = document.createElement('textarea');
      area.value = snippet;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  };
  const rows = [
    { name: L(lang, '아루', 'aru'), role: L(lang, '디자인', 'Design'), status: L(lang, '진행 중', 'In progress'), tone: 'accent' as const, amount: '128,000' },
    { name: L(lang, '아루', 'aru'), role: L(lang, '개발', 'Development'), status: L(lang, '완료', 'Done'), tone: 'positive' as const, amount: '96,500' },
    { name: L(lang, '아루', 'aru'), role: L(lang, '문서', 'Docs'), status: L(lang, '대기', 'Pending'), tone: 'muted' as const, amount: '42,000' },
  ];
  return (
    <div className="ex-screen">
      <div>
        <div className="ex-theme-grid" role="group" aria-label={L(lang, '테마 선택', 'Select theme')}>
          {THEMES.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`ex-theme-btn${theme === t.id ? ' ex-theme-btn--active' : ''}`}
              aria-pressed={theme === t.id}
              onClick={() => setTheme(t.id)}
            >
              <span className="ex-theme-swatches" style={{ background: t.preview.paper }} aria-hidden="true">
                <span style={{ background: t.preview.surface }} />
                <span style={{ background: t.preview.accent }} />
                <span style={{ background: t.preview.ink }} />
              </span>
              <span>
                <span className="ex-theme-name">{lang === 'en' ? t.nameEn : t.name}</span>
                <span className="ex-theme-id">{t.id}</span>
              </span>
            </button>
          ))}
        </div>
        <p className="ex-muted ex-theme-desc">{lang === 'en' ? meta.descriptionEn : meta.description}</p>
      </div>
      {/* 미리보기 영역에만 data-theme를 걸어 가이드 셸은 영향을 받지 않아요. */}
      <div className="ex-theme-preview" data-theme={theme}>
        <div className="ex-stack">
          <div className="ex-row-between">
            <div className="ex-row">
              <Avatar fallback="아" />
              <div>
                <div className="ex-theme-preview-name">{L(lang, '아루', 'aru')}</div>
                <div className="ex-muted">aru@example.com</div>
              </div>
            </div>
            <Badge variant="accent" dot>{L(lang, '온라인', 'Online')}</Badge>
          </div>
          <div className="ex-row ex-wrap">
            <Button>{L(lang, '좋아요', 'Like')}</Button>
            <Button variant="secondary">{L(lang, '알림', 'Notifications')}</Button>
            <Button variant="danger">{L(lang, '삭제', 'Delete')}</Button>
            <Button variant="ghost">{L(lang, '취소', 'Cancel')}</Button>
          </div>
          <div className="ex-form-grid">
            <Input label={L(lang, '검색', 'Search')} placeholder={L(lang, '이름으로 찾기', 'Search by name')} />
            <Select
              label={L(lang, '분류', 'Category')}
              defaultValue="design"
              options={[
                { value: 'design', label: L(lang, '디자인', 'Design') },
                { value: 'dev', label: L(lang, '개발', 'Development') },
                { value: 'docs', label: L(lang, '문서', 'Docs') },
              ]}
            />
          </div>
          <div className="ex-form-grid">
            <Switch label={L(lang, '알림 받기', 'Receive notifications')} checked={notify} onCheckedChange={setNotify} />
            <Slider label={L(lang, '볼륨', 'Volume')} value={volume} onValueChange={setVolume} showValue />
          </div>
          <Segmented
            value={period}
            onValueChange={setPeriod}
            options={[
              { value: 'day', label: L(lang, '일간', 'Day') },
              { value: 'week', label: L(lang, '주간', 'Week') },
              { value: 'month', label: L(lang, '월간', 'Month') },
            ]}
          />
          <div className="ex-form-grid">
            <Card>
              <CardHeader>
                <CardEyebrow>{L(lang, '이번 달', 'This month')}</CardEyebrow>
                <CardTitle>{L(lang, '사용량', 'Usage')}</CardTitle>
                <CardDescription>{L(lang, '아루의 워크스페이스', "aru's workspace")}</CardDescription>
              </CardHeader>
              <CardContent>
                <Progress value={72} label={L(lang, '저장 공간', 'Storage')} showValue />
              </CardContent>
            </Card>
            <Card variant="muted">
              <CardContent className="ex-stack-sm">
                <Statistic label={L(lang, '방문자', 'Visitors')} value="12,480" delta="+12.4%" deltaTone="positive" />
                <div className="ex-row ex-wrap">
                  <Tag tone="accent">{L(lang, '디자인', 'Design')}</Tag>
                  <Tag tone="positive">{L(lang, '완료', 'Done')}</Tag>
                  <Tag tone="muted">{L(lang, '보류', 'On hold')}</Tag>
                </div>
              </CardContent>
            </Card>
          </div>
          <Tabs defaultValue="list">
            <TabsList>
              <TabsTrigger value="list">{L(lang, '목록', 'List')}</TabsTrigger>
              <TabsTrigger value="settings">{L(lang, '설정', 'Settings')}</TabsTrigger>
            </TabsList>
            <TabsContent value="list">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{L(lang, '이름', 'Name')}</TableHead>
                    <TableHead>{L(lang, '역할', 'Role')}</TableHead>
                    <TableHead>{L(lang, '상태', 'Status')}</TableHead>
                    <TableHead align="right">{L(lang, '금액', 'Amount')}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((row, i) => (
                    <TableRow key={i}>
                      <TableCell>{row.name}</TableCell>
                      <TableCell>{row.role}</TableCell>
                      <TableCell><Tag tone={row.tone}>{row.status}</Tag></TableCell>
                      <TableCell align="right" numeric>{row.amount}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>
            <TabsContent value="settings">
              <Alert tone="positive" title={L(lang, '저장됐어요', 'Saved')}>
                {L(lang, '아루의 설정이 적용됐어요.', "aru's settings were applied.")}
              </Alert>
            </TabsContent>
          </Tabs>
        </div>
      </div>
      <div className="ex-stack-sm">
        <div className="ex-row-between">
          <strong className="ex-theme-code-title">{L(lang, '적용 코드', 'Apply it')}</strong>
          <Button size="sm" variant="secondary" onClick={copy}>
            {copied ? L(lang, '복사됨', 'Copied') : L(lang, '복사', 'Copy')}
          </Button>
        </div>
        <div className="docs-code-wrap ex-theme-code">
          <pre className="docs-code">
            <code>{snippet}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}

export const EXAMPLES: ExampleEntry[] = [
  {
    slug: 'dashboard',
    title: { ko: '대시보드', en: 'Dashboard' },
    description: {
      ko: '통계 카드, 주문 테이블, 목표 진행률과 팀 활동을 한 화면에 모았어요.',
      en: 'Stat cards, an orders table, goal progress and team activity on one screen.',
    },
    uses: ['Statistic', 'Segmented', 'DropdownMenu', 'Table', 'Tag', 'Progress', 'AvatarGroup', 'Timeline'],
    render: (lang) => <DashboardExample lang={lang} />,
  },
  {
    slug: 'login',
    title: { ko: '로그인 폼', en: 'Login form' },
    description: {
      ko: '탭 전환, 입력 검증, 오류 알림과 토스트까지 갖춘 인증 화면이에요.',
      en: 'An auth screen with tabs, validation, error alerts and a toast.',
    },
    uses: ['Tabs', 'Input', 'Checkbox', 'Alert', 'Button', 'Separator', 'Toast'],
    render: (lang) => <LoginExample lang={lang} />,
  },
  {
    slug: 'settings',
    title: { ko: '설정 페이지', en: 'Settings page' },
    description: {
      ko: '프로필·알림·보안 탭과 스위치, 슬라이더, 삭제 확인 모달을 조합했어요.',
      en: 'Profile, notification and security tabs with switches, a slider and a delete-confirm modal.',
    },
    uses: ['Tabs', 'Avatar', 'Select', 'DatePicker', 'Textarea', 'Switch', 'Slider', 'RadioGroup', 'Modal'],
    render: (lang) => <SettingsExample lang={lang} />,
  },
  {
    slug: 'shop',
    title: { ko: '상품 목록', en: 'Product list' },
    description: {
      ko: '카테고리 필터와 검색, 상품 상세 모달, 장바구니 드로어까지 이어지는 쇼핑 화면이에요.',
      en: 'A shop screen with category filters, search, a product detail modal and a cart drawer.',
    },
    uses: ['Breadcrumb', 'Segmented', 'Input', 'Card', 'Rate', 'Badge', 'Modal', 'Drawer', 'Steps', 'Empty'],
    render: (lang) => <ShopExample lang={lang} />,
  },
  {
    slug: 'board',
    title: { ko: '게시판', en: 'Board' },
    description: {
      ko: '게시판 필터와 제목 검색, 페이지네이션, 글쓰기 모달이 동작하는 목록 화면이에요.',
      en: 'A list screen with board filters, title search, pagination and a write modal.',
    },
    uses: ['Select', 'Input', 'Table', 'Tag', 'Badge', 'Pagination', 'Empty', 'Modal'],
    render: (lang) => <BoardExample lang={lang} />,
  },
  {
    slug: 'profile',
    title: { ko: '프로필', en: 'Profile' },
    description: {
      ko: '아바타와 통계, 팔로우 토글, 활동 타임라인과 FAQ 아코디언을 담은 프로필이에요.',
      en: 'A profile with avatar, stats, a follow toggle, an activity timeline and an FAQ accordion.',
    },
    uses: ['Avatar', 'Badge', 'Tag', 'Popover', 'Tooltip', 'Statistic', 'Progress', 'Tabs', 'Timeline', 'Accordion'],
    render: (lang) => <ProfileExample lang={lang} />,
  },
  {
    slug: 'theme-playground',
    title: { ko: '테마 플레이그라운드', en: 'Theme playground' },
    description: {
      ko: '테마 6종을 스와치로 골라 미리보기 영역에만 적용해 보고, data-theme 적용 코드와 토큰 스니펫을 복사할 수 있어요.',
      en: 'Pick one of six themes by swatch, preview it scoped to one region, and copy the data-theme snippet with its key tokens.',
    },
    uses: ['Avatar', 'Badge', 'Button', 'Input', 'Select', 'Switch', 'Slider', 'Segmented', 'Card', 'Progress', 'Statistic', 'Tag', 'Tabs', 'Table', 'Alert'],
    render: (lang) => <ThemePlaygroundExample lang={lang} />,
  },
];

export function findExample(slug: string | undefined): ExampleEntry | undefined {
  return EXAMPLES.find((e) => e.slug === slug);
}
