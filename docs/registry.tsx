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
  Timeline,
  Tooltip,
  useToast,
} from '../src/index.js';

export interface PropRow {
  name: string;
  type: string;
  defaultValue?: string;
  description?: string;
}

export interface ComponentEntry {
  slug: string;
  name: string;
  category: string;
  description: string;
  descriptionEn: string;
  demo: () => ReactNode;
  code: string;
  props: PropRow[];
}

function Row({ children }: { children: ReactNode }) {
  return <div className="docs-row">{children}</div>;
}
function Stack({ children }: { children: ReactNode }) {
  return <div className="docs-stack">{children}</div>;
}

function ModalDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>모달 열기</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="모달 제목"
        description="포털로 렌더링되고 중첩 모달도 순서대로 닫혀요."
        footer={<Button onClick={() => setOpen(false)}>확인</Button>}
      >
        Esc, 오버레이 클릭, 닫기 버튼으로 닫을 수 있어요.
      </Modal>
    </>
  );
}

function DrawerDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        드로어 열기
      </Button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        title="필터"
        footer={<Button onClick={() => setOpen(false)}>적용</Button>}
      >
        <Stack>
          <Checkbox label="완료된 항목 숨기기" />
          <Switch label="내 항목만 보기" />
        </Stack>
      </Drawer>
    </>
  );
}

function ToastDemo() {
  const { toast } = useToast();
  return (
    <Row>
      <Button onClick={() => toast({ title: '저장 완료', message: '변경 사항이 저장됐어요.' })}>
        기본 토스트
      </Button>
      <Button
        variant="secondary"
        onClick={() => toast({ title: '오류', message: '다시 시도해 주세요.', tone: 'error' })}
      >
        오류 토스트
      </Button>
    </Row>
  );
}

function TagDemo() {
  const [tags, setTags] = useState(['디자인', '개발', '기획']);
  return (
    <Row>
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
      {tags.length === 0 && <span>태그를 모두 지웠어요.</span>}
    </Row>
  );
}

function PaginationDemo() {
  const [page, setPage] = useState(3);
  return <Pagination page={page} totalPages={12} onPageChange={setPage} />;
}

export const CATEGORIES = [
  '일반',
  '폼 입력',
  '데이터 표시',
  '피드백',
  '내비게이션',
  '오버레이',
] as const;

export const COMPONENTS: ComponentEntry[] = [
  {
    slug: 'button',
    name: 'Button',
    category: '일반',
    description: '하드 섀도우와 눌림 모션을 가진 기본 버튼이에요.',
    descriptionEn: 'The core button with hard shadow and press motion.',
    demo: () => (
      <Row>
        <Button>기본</Button>
        <Button variant="secondary">보조</Button>
        <Button variant="danger">삭제</Button>
        <Button variant="ghost">고스트</Button>
        <Button loading>저장 중</Button>
      </Row>
    ),
    code: `<Button>기본</Button>\n<Button variant="secondary">보조</Button>\n<Button variant="danger">삭제</Button>\n<Button loading>저장 중</Button>`,
    props: [
      { name: 'variant', type: "'primary' | 'secondary' | 'danger' | 'ghost'", defaultValue: "'primary'" },
      { name: 'size', type: "'sm' | 'md' | 'lg' | 'icon'", defaultValue: "'md'" },
      { name: 'fullWidth', type: 'boolean', defaultValue: 'false' },
      { name: 'loading', type: 'boolean', defaultValue: 'false', description: '비활성화 + 스피너 + aria-busy' },
    ],
  },
  {
    slug: 'badge',
    name: 'Badge',
    category: '일반',
    description: '상태나 숫자를 작게 표시하는 배지예요.',
    descriptionEn: 'A small badge for status or numbers.',
    demo: () => (
      <Row>
        <Badge>기본</Badge>
        <Badge numeric dot>D-7</Badge>
        <Badge strikethrough>마감</Badge>
      </Row>
    ),
    code: `<Badge>기본</Badge>\n<Badge numeric dot>D-7</Badge>`,
    props: [
      { name: 'variant', type: 'BadgeVariant', defaultValue: "'default'" },
      { name: 'size', type: "'sm' | 'md'", defaultValue: "'md'" },
      { name: 'numeric', type: 'boolean', description: 'tabular-nums 정렬' },
      { name: 'dot / strikethrough', type: 'boolean' },
    ],
  },
  {
    slug: 'tag',
    name: 'Tag',
    category: '일반',
    description: '닫기 버튼을 붙일 수 있는 태그예요.',
    descriptionEn: 'A tag with an optional close button.',
    demo: () => <TagDemo />,
    code: `<Tag tone="accent" closable onClose={remove}>디자인</Tag>`,
    props: [
      { name: 'tone', type: "'default' | 'accent' | 'positive' | 'negative' | 'muted'", defaultValue: "'default'" },
      { name: 'closable / onClose', type: 'boolean / () => void' },
    ],
  },
  {
    slug: 'avatar',
    name: 'Avatar',
    category: '일반',
    description: '이미지가 없거나 실패하면 이니셜을 보여줘요. 기본은 각진 형태예요.',
    descriptionEn: 'Shows initials when the image is missing or fails. Square by default.',
    demo: () => (
      <Row>
        <Avatar fallback="김" />
        <Avatar fallback="AB" shape="circle" />
        <Avatar fallback="XL" size="xl" />
      </Row>
    ),
    code: `<Avatar src="/me.png" alt="내 사진" fallback="김" />`,
    props: [
      { name: 'src / alt / fallback', type: 'string' },
      { name: 'size', type: "'sm' | 'md' | 'lg' | 'xl'", defaultValue: "'md'" },
      { name: 'shape', type: "'square' | 'circle'", defaultValue: "'square'" },
    ],
  },
  {
    slug: 'avatar-group',
    name: 'AvatarGroup',
    category: '일반',
    description: '아바타를 겹쳐 쌓고 초과분은 +N 칩으로 표시해요.',
    descriptionEn: 'Stacks avatars and collapses overflow into a +N chip.',
    demo: () => (
      <AvatarGroup max={3}>
        <Avatar fallback="가" />
        <Avatar fallback="나" />
        <Avatar fallback="다" />
        <Avatar fallback="라" />
        <Avatar fallback="마" />
      </AvatarGroup>
    ),
    code: `<AvatarGroup max={3}>\n  <Avatar fallback="가" /> ...\n</AvatarGroup>`,
    props: [
      { name: 'max', type: 'number', description: '표시할 최대 개수' },
      { name: 'size', type: 'AvatarSize', defaultValue: "'md'" },
    ],
  },
  {
    slug: 'kbd',
    name: 'Kbd',
    category: '일반',
    description: '키보드 단축키를 표시해요.',
    descriptionEn: 'Displays a keyboard shortcut.',
    demo: () => (
      <Row>
        <Kbd>⌘</Kbd> + <Kbd>K</Kbd>
      </Row>
    ),
    code: `<Kbd>⌘</Kbd> + <Kbd>K</Kbd>`,
    props: [{ name: 'children', type: 'ReactNode' }],
  },
  {
    slug: 'separator',
    name: 'Separator',
    category: '일반',
    description: '라벨을 넣을 수 있는 구분선이에요.',
    descriptionEn: 'A divider with an optional label.',
    demo: () => (
      <Stack>
        <Separator />
        <Separator label="또는" />
      </Stack>
    ),
    code: `<Separator label="또는" />`,
    props: [
      { name: 'orientation', type: "'horizontal' | 'vertical'", defaultValue: "'horizontal'" },
      { name: 'label', type: 'ReactNode' },
    ],
  },
  {
    slug: 'spinner',
    name: 'Spinner',
    category: '일반',
    description: '로딩 상태를 알리는 스피너예요.',
    descriptionEn: 'A spinner that signals loading.',
    demo: () => (
      <Row>
        <Spinner size="sm" />
        <Spinner />
        <Spinner size="lg" />
      </Row>
    ),
    code: `<Spinner />`,
    props: [
      { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'" },
      { name: 'label', type: 'string', defaultValue: "'로딩 중'" },
    ],
  },
  {
    slug: 'input',
    name: 'Input',
    category: '폼 입력',
    description: '라벨, 도움말, 오류 메시지를 갖춘 텍스트 입력이에요.',
    descriptionEn: 'Text input with label, helper text and error message.',
    demo: () => (
      <Stack>
        <Input label="이메일" placeholder="you@example.com" />
        <Input label="금액" numeric defaultValue="1,200,000" helperText="숫자 정렬 적용" />
        <Input label="이름" error="필수 입력 항목이에요" />
      </Stack>
    ),
    code: `<Input label="이메일" placeholder="you@example.com" />`,
    props: [
      { name: 'label / helperText / error', type: 'ReactNode', description: 'error 시 aria-invalid + role=alert' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'" },
      { name: 'numeric', type: 'boolean', description: 'tabular-nums' },
      { name: 'leftSlot / rightSlot', type: 'ReactNode' },
    ],
  },
  {
    slug: 'textarea',
    name: 'Textarea',
    category: '폼 입력',
    description: 'Input과 같은 필드 패턴의 여러 줄 입력이에요.',
    descriptionEn: 'Multi-line input with the same field pattern as Input.',
    demo: () => <Textarea label="메모" placeholder="내용을 입력하세요" rows={3} />,
    code: `<Textarea label="메모" rows={3} />`,
    props: [
      { name: 'label / helperText / error', type: 'ReactNode' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'" },
    ],
  },
  {
    slug: 'select',
    name: 'Select',
    category: '폼 입력',
    description: '옵션 배열이나 option 자식으로 쓰는 셀렉트예요.',
    descriptionEn: 'Select using an options array or option children.',
    demo: () => (
      <Select
        label="등급"
        placeholder="선택하세요"
        options={[
          { value: 'a', label: 'A등급' },
          { value: 'b', label: 'B등급' },
        ]}
      />
    ),
    code: `<Select label="등급" options={[{ value: 'a', label: 'A등급' }]} />`,
    props: [
      { name: 'options', type: '(SelectOption | SelectOptionGroup)[]' },
      { name: 'label / helperText / error / placeholder', type: 'ReactNode / string' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'" },
    ],
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    category: '폼 입력',
    description: '설명과 중간 상태(indeterminate)를 지원하는 체크박스예요.',
    descriptionEn: 'Checkbox with description and indeterminate state.',
    demo: () => (
      <Stack>
        <Checkbox label="이용약관에 동의합니다" defaultChecked />
        <Checkbox label="전체 선택" indeterminate description="일부만 선택됨" />
      </Stack>
    ),
    code: `<Checkbox label="동의합니다" defaultChecked />`,
    props: [
      { name: 'label / description', type: 'ReactNode' },
      { name: 'size', type: "'sm' | 'md'", defaultValue: "'md'" },
      { name: 'indeterminate', type: 'boolean' },
    ],
  },
  {
    slug: 'switch',
    name: 'Switch',
    category: '폼 입력',
    description: '켜고 끄는 스위치예요. 제어/비제어 모두 지원해요.',
    descriptionEn: 'A toggle switch. Controlled and uncontrolled.',
    demo: () => (
      <Switch label="푸시 알림" description="중요한 소식만 보내요" defaultChecked />
    ),
    code: `<Switch label="푸시 알림" defaultChecked />`,
    props: [
      { name: 'checked / defaultChecked', type: 'boolean' },
      { name: 'onCheckedChange', type: '(checked: boolean) => void' },
      { name: 'label / description / size', type: "ReactNode / ReactNode / 'sm' | 'md'" },
    ],
  },
  {
    slug: 'radio-group',
    name: 'RadioGroup',
    category: '폼 입력',
    description: '옵션 배열로 만드는 라디오 그룹이에요.',
    descriptionEn: 'Radio group built from an options array.',
    demo: () => (
      <RadioGroup
        label="배송 방법"
        defaultValue="fast"
        options={[
          { value: 'fast', label: '빠른 배송', description: '내일 도착' },
          { value: 'normal', label: '일반 배송', description: '2~3일 소요' },
        ]}
      />
    ),
    code: `<RadioGroup label="배송 방법" options={[...]} />`,
    props: [
      { name: 'options', type: 'RadioOption[]', description: '{ value, label, description?, disabled? }' },
      { name: 'value / defaultValue / onValueChange', type: 'string' },
      { name: 'orientation', type: "'vertical' | 'horizontal'", defaultValue: "'vertical'" },
    ],
  },
  {
    slug: 'input-number',
    name: 'InputNumber',
    category: '폼 입력',
    description: '스테퍼 버튼과 범위 제한이 있는 숫자 입력이에요.',
    descriptionEn: 'Number input with stepper buttons and range limits.',
    demo: () => <InputNumber label="수량" defaultValue={3} min={0} max={10} />,
    code: `<InputNumber label="수량" min={0} max={10} />`,
    props: [
      { name: 'value / defaultValue / onValueChange', type: 'number | null' },
      { name: 'min / max / step', type: 'number', defaultValue: 'step=1' },
      { name: 'hideStepper', type: 'boolean' },
    ],
  },
  {
    slug: 'slider',
    name: 'Slider',
    category: '폼 입력',
    description: '채워진 트랙과 각진 썸을 가진 슬라이더예요.',
    descriptionEn: 'Slider with filled track and square thumb.',
    demo: () => <Slider label="볼륨" defaultValue={60} showValue />,
    code: `<Slider label="볼륨" defaultValue={60} showValue />`,
    props: [
      { name: 'value / defaultValue / onValueChange', type: 'number' },
      { name: 'min / max / step', type: 'number', defaultValue: '0 / 100 / 1' },
      { name: 'label / showValue', type: 'ReactNode / boolean' },
    ],
  },
  {
    slug: 'rate',
    name: 'Rate',
    category: '폼 입력',
    description: '반쪽 별을 지원하는 별점 입력이에요. 같은 별을 다시 누르면 초기화돼요.',
    descriptionEn: 'Star rating with half-star support. Click again to clear.',
    demo: () => <Rate allowHalf defaultValue={3.5} />,
    code: `<Rate allowHalf defaultValue={3.5} />`,
    props: [
      { name: 'value / defaultValue / onValueChange', type: 'number' },
      { name: 'count', type: 'number', defaultValue: '5' },
      { name: 'allowHalf / readOnly', type: 'boolean' },
    ],
  },
  {
    slug: 'segmented',
    name: 'Segmented',
    category: '폼 입력',
    description: '기간 전환 같은 단일 선택 세그먼트 컨트롤이에요.',
    descriptionEn: 'Segmented control for single selection like period switching.',
    demo: () => (
      <Segmented
        options={[
          { value: 'day', label: '일간' },
          { value: 'week', label: '주간' },
          { value: 'month', label: '월간' },
        ]}
      />
    ),
    code: `<Segmented options={[{ value: 'day', label: '일간' }, ...]} />`,
    props: [
      { name: 'options', type: 'SegmentedOption[]' },
      { name: 'value / defaultValue / onValueChange', type: 'string' },
      { name: 'size / block', type: "'sm' | 'md' | 'lg' / boolean" },
    ],
  },
  {
    slug: 'date-picker',
    name: 'DatePicker',
    category: '폼 입력',
    description: '달력 팝오버에서 날짜를 고르는 입력이에요.',
    descriptionEn: 'Date input with a calendar popover.',
    demo: () => <DatePicker label="시작일" clearable />,
    code: `<DatePicker label="시작일" clearable />`,
    props: [
      { name: 'value / defaultValue / onValueChange', type: 'Date | null' },
      { name: 'min / max', type: 'Date' },
      { name: 'clearable', type: 'boolean' },
    ],
  },
  {
    slug: 'calendar',
    name: 'Calendar',
    category: '폼 입력',
    description: '단독으로 쓸 수 있는 달력이에요.',
    descriptionEn: 'A standalone calendar.',
    demo: () => <Calendar />,
    code: `<Calendar value={date} onSelect={setDate} />`,
    props: [
      { name: 'value / onSelect', type: 'Date | null / (date: Date) => void' },
      { name: 'min / max', type: 'Date' },
    ],
  },
  {
    slug: 'card',
    name: 'Card',
    category: '데이터 표시',
    description: '하드 섀도우 카드와 헤더/본문/푸터 서브 컴포넌트예요.',
    descriptionEn: 'Hard-shadow card with header/body/footer subcomponents.',
    demo: () => (
      <Card>
        <CardHeader>
          <CardTitle>프로젝트 rawkit</CardTitle>
          <CardDescription>브루탈리즘 컴포넌트 라이브러리</CardDescription>
        </CardHeader>
        <CardContent>하드 섀도우와 굵은 보더가 기본 골격이에요.</CardContent>
      </Card>
    ),
    code: `<Card>\n  <CardHeader><CardTitle>제목</CardTitle></CardHeader>\n  <CardContent>내용</CardContent>\n</Card>`,
    props: [
      { name: 'variant', type: "'default' | 'sm' | 'box' | 'muted'", defaultValue: "'default'" },
      { name: 'padding', type: "'none' | 'sm' | 'md' | 'lg'", defaultValue: "'md'" },
    ],
  },
  {
    slug: 'table',
    name: 'Table',
    category: '데이터 표시',
    description: '숫자 열 정렬을 지원하는 테이블이에요.',
    descriptionEn: 'Table with numeric column alignment.',
    demo: () => (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>이름</TableHead>
            <TableHead>상태</TableHead>
            <TableHead align="right" numeric>금액</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>김 rawkit</TableCell>
            <TableCell><Badge size="sm">완료</Badge></TableCell>
            <TableCell align="right" numeric>120,000</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>이 토큰</TableCell>
            <TableCell><Badge size="sm">진행 중</Badge></TableCell>
            <TableCell align="right" numeric>84,500</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    ),
    code: `<Table>\n  <TableHeader><TableRow><TableHead>이름</TableHead></TableRow></TableHeader>\n  <TableBody>...</TableBody>\n</Table>`,
    props: [
      { name: 'framed', type: 'boolean', defaultValue: 'true', description: '보더 카드 래퍼' },
      { name: '셀 align / numeric', type: "'left' | 'center' | 'right' / boolean" },
    ],
  },
  {
    slug: 'statistic',
    name: 'Statistic',
    category: '데이터 표시',
    description: '큰 숫자와 증감을 보여주는 통계 블록이에요.',
    descriptionEn: 'Statistic block with big number and delta.',
    demo: () => (
      <Statistic
        label="이번 달 매출"
        value="1,240"
        suffix="만원"
        delta="+12.4%"
        deltaTone="positive"
        description="전월 대비"
      />
    ),
    code: `<Statistic label="매출" value="1,240" suffix="만원" delta="+12.4%" deltaTone="positive" />`,
    props: [
      { name: 'label / value', type: 'ReactNode', description: '필수' },
      { name: 'prefix / suffix / delta', type: 'ReactNode' },
      { name: 'deltaTone', type: "'positive' | 'negative' | 'neutral'" },
    ],
  },
  {
    slug: 'progress',
    name: 'Progress',
    category: '데이터 표시',
    description: '진행률을 막대로 보여줘요.',
    descriptionEn: 'Shows progress as a bar.',
    demo: () => (
      <Stack>
        <Progress value={72} label="목표 달성률" showValue />
        <Progress value={30} tone="positive" size="sm" />
      </Stack>
    ),
    code: `<Progress value={72} label="목표 달성률" showValue />`,
    props: [
      { name: 'value / max', type: 'number', defaultValue: 'max=100' },
      { name: 'tone', type: "'accent' | 'positive' | 'negative'", defaultValue: "'accent'" },
      { name: 'size / label / showValue', type: "'sm' | 'md' | 'lg' / ReactNode / boolean" },
    ],
  },
  {
    slug: 'timeline',
    name: 'Timeline',
    category: '데이터 표시',
    description: '시간 순 이벤트 목록이에요.',
    descriptionEn: 'A chronological list of events.',
    demo: () => (
      <Timeline
        items={[
          { key: '1', title: '배포 완료', time: '16:30', tone: 'positive', description: '컴포넌트 16종 추가' },
          { key: '2', title: '검토 중', time: '15:47', description: '단톡방 리뷰' },
          { key: '3', title: '레포 생성', time: '14:33', tone: 'muted' },
        ]}
      />
    ),
    code: `<Timeline items={[{ key: '1', title: '배포 완료', time: '16:30' }]} />`,
    props: [{ name: 'items', type: 'TimelineItem[]', description: '{ key, title, description?, time?, tone? }' }],
  },
  {
    slug: 'accordion',
    name: 'Accordion',
    category: '데이터 표시',
    description: '접었다 펼치는 패널이에요. single/multiple 모드를 지원해요.',
    descriptionEn: 'Collapsible panels. Supports single/multiple modes.',
    demo: () => (
      <Accordion
        items={[
          { value: '1', title: '테마는 어떻게 바꾸나요?', content: 'data-theme 속성이나 setTheme으로 바꿔요.' },
          { value: '2', title: 'Tailwind가 필요한가요?', content: '아니요. 순수 CSS 변수로 동작해요.' },
        ]}
      />
    ),
    code: `<Accordion items={[{ value: '1', title: '질문', content: '답변' }]} />`,
    props: [
      { name: 'items', type: 'AccordionItem[]' },
      { name: 'type', type: "'single' | 'multiple'", defaultValue: "'single'" },
      { name: 'value / defaultValue / onValueChange', type: 'string[]' },
    ],
  },
  {
    slug: 'empty',
    name: 'Empty',
    category: '데이터 표시',
    description: '데이터가 없을 때 보여주는 빈 상태예요.',
    descriptionEn: 'Empty state shown when there is no data.',
    demo: () => (
      <Empty
        title="검색 결과가 없어요"
        description="다른 키워드로 시도해 보세요."
        action={<Button size="sm" variant="secondary">필터 초기화</Button>}
      />
    ),
    code: `<Empty title="검색 결과가 없어요" />`,
    props: [{ name: 'title / description / icon / action', type: 'ReactNode' }],
  },
  {
    slug: 'skeleton',
    name: 'Skeleton',
    category: '데이터 표시',
    description: '로딩 중 자리 표시자예요.',
    descriptionEn: 'Placeholder shown while loading.',
    demo: () => (
      <Stack>
        <Skeleton variant="rect" height="3rem" />
        <Skeleton lines={3} />
      </Stack>
    ),
    code: `<Skeleton lines={3} />`,
    props: [
      { name: 'variant', type: "'rect' | 'text' | 'circle'", defaultValue: "'rect'" },
      { name: 'width / height / lines', type: 'CSS 값 / number' },
    ],
  },
  {
    slug: 'alert',
    name: 'Alert',
    category: '피드백',
    description: '톤별 역할(role)이 구분되는 알림 박스예요.',
    descriptionEn: 'Alert box with tone-based roles.',
    demo: () => (
      <Stack>
        <Alert tone="positive" title="저장 완료">변경 사항이 반영됐어요.</Alert>
        <Alert tone="warning" title="주의">삭제하면 되돌릴 수 없어요.</Alert>
        <Alert tone="error" title="오류" onClose={() => {}}>네트워크를 확인해 주세요.</Alert>
      </Stack>
    ),
    code: `<Alert tone="warning" title="주의">내용</Alert>`,
    props: [
      { name: 'tone', type: "'default' | 'positive' | 'warning' | 'error'", defaultValue: "'default'" },
      { name: 'title / onClose', type: 'ReactNode / () => void' },
    ],
  },
  {
    slug: 'toast',
    name: 'Toast',
    category: '피드백',
    description: 'ToastProvider와 useToast로 띄우는 토스트예요.',
    descriptionEn: 'Toasts via ToastProvider and useToast.',
    demo: () => <ToastDemo />,
    code: `const { toast } = useToast();\ntoast({ title: '저장 완료', message: '...' });`,
    props: [
      { name: 'ToastProvider position', type: 'ToastPosition', defaultValue: "'bottom-center'" },
      { name: 'defaultDuration / maxToasts', type: 'number', defaultValue: '3200 / 4' },
      { name: 'toast tone', type: "'default' | 'neutral' | 'positive' | 'warning' | 'error'" },
    ],
  },
  {
    slug: 'tabs',
    name: 'Tabs',
    category: '내비게이션',
    description: '화살표 키 이동을 지원하는 탭이에요.',
    descriptionEn: 'Tabs with arrow-key navigation.',
    demo: () => (
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">개요</TabsTrigger>
          <TabsTrigger value="spec">스펙</TabsTrigger>
          <TabsTrigger value="review">리뷰</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">화살표 키로 탭을 이동할 수 있어요.</TabsContent>
        <TabsContent value="spec">의존성 0, CSS 토큰 기반.</TabsContent>
        <TabsContent value="review">아직 리뷰가 없어요.</TabsContent>
      </Tabs>
    ),
    code: `<Tabs defaultValue="a">\n  <TabsList><TabsTrigger value="a">개요</TabsTrigger></TabsList>\n  <TabsContent value="a">내용</TabsContent>\n</Tabs>`,
    props: [
      { name: 'value / defaultValue / onValueChange', type: 'string' },
      { name: 'variant', type: "'segmented' | 'underline'", defaultValue: "'segmented'" },
    ],
  },
  {
    slug: 'breadcrumb',
    name: 'Breadcrumb',
    category: '내비게이션',
    description: '현재 위치 경로를 보여줘요.',
    descriptionEn: 'Shows the current location path.',
    demo: () => (
      <Breadcrumb
        items={[
          { label: '홈', href: '/' },
          { label: '컴포넌트', href: '/components' },
          { label: '버튼' },
        ]}
      />
    ),
    code: `<Breadcrumb items={[{ label: '홈', href: '/' }, { label: '버튼' }]} />`,
    props: [
      { name: 'items', type: 'BreadcrumbItem[]', description: '{ label, href? }' },
      { name: 'separator', type: 'ReactNode', defaultValue: "'/'" },
    ],
  },
  {
    slug: 'pagination',
    name: 'Pagination',
    category: '내비게이션',
    description: '말줄임을 자동 처리하는 페이지네이션이에요.',
    descriptionEn: 'Pagination with automatic ellipsis.',
    demo: () => <PaginationDemo />,
    code: `<Pagination page={page} totalPages={12} onPageChange={setPage} />`,
    props: [
      { name: 'page / totalPages / onPageChange', type: 'number', description: '필수' },
      { name: 'siblingCount', type: 'number', defaultValue: '1' },
    ],
  },
  {
    slug: 'steps',
    name: 'Steps',
    category: '내비게이션',
    description: '단계 진행 상태를 보여줘요.',
    descriptionEn: 'Shows step progress.',
    demo: () => (
      <Steps
        current={1}
        items={[
          { key: 'a', title: '정보 입력', description: '기본 정보' },
          { key: 'b', title: '확인', description: '내용 검토' },
          { key: 'c', title: '완료' },
        ]}
      />
    ),
    code: `<Steps current={1} items={[{ key: 'a', title: '입력' }, ...]} />`,
    props: [
      { name: 'items / current', type: 'StepItem[] / number', description: '필수' },
      { name: 'orientation / onStepClick', type: "'horizontal' | 'vertical' / (index) => void" },
    ],
  },
  {
    slug: 'modal',
    name: 'Modal',
    category: '오버레이',
    description: '포털 렌더링, 포커스 트랩, 중첩 모달 순서를 지원하는 모달이에요.',
    descriptionEn: 'Modal with portal rendering, focus trap and nested ordering.',
    demo: () => <ModalDemo />,
    code: `<Modal open={open} onClose={close} title="제목">내용</Modal>`,
    props: [
      { name: 'open / onClose', type: 'boolean / () => void', description: '필수' },
      { name: 'title / eyebrow / description / footer', type: 'ReactNode' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'" },
      { name: 'disableClose', type: 'boolean', description: '닫기 전면 비활성화' },
    ],
  },
  {
    slug: 'drawer',
    name: 'Drawer',
    category: '오버레이',
    description: '네 방향에서 슬라이드되는 드로어예요.',
    descriptionEn: 'Drawer sliding from any of four sides.',
    demo: () => <DrawerDemo />,
    code: `<Drawer open={open} onClose={close} side="right" title="필터">내용</Drawer>`,
    props: [
      { name: 'open / onClose', type: 'boolean / () => void', description: '필수' },
      { name: 'side', type: "'left' | 'right' | 'top' | 'bottom'", defaultValue: "'right'" },
      { name: 'size / title / footer', type: "'sm' | 'md' | 'lg' / ReactNode" },
    ],
  },
  {
    slug: 'dropdown-menu',
    name: 'DropdownMenu',
    category: '오버레이',
    description: '위험 항목과 구분선을 지원하는 드롭다운 메뉴예요.',
    descriptionEn: 'Dropdown menu with danger items and separators.',
    demo: () => (
      <DropdownMenu
        trigger={<Button variant="secondary">메뉴 ▾</Button>}
        items={[
          { key: 'edit', label: '수정하기' },
          { key: 'copy', label: '복제하기' },
          { key: 'del', label: '삭제하기', danger: true, separatorBefore: true },
        ]}
      />
    ),
    code: `<DropdownMenu trigger={<Button>메뉴</Button>} items={[...]} />`,
    props: [
      { name: 'trigger / items', type: 'ReactElement / DropdownMenuItem[]', description: '필수' },
      { name: 'align', type: "'start' | 'end'", defaultValue: "'start'" },
    ],
  },
  {
    slug: 'popover',
    name: 'Popover',
    category: '오버레이',
    description: '네 방향 정렬을 지원하는 팝오버예요.',
    descriptionEn: 'Popover with four-side alignment.',
    demo: () => (
      <Popover trigger={<Button variant="secondary">팝오버</Button>} title="팝오버 제목">
        바깥을 클릭하거나 Esc를 누르면 닫혀요.
      </Popover>
    ),
    code: `<Popover trigger={<Button>열기</Button>} title="제목">내용</Popover>`,
    props: [
      { name: 'trigger / children', type: 'ReactElement / ReactNode', description: '필수' },
      { name: 'side / align', type: "'top' | 'bottom' | 'left' | 'right' / 'start' | 'center' | 'end'" },
      { name: 'open / onOpenChange', type: 'boolean / (open) => void' },
    ],
  },
  {
    slug: 'tooltip',
    name: 'Tooltip',
    category: '오버레이',
    description: '호버 지연과 포커스, Esc 닫기를 지원하는 툴팁이에요.',
    descriptionEn: 'Tooltip with hover delay, focus and Esc to close.',
    demo: () => (
      <Tooltip content="툴팁이에요">
        <Button variant="ghost">호버해 보세요</Button>
      </Tooltip>
    ),
    code: `<Tooltip content="도움말"><Button>버튼</Button></Tooltip>`,
    props: [
      { name: 'content / children', type: 'ReactNode / ReactElement', description: '필수' },
      { name: 'side / delay', type: "'top' | 'bottom' | 'left' | 'right' / number", defaultValue: "'top' / 300" },
    ],
  },
];

export function findComponent(slug: string | undefined): ComponentEntry | undefined {
  return COMPONENTS.find((c) => c.slug === slug);
}
