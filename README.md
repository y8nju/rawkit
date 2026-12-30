# rawkit

브루탈리즘 디자인 시스템을 재사용 가능한 React 컴포넌트 라이브러리 및 CSS 토큰 패키지로 구현한 디자인 시스템입니다.

- **런타임 의존성 0개**: `react`만 `peerDependencies`로 요구합니다.
- **순수 CSS 토큰 기반**: Tailwind CSS 없이도 동작하며, 모든 컴포넌트가 CSS 변수만 참조합니다.
- **6개 내장 테마**: `data-theme` 속성 하나로 즉시 전환됩니다.
- **shadcn/ui 방식 복사 지원**: 단순한 `src/` 구조로 원하는 컴포넌트 파일만 복사해 프로젝트에 편입할 수 있습니다.
- **순수 `tsc` 빌드**: 별도 번들러 없이 ESM + TypeScript 선언 파일(`.d.ts`)을 출력합니다.

---

## 설치

```bash
npm install rawkit
```

> `react >= 18`이 프로젝트에 설치되어 있어야 합니다.

### 스타일 불러오기

앱 진입점(예: `main.tsx`, `app/layout.tsx`)에서 전체 스타일시트를 한 번 import 합니다.

```tsx
import 'rawkit/styles.css';
```

토큰과 컴포넌트 스타일을 분리해 불러올 수도 있습니다.

```tsx
import 'rawkit/tokens.css';      // 6개 테마 CSS 변수 + .brutal-card / .brutal-box / .brutal-btn
import 'rawkit/components.css';  // 컴포넌트 스타일 (.rawkit-*)
```

---

## 테마 적용법

### 1. HTML `data-theme` 속성으로 적용 (가장 간단한 방법)

`<html>` 또는 특정 컨테이너 요소에 `data-theme` 속성을 지정하면 하위 모든 컴포넌트가 해당 테마 토큰으로 자동 전환됩니다.

```html
<html lang="ko" data-theme="brutalist-dark">
```

특정 영역만 다른 테마로 중첩할 수도 있습니다.

```tsx
<section data-theme="cobalt">
  <Card>스위스 코발트 테마 영역</Card>
</section>
```

### 2. `ThemeProvider` / `useTheme` 사용 (React 상태 + localStorage 저장)

```tsx
import { ThemeProvider, useTheme, THEMES, Button } from 'rawkit';
import 'rawkit/styles.css';

function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {THEMES.map((item) => (
        <Button
          key={item.id}
          size="sm"
          variant={theme === item.id ? 'primary' : 'secondary'}
          onClick={() => setTheme(item.id)}
        >
          {item.name}
        </Button>
      ))}
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider defaultTheme="brutalist">
      <ThemeSwitcher />
    </ThemeProvider>
  );
}
```

### SSR (Next.js 등) 테마 깜빡임 방지

`ThemeProvider`는 하이드레이션 불일치를 피하려고 첫 렌더에서 `defaultTheme`으로 시작하고, 마운트 후 저장된 테마를 동기화합니다. 첫 페인트 전에 저장된 테마를 적용하려면 `getThemeInitScript()`를 `<head>`에 인라인으로 넣고, `<html>`에 `suppressHydrationWarning`을 지정하세요.

```tsx
// app/layout.tsx
import { getThemeInitScript, ThemeProvider } from 'rawkit';
import 'rawkit/styles.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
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
}
```

### 3. 명령형 헬퍼 사용

```ts
import { applyTheme, getThemeMeta, isValidThemeId, THEME_IDS } from 'rawkit/theme';

applyTheme('paper'); // document.documentElement에 data-theme="paper" 설정
```

### 내장 6개 테마

| Theme ID | 이름 | 태그 | 특징 |
| --- | --- | --- | --- |
| `brutalist` | 브루탈리스트 모노톤 | `DEFAULT` | `#F4F4EE` / `#141414`, 2px 보더, 하드 섀도우 기본 스타일 |
| `brutalist-muted` | 브루탈리즘 · 뮤트 잉크 | `MUTED` | 모노톤 골격 + 뮤트 블루 액센트(`#2F5D8A`)와 인쇄 잉크 팔레트 |
| `brutalist-pastel` | 브루탈리즘 · 파스텔 | `PASTEL` | 모노톤 골격 + 파스텔 블루 액센트(`#7FB3F5`)와 파스텔 팔레트 |
| `brutalist-dark` | 다크 브루탈리즘 | `DARK` | `#0F0F0E` 차콜 바탕 + `#E6E6DF` 고대비 크림 보더 |
| `paper` | 아카이브 페이퍼 | `EDITORIAL` | 따뜻한 미색 종이(`#F6F1E7`), 1px 얇은 괘선, 무섀도우 |
| `cobalt` | 스위스 코발트 | `CLEAN` | 뉴트럴 바탕 + `#1D4ED8` 코발트 포인트, `8px` 라운드 |

---

## 컴포넌트 사용 예시

```tsx
import { useState } from 'react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardEyebrow,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Input,
  Modal,
  Select,
  Skeleton,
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
  ToastProvider,
  useToast,
} from 'rawkit';
import 'rawkit/styles.css';

function Demo() {
  const [open, setOpen] = useState(false);
  const [paid, setPaid] = useState(true);
  const [locked, setLocked] = useState(false);
  const { toast } = useToast();

  return (
    <Card>
      <CardHeader>
        <div>
          <CardEyebrow>01 · FIXED BUDGET</CardEyebrow>
          <CardTitle>월별 고정지출</CardTitle>
        </div>
        <Badge variant="accent" numeric>D-3</Badge>
      </CardHeader>

      <CardContent>
        <Tabs defaultValue="list" variant="segmented">
          <TabsList>
            <TabsTrigger value="list">목록</TabsTrigger>
            <TabsTrigger value="loading">스켈레톤</TabsTrigger>
          </TabsList>

          <TabsContent value="list">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead align="center">완료</TableHead>
                  <TableHead>항목</TableHead>
                  <TableHead align="right">기준금액</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow muted={paid}>
                  <TableCell align="center">
                    <Checkbox
                      checked={paid}
                      onChange={(e) => setPaid(e.target.checked)}
                      aria-label="완료 여부"
                    />
                  </TableCell>
                  <TableCell>실비보험</TableCell>
                  <TableCell align="right" numeric>42,000원</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TabsContent>

          <TabsContent value="loading">
            <Skeleton lines={3} />
          </TabsContent>
        </Tabs>
      </CardContent>

      <CardFooter>
        <Switch
          checked={locked}
          onCheckedChange={setLocked}
          label="월 마감 잠금"
        />
        <Button variant="secondary" onClick={() => toast('저장되었습니다.')}>
          토스트 보기
        </Button>
        <Button onClick={() => setOpen(true)}>항목 추가</Button>
      </CardFooter>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        eyebrow="New Entry"
        title="새 고정지출 항목"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              취소
            </Button>
            <Button onClick={() => setOpen(false)}>저장</Button>
          </>
        }
      >
        <div style={{ display: 'grid', gap: 12 }}>
          <Input label="항목명 *" placeholder="예: 넷플릭스" />
          <Select
            label="카테고리"
            options={[
              { value: '보험', label: '보험' },
              { value: '정기결제', label: '정기결제' },
            ]}
          />
          <Input label="기준금액 (원)" type="number" numeric placeholder="0" />
        </div>
      </Modal>
    </Card>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <Demo />
    </ToastProvider>
  );
}
```

---

## shadcn/ui 방식 복사해 쓰기

패키지를 설치하지 않고 필요한 파일만 프로젝트로 복사해 커스터마이징할 수 있습니다.

1. `src/styles/tokens.css`와 `src/styles/components.css`를 프로젝트 스타일 폴더로 복사해 import 합니다.
2. `src/utils/cn.ts`(모달 사용 시 `src/utils/useDialogA11y.ts` 포함)와 `src/theme/themes.ts`를 복사합니다.
3. `src/components/`에서 필요한 컴포넌트 파일(예: `Button.tsx`, `Card.tsx`, `Modal.tsx`)만 복사해 사용합니다.

---

## 디렉터리 구조

```text
src/
├── index.ts                 # 전체 패키지 진입점
├── styles/
│   ├── tokens.css           # 6개 테마 CSS 변수 + .brutal-* 유틸리티
│   ├── components.css       # 컴포넌트 스타일 (100% 테마 토큰 기반)
│   └── index.css            # tokens.css + components.css 통합 진입점
├── theme/
│   ├── themes.ts            # ThemeId, THEMES, getThemeMeta, applyTheme 등 (순수 TS)
│   ├── ThemeProvider.tsx    # React ThemeProvider / useTheme
│   └── index.ts
├── utils/
│   ├── cn.ts                # className 병합 유틸
│   └── useDialogA11y.ts     # 포커스 트랩 / Esc 닫기 / 포커스 복원 훅
└── components/
    ├── Badge.tsx
    ├── Button.tsx
    ├── Card.tsx
    ├── Checkbox.tsx
    ├── Input.tsx
    ├── Modal.tsx
    ├── Select.tsx
    ├── Skeleton.tsx
    ├── Switch.tsx
    ├── Table.tsx
    ├── Tabs.tsx
    ├── Toast.tsx
    └── index.ts
```

---

## 빌드 & 타입 검사

```bash
npm run typecheck
npm run build
```
