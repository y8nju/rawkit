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
npm install github:y8nju/rawkit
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
import 'rawkit/base.css';        // (선택) 전역 스타일: body 배경/폰트, 제목 폰트, 스크롤바, 모션 감소
```

`styles.css`는 위 세 파일을 모두 포함합니다. 전역 스타일이 호스트 앱과 충돌하면 `base.css`를 빼고 `tokens.css` + `components.css`만 불러오세요.

### Tailwind CSS v4와 함께 쓰기 (하이브리드)

rawkit 코어는 Tailwind 없이 동작하지만, Tailwind v4 프로젝트에서는 토큰을 유틸리티로도 쓸 수 있습니다. 전역 CSS에서 아래 순서로 불러오세요.

```css
@import "tailwindcss";
@import "rawkit/styles.css";
@import "rawkit/tailwind.css";
```

`rawkit/tailwind.css`는 `@theme inline`으로 rawkit 토큰을 Tailwind 테마 변수에 연결합니다. `bg-paper`, `text-ink`, `border-line`, `shadow-card`, `rounded-rawkit`, `font-title` 같은 유틸리티가 활성 테마(`data-theme`)를 따라가며, 테마를 바꿔도 다시 빌드할 필요가 없습니다.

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

## 컴포넌트 Props

모든 컴포넌트는 기본 HTML 속성을 그대로 받습니다(아래 표는 rawkit 전용 prop만 정리).

| 컴포넌트 | Prop | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- | --- |
| `Button` | `variant` | `'primary' \| 'secondary' \| 'danger' \| 'ghost'` | `'primary'` | |
| | `size` | `'sm' \| 'md' \| 'lg' \| 'icon'` | `'md'` | |
| | `fullWidth` / `loading` | `boolean` | `false` | `loading` 시 비활성화 + 스피너 + `aria-busy` |
| `Badge` | `variant` / `size` | `BadgeVariant` / `'sm' \| 'md'` | `'default'` / `'md'` | |
| | `numeric` / `strikethrough` / `dot` | `boolean` | `false` | 숫자 정렬, 취소선, 점 표시 |
| `Card` | `variant` | `'default' \| 'sm' \| 'box' \| 'muted'` | `'default'` | `CardHeader`/`CardTitle` 등 서브 컴포넌트 제공 |
| | `padding` | `'none' \| 'sm' \| 'md' \| 'lg'` | `'md'` | |
| `Input` | `label` / `helperText` / `error` | `ReactNode` | | `error` 시 `aria-invalid` + `role="alert"` |
| | `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | |
| | `numeric` | `boolean` | `false` | 통화/숫자 입력용 tabular-nums |
| | `leftSlot` / `rightSlot` | `ReactNode` | | 입력칸 양쪽 슬롯 |
| | `containerClassName` | `string` | | 바깥 래퍼 클래스 |
| `Select` | `label` / `helperText` / `error` | `ReactNode` | | |
| | `placeholder` | `string` | | |
| | `options` | `(SelectOption \| SelectOptionGroup)[]` | | 또는 `<option>` 자식 직접 전달 |
| | `size` / `containerClassName` | `'sm' \| 'md' \| 'lg'` / `string` | `'md'` | |
| `Checkbox` | `label` / `description` | `ReactNode` | | |
| | `size` / `indeterminate` | `'sm' \| 'md'` / `boolean` | `'md'` / `false` | |
| `Switch` | `checked` / `defaultChecked` | `boolean` | | 제어/비제어 모두 지원 |
| | `onCheckedChange` | `(checked: boolean) => void` | | |
| | `label` / `description` / `size` | `ReactNode` / `ReactNode` / `'sm' \| 'md'` | | |
| `Modal` | `open` / `onClose` | `boolean` / `() => void` | 필수 | `body`로 포털 렌더링, 중첩 모달 지원 |
| | `title` / `eyebrow` / `description` / `footer` | `ReactNode` | | |
| | `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | |
| | `showCloseButton` / `closeOnOverlayClick` / `closeOnEscape` | `boolean` | `true` | |
| | `disableClose` | `boolean` | `false` | 저장 중 등 닫기 전면 비활성화 |
| | `closeLabel` | `string` | `'닫기'` | 닫기 버튼 `aria-label` |
| `Tabs` | `value` / `defaultValue` / `onValueChange` | `string` / `string` / `(value: string) => void` | | 화살표 키 이동 지원 |
| | `variant` | `'segmented' \| 'underline'` | `'segmented'` | `TabsList`/`TabsTrigger`/`TabsContent`와 조합 |
| `Table` | `framed` / `wrapperClassName` | `boolean` / `string` | `true` | `TableRow`/`TableHead`/`TableCell`/`TableEmpty` 제공 |
| | 셀 `align` / `numeric` | `'left' \| 'center' \| 'right'` / `boolean` | | 숫자 열 정렬 |
| `Skeleton` | `variant` | `'rect' \| 'text' \| 'circle'` | `'rect'` | |
| | `width` / `height` / `lines` | CSS 값 / CSS 값 / `number` | | `lines` 지정 시 텍스트 줄 스택 |
| `ToastProvider` | `position` | `ToastPosition` | `'bottom-center'` | |
| | `defaultDuration` / `maxToasts` | `number` | `3200` / `4` | `useToast()`로 토스트 표시 |
| `Toast` | `message` / `title` / `action` | `ReactNode` | `message` 필수 | |
| | `tone` | `'default' \| 'neutral' \| 'positive' \| 'warning' \| 'error'` | `'default'` | |
| `Textarea` | `label` / `helperText` / `error` | `ReactNode` | | `Input`과 동일한 필드 패턴 |
| | `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | |
| `RadioGroup` | `options` | `RadioOption[]` | 필수 | `{ value, label, description?, disabled? }` |
| | `value` / `defaultValue` / `onValueChange` | `string` / `string` / `(value: string) => void` | | |
| | `label` / `orientation` / `size` | `ReactNode` / `'vertical' \| 'horizontal'` / `'sm' \| 'md'` | | |
| `Avatar` | `src` / `alt` / `fallback` | `string` | | 이미지 실패 시 `fallback`(이니셜) 표시 |
| | `size` / `shape` | `'sm' \| 'md' \| 'lg' \| 'xl'` / `'square' \| 'circle'` | `'md'` / `'square'` | |
| `Progress` | `value` / `max` | `number` | 필수 / `100` | 범위 밖 값은 자동 보정 |
| | `tone` / `size` | `'accent' \| 'positive' \| 'negative'` / `'sm' \| 'md' \| 'lg'` | `'accent'` / `'md'` | |
| | `label` / `showValue` | `ReactNode` / `boolean` | | 퍼센트 표시 |
| `Alert` | `tone` | `'default' \| 'positive' \| 'warning' \| 'error'` | `'default'` | `error`는 `role="alert"` |
| | `title` / `onClose` | `ReactNode` / `() => void` | | |
| `Separator` | `orientation` / `label` | `'horizontal' \| 'vertical'` / `ReactNode` | `'horizontal'` | 라벨 있는 구분선 지원 |
| `Accordion` | `items` | `AccordionItem[]` | 필수 | `{ value, title, content, disabled? }` |
| | `type` | `'single' \| 'multiple'` | `'single'` | |
| | `value` / `defaultValue` / `onValueChange` | `string[]` | | 열린 항목 값 배열 |
| `Tooltip` | `content` / `children` | `ReactNode` / `ReactElement` | 필수 | 호버/포커스 시 표시, Esc로 닫기 |
| | `side` / `delay` | `'top' \| 'bottom' \| 'left' \| 'right'` / `number` | `'top'` / `300` | |
| `Pagination` | `page` / `totalPages` / `onPageChange` | `number` / `number` / `(page: number) => void` | 필수 | 말줄임 자동 처리 |
| | `siblingCount` | `number` | `1` | 현재 페이지 양쪽 표시 개수 |
| `Breadcrumb` | `items` | `BreadcrumbItem[]` | 필수 | `{ label, href? }`, 마지막 항목이 현재 페이지 |
| | `separator` | `ReactNode` | `'/'` | |
| `DropdownMenu` | `trigger` / `items` | `ReactElement` / `DropdownMenuItem[]` | 필수 | `{ key, label, icon?, danger?, disabled?, separatorBefore?, onSelect? }` |
| | `align` | `'start' \| 'end'` | `'start'` | 바깥 클릭/Esc로 닫힘 |
| `Popover` | `trigger` / `children` | `ReactElement` / `ReactNode` | 필수 | |
| | `title` / `side` / `align` | `ReactNode` / `'top' \| 'bottom' \| 'left' \| 'right'` / `'start' \| 'center' \| 'end'` | | `'bottom'` / `'start'` |
| | `open` / `onOpenChange` | `boolean` / `(open: boolean) => void` | | 제어 모드 |
| `Drawer` | `open` / `onClose` | `boolean` / `() => void` | 필수 | 포털 + 포커스 트랩 + 스크롤 잠금 |
| | `side` / `size` | `'left' \| 'right' \| 'top' \| 'bottom'` / `'sm' \| 'md' \| 'lg'` | `'right'` / `'md'` | |
| | `title` / `footer` | `ReactNode` | | |
| `DatePicker` | `value` / `defaultValue` / `onValueChange` | `Date \| null` | | 달력 팝오버에서 선택 |
| | `min` / `max` / `clearable` | `Date` / `Date` / `boolean` | | `Calendar` 단독 사용도 가능 |
| `InputNumber` | `value` / `defaultValue` / `onValueChange` | `number \| null` | | |
| | `min` / `max` / `step` / `hideStepper` | `number` | `step=1` | +/- 스테퍼 포함 |
| `Slider` | `value` / `defaultValue` / `onValueChange` | `number` | | |
| | `min` / `max` / `step` / `showValue` | `number` / `boolean` | `0` / `100` / `1` | |
| `Rate` | `value` / `defaultValue` / `onValueChange` | `number` | | 같은 별 재클릭 시 0으로 초기화 |
| | `count` / `allowHalf` / `readOnly` | `number` / `boolean` / `boolean` | `5` | |
| `Segmented` | `options` | `SegmentedOption[]` | 필수 | `{ value, label, disabled? }` |
| | `value` / `defaultValue` / `onValueChange` | `string` | | `size`, `block` 지원 |
| | `variant` | `'inset' \| 'joined'` | `'inset'` | `joined`는 간격 없이 테두리를 공유하고 선택 항목을 반전 표시 |
| `Tag` | `tone` | `'default' \| 'accent' \| 'positive' \| 'negative' \| 'muted'` | `'default'` | |
| | `closable` / `onClose` | `boolean` / `() => void` | | |
| `Empty` | `title` / `description` / `icon` / `action` | `ReactNode` | | 빈 상태 표시 |
| `Statistic` | `label` / `value` | `ReactNode` | 필수 | tabular-nums 큰 숫자 |
| | `prefix` / `suffix` / `delta` / `deltaTone` | `ReactNode` | | 증감 표시 |
| `Timeline` | `items` | `TimelineItem[]` | 필수 | `{ key, title, description?, time?, tone? }` |
| `Steps` | `items` / `current` | `StepItem[]` / `number` | 필수 | 이전 단계는 완료 표시 |
| | `orientation` / `onStepClick` | `'horizontal' \| 'vertical'` / `(index: number) => void` | | |
| `Spinner` | `size` / `label` | `'sm' \| 'md' \| 'lg'` / `string` | `'md'` | `role="status"` |
| `Kbd` | | | | 키보드 키 표시 |
| `AvatarGroup` | `max` / `size` | `number` / `AvatarSize` | | 초과분은 `+N` 칩으로 표시 |

---

## shadcn/ui 방식 복사해 쓰기

패키지를 설치하지 않고 필요한 파일만 프로젝트로 복사해 커스터마이징할 수 있습니다.

1. `src/styles/tokens.css`와 `src/styles/components.css`를 프로젝트 스타일 폴더로 복사해 import 합니다. (전역 스타일이 필요하면 `src/styles/base.css`도 함께)
2. `src/utils/cn.ts`와 `src/theme/themes.ts`를 복사합니다. 테마 전환 UI가 필요하면 `src/theme/ThemeProvider.tsx`도 복사합니다.
3. `src/components/`에서 필요한 컴포넌트 파일(예: `Button.tsx`, `Card.tsx`, `Modal.tsx`)만 복사합니다. 아래 표의 추가 파일이 필요한 컴포넌트는 해당 파일도 함께 복사합니다.

모든 컴포넌트는 공통으로 `src/utils/cn.ts`와 위 스타일 파일이 필요합니다. 그 외 추가 파일은 다음과 같습니다.

| 컴포넌트 | 추가로 복사할 파일 |
| --- | --- |
| `Modal`, `Drawer` | `src/utils/useDialogA11y.ts`, `src/utils/layerStack.ts` (react-dom 포털 사용) |
| `DatePicker` (`Calendar` 포함), `DropdownMenu`, `Popover` | `src/utils/useDismiss.ts`, `src/utils/layerStack.ts` |
| `AvatarGroup` | `src/components/Avatar.tsx` |
| 그 외 컴포넌트 | 추가 파일 없음 (`cn.ts`와 스타일만으로 동작) |

---

## 디렉터리 구조

```text
src/
├── index.ts                 # 전체 패키지 진입점
├── styles/
│   ├── tokens.css           # 6개 테마 CSS 변수 + .brutal-* 유틸리티
│   ├── base.css             # (선택) 전역 스타일: body/제목 폰트/스크롤바/모션 감소
│   ├── components.css       # 컴포넌트 스타일 (100% 테마 토큰 기반)
│   └── index.css            # tokens.css + base.css + components.css 통합 진입점
├── theme/
│   ├── themes.ts            # ThemeId, THEMES, getThemeMeta, applyTheme 등 (순수 TS)
│   ├── ThemeProvider.tsx    # React ThemeProvider / useTheme
│   └── index.ts
├── utils/
│   ├── cn.ts                # className 병합 유틸
│   ├── useDialogA11y.ts     # 포커스 트랩 / Esc 닫기 / 포커스 복원 훅
│   ├── useDismiss.ts        # 바깥 클릭 / Esc 닫기 훅 (Popover·DropdownMenu·DatePicker)
│   └── layerStack.ts        # 오버레이 레이어 스택 (Esc 최상위만 닫기)
└── components/
    ├── Accordion / Alert / Avatar / AvatarGroup / Badge
    ├── Breadcrumb / Button / Card / Checkbox / DatePicker
    ├── Drawer / DropdownMenu / Empty / Input / InputNumber
    ├── Kbd / Modal / Pagination / Popover / Progress / RadioGroup
    ├── Rate / Segmented / Select / Separator / Skeleton / Slider
    ├── Spinner / Statistic / Steps / Switch / Table / Tabs / Tag
    ├── Textarea / Timeline / Toast / Tooltip
    └── index.ts
```

---

## 가이드 페이지

소개와 컴포넌트 라이브 데모, 테마 스위처, 예시(대시보드·로그인·설정·상품 목록·게시판·프로필·테마 플레이그라운드)가 있는 가이드 페이지: https://y8nju.github.io/rawkit/

로컬에서 실행하려면:

```bash
npm run dev:docs    # 개발 서버
npm run build:docs  # docs-dist/ 정적 빌드
```

## 빌드 & 타입 검사 & 테스트

```bash
npm run typecheck
npm run build
npm test
```
