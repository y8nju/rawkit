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

import type { Lang } from './i18n.js';

const L = (lang: Lang, ko: string, en: string) => (lang === 'en' ? en : ko);

export interface PropRow {
  name: string;
  nameEn?: string;
  type: string;
  typeEn?: string;
  defaultValue?: string;
  defaultValueEn?: string;
  description?: string;
  descriptionEn?: string;
}

export interface ComponentEntry {
  slug: string;
  name: string;
  category: string;
  description: string;
  descriptionEn: string;
  demo: (lang: Lang) => ReactNode;
  code: string;
  codeEn?: string;
  props: PropRow[];
}

function Row({ children }: { children: ReactNode }) {
  return <div className="docs-row">{children}</div>;
}
function Stack({ children }: { children: ReactNode }) {
  return <div className="docs-stack">{children}</div>;
}

function ModalDemo({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>{L(lang,'모달 열기','Open modal')}</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        closeLabel={L(lang,'닫기','Close')}
        title={L(lang,'모달 제목','Modal title')}
        description={L(lang,'포털로 렌더링되고 중첩 모달도 순서대로 닫혀요.','Rendered in a portal; nested modals close in order.')}
        footer={<Button onClick={() => setOpen(false)}>{L(lang,'확인','OK')}</Button>}
      >
        {L(lang,'Esc, 오버레이 클릭, 닫기 버튼으로 닫을 수 있어요.','Close with Esc, overlay click, or the close button.')}
      </Modal>
    </>
  );
}

function DrawerDemo({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        {L(lang,'드로어 열기','Open drawer')}
      </Button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        closeLabel={L(lang,'닫기','Close')}
        title={L(lang,'필터','Filter')}
        footer={<Button onClick={() => setOpen(false)}>{L(lang,'적용','Apply')}</Button>}
      >
        <Stack>
          <Checkbox label={L(lang,'완료된 항목 숨기기','Hide completed')} />
          <Switch label={L(lang,'내 항목만 보기','Only my items')} />
        </Stack>
      </Drawer>
    </>
  );
}

function ToastDemo({ lang }: { lang: Lang }) {
  const { toast } = useToast();
  return (
    <Row>
      <Button onClick={() => toast({ title: L(lang,'저장 완료','Saved'), message: L(lang,'변경 사항이 저장됐어요.','Your changes were saved.'), closeLabel: L(lang,'알림 닫기','Dismiss notification') })}>
        {L(lang,'기본 토스트','Default toast')}
      </Button>
      <Button
        variant="secondary"
        onClick={() => toast({ title: L(lang,'오류','Error'), message: L(lang,'다시 시도해 주세요.','Please try again.'), tone: 'error', closeLabel: L(lang,'알림 닫기','Dismiss notification') })}
      >
        {L(lang,'오류 토스트','Error toast')}
      </Button>
    </Row>
  );
}

function TagDemo({ lang }: { lang: Lang }) {
  const labels = [L(lang,'디자인','Design'), L(lang,'개발','Dev'), L(lang,'기획','Planning')];
  const [tags, setTags] = useState([0, 1, 2]);
  return (
    <Row>
      {tags.map((tag) => (
        <Tag
          key={tag}
          tone="accent"
          closable
          closeLabel={L(lang,'태그 제거','Remove tag')}
          onClose={() => setTags(tags.filter((t) => t !== tag))}
        >
          {labels[tag]}
        </Tag>
      ))}
      {tags.length === 0 && <span>{L(lang,'태그를 모두 지웠어요.','All tags removed.')}</span>}
    </Row>
  );
}

function PaginationDemo({ lang }: { lang: Lang }) {
  const [page, setPage] = useState(3);
  return (
    <Pagination
      page={page}
      totalPages={12}
      onPageChange={setPage}
      ariaLabel={L(lang,'페이지','Pagination')}
      prevLabel={L(lang,'이전 페이지','Previous page')}
      nextLabel={L(lang,'다음 페이지','Next page')}
      pageLabel={(p) => L(lang,`${p} 페이지`,`Page ${p}`)}
    />
  );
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
    demo: (lang) => (
      <Row>
        <Button>{L(lang,'기본','Default')}</Button>
        <Button variant="secondary">{L(lang,'보조','Secondary')}</Button>
        <Button variant="danger">{L(lang,'삭제','Delete')}</Button>
        <Button variant="ghost">{L(lang,'고스트','Ghost')}</Button>
        <Button loading>{L(lang,'저장 중','Saving')}</Button>
      </Row>
    ),
    code: `<Button>기본</Button>\n<Button variant="secondary">보조</Button>\n<Button variant="danger">삭제</Button>\n<Button loading>저장 중</Button>`,
    codeEn: `<Button>Default</Button>\n<Button variant=\"secondary\">Secondary</Button>\n<Button variant=\"danger\">Delete</Button>\n<Button loading>Saving</Button>`,
    props: [
      { name: 'variant', type: "'primary' | 'secondary' | 'danger' | 'ghost'", defaultValue: "'primary'" },
      { name: 'size', type: "'sm' | 'md' | 'lg' | 'icon'", defaultValue: "'md'" },
      { name: 'fullWidth', type: 'boolean', defaultValue: 'false' },
      { name: 'loading', type: 'boolean', defaultValue: 'false', description: '비활성화 + 스피너 + aria-busy', descriptionEn: 'Disabled + spinner + aria-busy' },
    ],
  },
  {
    slug: 'badge',
    name: 'Badge',
    category: '일반',
    description: '상태나 숫자를 작게 표시하는 배지예요.',
    descriptionEn: 'A small badge for status or numbers.',
    demo: (lang) => (
      <Row>
        <Badge>{L(lang,'기본','Default')}</Badge>
        <Badge numeric dot>D-7</Badge>
        <Badge strikethrough>{L(lang,'마감','Closed')}</Badge>
      </Row>
    ),
    code: `<Badge>기본</Badge>\n<Badge numeric dot>D-7</Badge>`,
    codeEn: `<Badge>Default</Badge>\n<Badge numeric dot>D-7</Badge>`,
    props: [
      { name: 'variant', type: 'BadgeVariant', defaultValue: "'default'" },
      { name: 'size', type: "'sm' | 'md'", defaultValue: "'md'" },
      { name: 'numeric', type: 'boolean', description: 'tabular-nums 정렬', descriptionEn: 'tabular-nums alignment' },
      { name: 'dot / strikethrough', type: 'boolean' },
    ],
  },
  {
    slug: 'tag',
    name: 'Tag',
    category: '일반',
    description: '닫기 버튼을 붙일 수 있는 태그예요.',
    descriptionEn: 'A tag with an optional close button.',
    demo: (lang) => <TagDemo lang={lang} />,
    code: `<Tag tone="accent" closable onClose={remove}>디자인</Tag>`,
    codeEn: `<Tag tone=\"accent\" closable onClose={remove}>Design</Tag>`,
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
    demo: (lang) => (
      <Row>
        <Avatar fallback={L(lang,'김','Kim')} />
        <Avatar fallback="AB" shape="circle" />
        <Avatar fallback="XL" size="xl" />
      </Row>
    ),
    code: `<Avatar src="/me.png" alt="내 사진" fallback="김" />`,
    codeEn: `<Avatar src=\"/me.png\" alt=\"My photo\" fallback=\"Kim\" />`,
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
    demo: (lang) => (
      <AvatarGroup max={3} overflowLabel={(count) => L(lang,`외 ${count}명`,`${count} more people`)}>
        <Avatar fallback={L(lang,'가','A')} />
        <Avatar fallback={L(lang,'나','B')} />
        <Avatar fallback={L(lang,'다','C')} />
        <Avatar fallback={L(lang,'라','D')} />
        <Avatar fallback={L(lang,'마','E')} />
      </AvatarGroup>
    ),
    code: `<AvatarGroup max={3}>\n  <Avatar fallback="가" /> ...\n</AvatarGroup>`,
    codeEn: `<AvatarGroup max={3}>\n  <Avatar fallback=\"A\" /> ...\n</AvatarGroup>`,
    props: [
      { name: 'max', type: 'number', description: '표시할 최대 개수', descriptionEn: 'Maximum number shown' },
      { name: 'size', type: 'AvatarSize', defaultValue: "'md'" },
      { name: 'overflowLabel', type: 'string | ((count: number) => string)', description: '초과 칩 접근성 라벨 ({count} 템플릿 가능)', descriptionEn: 'Overflow chip label ({count} template allowed)' },
    ],
  },
  {
    slug: 'kbd',
    name: 'Kbd',
    category: '일반',
    description: '키보드 단축키를 표시해요.',
    descriptionEn: 'Displays a keyboard shortcut.',
    demo: (lang) => (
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
    demo: (lang) => (
      <Stack>
        <Separator />
        <Separator label={L(lang,'또는','or')} />
      </Stack>
    ),
    code: `<Separator label="또는" />`,
    codeEn: `<Separator label=\"or\" />`,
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
    demo: (lang) => (
      <Row>
        <Spinner size="sm" label={L(lang,'로딩 중','Loading')} />
        <Spinner label={L(lang,'로딩 중','Loading')} />
        <Spinner size="lg" label={L(lang,'로딩 중','Loading')} />
      </Row>
    ),
    code: `<Spinner />`,
    props: [
      { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'" },
      { name: 'label', type: 'string', defaultValue: "'로딩 중'", defaultValueEn: "'Loading'", description: '접근성 로딩 라벨 (언어에 맞는 라벨 전달)', descriptionEn: 'Accessible loading label (pass a localized label; the library default is Korean)' },
    ],
  },
  {
    slug: 'input',
    name: 'Input',
    category: '폼 입력',
    description: '라벨, 도움말, 오류 메시지를 갖춘 텍스트 입력이에요.',
    descriptionEn: 'Text input with label, helper text and error message.',
    demo: (lang) => (
      <Stack>
        <Input label={L(lang,'이메일','Email')} placeholder="you@example.com" />
        <Input label={L(lang,'금액','Amount')} numeric defaultValue="1,200,000" helperText={L(lang,'숫자 정렬 적용','Numeric alignment')} />
        <Input label={L(lang,'이름','Name')} error={L(lang,'필수 입력 항목이에요','This field is required')} />
      </Stack>
    ),
    code: `<Input label="이메일" placeholder="you@example.com" />`,
    codeEn: `<Input label=\"Email\" placeholder=\"you@example.com\" />`,
    props: [
      { name: 'label / helperText / error', type: 'ReactNode', description: 'error 시 aria-invalid + role=alert', descriptionEn: 'aria-invalid + role=alert when error is set' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'" },
      { name: 'numeric', type: 'boolean', description: 'tabular-nums', descriptionEn: 'tabular-nums' },
      { name: 'leftSlot / rightSlot', type: 'ReactNode' },
    ],
  },
  {
    slug: 'textarea',
    name: 'Textarea',
    category: '폼 입력',
    description: 'Input과 같은 필드 패턴의 여러 줄 입력이에요.',
    descriptionEn: 'Multi-line input with the same field pattern as Input.',
    demo: (lang) => <Textarea label={L(lang,'메모','Memo')} placeholder={L(lang,'내용을 입력하세요','Enter text')} rows={3} />,
    code: `<Textarea label="메모" rows={3} />`,
    codeEn: `<Textarea label=\"Memo\" rows={3} />`,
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
    demo: (lang) => (
      <Select
        label={L(lang,'등급','Grade')}
        placeholder={L(lang,'선택하세요','Select')}
        options={[
          { value: 'a', label: L(lang,'A등급','Grade A') },
          { value: 'b', label: L(lang,'B등급','Grade B') },
        ]}
      />
    ),
    code: `<Select label="등급" options={[{ value: 'a', label: 'A등급' }]} />`,
    codeEn: `<Select label=\"Grade\" options={[{ value: 'a', label: 'Grade A' }]} />`,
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
    demo: (lang) => (
      <Stack>
        <Checkbox label={L(lang,'이용약관에 동의합니다','I agree to the terms')} defaultChecked />
        <Checkbox label={L(lang,'전체 선택','Select all')} indeterminate description={L(lang,'일부만 선택됨','Partially selected')} />
      </Stack>
    ),
    code: `<Checkbox label="동의합니다" defaultChecked />`,
    codeEn: `<Checkbox label=\"I agree\" defaultChecked />`,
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
    demo: (lang) => (
      <Switch label={L(lang,'푸시 알림','Push notifications')} description={L(lang,'중요한 소식만 보내요','Only important updates')} defaultChecked />
    ),
    code: `<Switch label="푸시 알림" defaultChecked />`,
    codeEn: `<Switch label=\"Push notifications\" defaultChecked />`,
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
    demo: (lang) => (
      <RadioGroup
        label={L(lang,'배송 방법','Shipping')}
        defaultValue="fast"
        options={[
          { value: 'fast', label: L(lang,'빠른 배송','Express'), description: L(lang,'내일 도착','Arrives tomorrow') },
          { value: 'normal', label: L(lang,'일반 배송','Standard'), description: L(lang,'2~3일 소요','2-3 days') },
        ]}
      />
    ),
    code: `<RadioGroup label="배송 방법" options={[...]} />`,
    codeEn: `<RadioGroup label=\"Shipping\" options={[...]} />`,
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
    demo: (lang) => <InputNumber label={L(lang,'수량','Quantity')} defaultValue={3} min={0} max={10} incrementLabel={L(lang,'증가','Increase')} decrementLabel={L(lang,'감소','Decrease')} />,
    code: `<InputNumber label="수량" min={0} max={10} />`,
    codeEn: `<InputNumber label=\"Quantity\" min={0} max={10} />`,
    props: [
      { name: 'value / defaultValue / onValueChange', type: 'number | null' },
      { name: 'min / max / step', type: 'number', defaultValue: 'step=1' },
      { name: 'hideStepper', type: 'boolean' },
      { name: 'incrementLabel / decrementLabel', type: 'string', description: '스테퍼 버튼 접근성 라벨', descriptionEn: 'Stepper button labels' },
    ],
  },
  {
    slug: 'slider',
    name: 'Slider',
    category: '폼 입력',
    description: '채워진 트랙과 각진 썸을 가진 슬라이더예요.',
    descriptionEn: 'Slider with filled track and square thumb.',
    demo: (lang) => <Slider label={L(lang,'볼륨','Volume')} defaultValue={60} showValue />,
    code: `<Slider label="볼륨" defaultValue={60} showValue />`,
    codeEn: `<Slider label=\"Volume\" defaultValue={60} showValue />`,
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
    demo: (lang) => <Rate allowHalf defaultValue={3.5} ratingLabel={(value, count) => L(lang,`별점 ${value} / ${count}`,`Rated ${value} out of ${count}`)} starLabel={(value) => L(lang,`${value}점`,`${value} stars`)} />,
    code: `<Rate allowHalf defaultValue={3.5} />`,
    props: [
      { name: 'value / defaultValue / onValueChange', type: 'number' },
      { name: 'count', type: 'number', defaultValue: '5' },
      { name: 'allowHalf / readOnly', type: 'boolean' },
      { name: 'ratingLabel / starLabel', type: 'string | ((value, count?) => string)', description: '접근성 라벨 ({value}/{count} 템플릿 가능)', descriptionEn: 'Accessible labels ({value}/{count} templates allowed)' },
    ],
  },
  {
    slug: 'segmented',
    name: 'Segmented',
    category: '폼 입력',
    description: '기간 전환 같은 단일 선택 세그먼트 컨트롤이에요.',
    descriptionEn: 'Segmented control for single selection like period switching.',
    demo: (lang) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'flex-start' }}>
        <Segmented
          options={[
            { value: 'day', label: L(lang,'일간','Daily') },
            { value: 'week', label: L(lang,'주간','Weekly') },
            { value: 'month', label: L(lang,'월간','Monthly') },
          ]}
        />
        <Segmented
          variant="joined"
          options={[
            { value: 'day', label: L(lang,'일간','Daily') },
            { value: 'week', label: L(lang,'주간','Weekly') },
            { value: 'month', label: L(lang,'월간','Monthly') },
          ]}
        />
      </div>
    ),
    code: `<Segmented options={[{ value: 'day', label: '일간' }, ...]} />
<Segmented variant="joined" options={[...]} />`,
    codeEn: `<Segmented options={[{ value: 'day', label: 'Daily' }, ...]} />
<Segmented variant="joined" options={[...]} />`,
    props: [
      { name: 'options', type: 'SegmentedOption[]' },
      { name: 'value / defaultValue / onValueChange', type: 'string' },
      { name: 'size / block', type: "'sm' | 'md' | 'lg' / boolean" },
      { name: 'variant', type: "'inset' | 'joined'" },
    ],
  },
  {
    slug: 'date-picker',
    name: 'DatePicker',
    category: '폼 입력',
    description: '달력 팝오버에서 날짜를 고르는 입력이에요.',
    descriptionEn: 'Date input with a calendar popover.',
    demo: (lang) => (
      <DatePicker
        label={L(lang,'시작일','Start date')}
        placeholder={L(lang,'날짜 선택','Select date')}
        clearable
        clearLabel={L(lang,'날짜 지우기','Clear date')}
        weekdays={lang === 'en' ? ['Su','Mo','Tu','We','Th','Fr','Sa'] : ['일','월','화','수','목','금','토']}
        prevMonthLabel={L(lang,'이전 달','Previous month')}
        nextMonthLabel={L(lang,'다음 달','Next month')}
      />
    ),
    code: `<DatePicker label="시작일" clearable />`,
    codeEn: `<DatePicker label=\"Start date\" clearable />`,
    props: [
      { name: 'value / defaultValue / onValueChange', type: 'Date | null' },
      { name: 'min / max', type: 'Date' },
      { name: 'clearable', type: 'boolean' },
      { name: 'clearLabel', type: 'string', description: '지우기 버튼 접근성 라벨', descriptionEn: 'Clear button label' },
      { name: 'weekdays', type: 'readonly string[]', description: '일요일부터 요일 제목', descriptionEn: 'Weekday headings starting Sunday' },
      { name: 'prevMonthLabel / nextMonthLabel', type: 'string', description: '달 이동 버튼 접근성 라벨', descriptionEn: 'Month navigation labels' },
    ],
  },
  {
    slug: 'calendar',
    name: 'Calendar',
    category: '폼 입력',
    description: '단독으로 쓸 수 있는 달력이에요.',
    descriptionEn: 'A standalone calendar.',
    demo: (lang) => (
      <Calendar
        weekdays={lang === 'en' ? ['Su','Mo','Tu','We','Th','Fr','Sa'] : ['일','월','화','수','목','금','토']}
        prevMonthLabel={L(lang,'이전 달','Previous month')}
        nextMonthLabel={L(lang,'다음 달','Next month')}
      />
    ),
    code: `<Calendar value={date} onSelect={setDate} />`,
    props: [
      { name: 'value / onSelect', type: 'Date | null / (date: Date) => void' },
      { name: 'min / max', type: 'Date' },
      { name: 'weekdays', type: 'readonly string[]', description: '일요일부터 요일 제목', descriptionEn: 'Weekday headings starting Sunday' },
      { name: 'prevMonthLabel / nextMonthLabel', type: 'string', description: '달 이동 버튼 접근성 라벨', descriptionEn: 'Month navigation labels' },
    ],
  },
  {
    slug: 'card',
    name: 'Card',
    category: '데이터 표시',
    description: '하드 섀도우 카드와 헤더/본문/푸터 서브 컴포넌트예요.',
    descriptionEn: 'Hard-shadow card with header/body/footer subcomponents.',
    demo: (lang) => (
      <Card>
        <CardHeader>
          <CardTitle>{L(lang,'프로젝트 rawkit','Project rawkit')}</CardTitle>
          <CardDescription>{L(lang,'브루탈리즘 컴포넌트 라이브러리','Brutalist component library')}</CardDescription>
        </CardHeader>
        <CardContent>{L(lang,'하드 섀도우와 굵은 보더가 기본 골격이에요.','Hard shadows and bold borders form the frame.')}</CardContent>
      </Card>
    ),
    code: `<Card>\n  <CardHeader><CardTitle>제목</CardTitle></CardHeader>\n  <CardContent>내용</CardContent>\n</Card>`,
    codeEn: `<Card>\n  <CardHeader><CardTitle>Title</CardTitle></CardHeader>\n  <CardContent>Body</CardContent>\n</Card>`,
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
    demo: (lang) => (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{L(lang,'이름','Name')}</TableHead>
            <TableHead>{L(lang,'상태','Status')}</TableHead>
            <TableHead align="right" numeric>{L(lang,'금액','Amount')}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>{L(lang,'김 rawkit','Kim rawkit')}</TableCell>
            <TableCell><Badge size="sm">{L(lang,'완료','Done')}</Badge></TableCell>
            <TableCell align="right" numeric>120,000</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>{L(lang,'이 토큰','Lee token')}</TableCell>
            <TableCell><Badge size="sm">{L(lang,'진행 중','In progress')}</Badge></TableCell>
            <TableCell align="right" numeric>84,500</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    ),
    code: `<Table>\n  <TableHeader><TableRow><TableHead>이름</TableHead></TableRow></TableHeader>\n  <TableBody>...</TableBody>\n</Table>`,
    codeEn: `<Table>\n  <TableHeader><TableRow><TableHead>Name</TableHead></TableRow></TableHeader>\n  <TableBody>...</TableBody>\n</Table>`,
    props: [
      { name: 'framed', type: 'boolean', defaultValue: 'true', description: '보더 카드 래퍼', descriptionEn: 'Bordered card wrapper' },
      { name: '셀 align / numeric', nameEn: 'cell align / numeric', type: "'left' | 'center' | 'right' / boolean" },
    ],
  },
  {
    slug: 'statistic',
    name: 'Statistic',
    category: '데이터 표시',
    description: '큰 숫자와 증감을 보여주는 통계 블록이에요.',
    descriptionEn: 'Statistic block with big number and delta.',
    demo: (lang) => (
      <Statistic
        label={L(lang,'이번 달 매출','Revenue this month')}
        value="1,240"
        suffix={L(lang,'만원','0k KRW')}
        delta="+12.4%"
        deltaTone="positive"
        description={L(lang,'전월 대비','vs last month')}
      />
    ),
    code: `<Statistic label="매출" value="1,240" suffix="만원" delta="+12.4%" deltaTone="positive" />`,
    codeEn: `<Statistic label=\"Revenue\" value=\"1,240\" suffix=\"0k KRW\" delta=\"+12.4%\" deltaTone=\"positive\" />`,
    props: [
      { name: 'label / value', type: 'ReactNode', description: '필수', descriptionEn: 'Required' },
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
    demo: (lang) => (
      <Stack>
        <Progress value={72} label={L(lang,'목표 달성률','Goal progress')} showValue />
        <Progress value={30} tone="positive" size="sm" />
      </Stack>
    ),
    code: `<Progress value={72} label="목표 달성률" showValue />`,
    codeEn: `<Progress value={72} label=\"Goal progress\" showValue />`,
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
    demo: (lang) => (
      <Timeline
        items={[
          { key: '1', title: L(lang,'배포 완료','Deployed'), time: '16:30', tone: 'positive', description: L(lang,'컴포넌트 16종 추가','Added 16 components') },
          { key: '2', title: L(lang,'검토 중','In review'), time: '15:47', description: L(lang,'단톡방 리뷰','Group review') },
          { key: '3', title: L(lang,'레포 생성','Repo created'), time: '14:33', tone: 'muted' },
        ]}
      />
    ),
    code: `<Timeline items={[{ key: '1', title: '배포 완료', time: '16:30' }]} />`,
    codeEn: `<Timeline items={[{ key: '1', title: 'Deployed', time: '16:30' }]} />`,
    props: [{ name: 'items', type: 'TimelineItem[]', description: '{ key, title, description?, time?, tone? }' }],
  },
  {
    slug: 'accordion',
    name: 'Accordion',
    category: '데이터 표시',
    description: '접었다 펼치는 패널이에요. single/multiple 모드를 지원해요.',
    descriptionEn: 'Collapsible panels. Supports single/multiple modes.',
    demo: (lang) => (
      <Accordion
        items={[
          { value: '1', title: L(lang,'테마는 어떻게 바꾸나요?','How do I switch themes?'), content: L(lang,'data-theme 속성이나 setTheme으로 바꿔요.','Use the data-theme attribute or setTheme.') },
          { value: '2', title: L(lang,'Tailwind가 필요한가요?','Do I need Tailwind?'), content: L(lang,'아니요. 순수 CSS 변수로 동작해요.','No. It runs on pure CSS variables.') },
        ]}
      />
    ),
    code: `<Accordion items={[{ value: '1', title: '질문', content: '답변' }]} />`,
    codeEn: `<Accordion items={[{ value: '1', title: 'Question', content: 'Answer' }]} />`,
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
    demo: (lang) => (
      <Empty
        title={L(lang,'검색 결과가 없어요','No results')}
        description={L(lang,'다른 키워드로 시도해 보세요.','Try a different keyword.')}
        action={<Button size="sm" variant="secondary">{L(lang,'필터 초기화','Reset filters')}</Button>}
      />
    ),
    code: `<Empty title="검색 결과가 없어요" />`,
    codeEn: `<Empty title=\"No results\" />`,
    props: [{ name: 'title / description / icon / action', type: 'ReactNode' }],
  },
  {
    slug: 'skeleton',
    name: 'Skeleton',
    category: '데이터 표시',
    description: '로딩 중 자리 표시자예요.',
    descriptionEn: 'Placeholder shown while loading.',
    demo: (lang) => (
      <Stack>
        <Skeleton variant="rect" height="3rem" />
        <Skeleton lines={3} />
      </Stack>
    ),
    code: `<Skeleton lines={3} />`,
    props: [
      { name: 'variant', type: "'rect' | 'text' | 'circle'", defaultValue: "'rect'" },
      { name: 'width / height / lines', type: 'CSS 값 / number', typeEn: 'CSS value / number' },
    ],
  },
  {
    slug: 'alert',
    name: 'Alert',
    category: '피드백',
    description: '톤별 역할(role)이 구분되는 알림 박스예요.',
    descriptionEn: 'Alert box with tone-based roles.',
    demo: (lang) => (
      <Stack>
        <Alert tone="positive" title={L(lang,'저장 완료','Saved')}>{L(lang,'변경 사항이 반영됐어요.','Your changes were applied.')}</Alert>
        <Alert tone="warning" title={L(lang,'주의','Warning')}>{L(lang,'삭제하면 되돌릴 수 없어요.','This cannot be undone.')}</Alert>
        <Alert tone="error" title={L(lang,'오류','Error')} closeLabel={L(lang,'닫기','Close')} onClose={() => {}}>{L(lang,'네트워크를 확인해 주세요.','Check your network.')}</Alert>
      </Stack>
    ),
    code: `<Alert tone="warning" title="주의">내용</Alert>`,
    codeEn: `<Alert tone=\"warning\" title=\"Warning\">Body</Alert>`,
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
    demo: (lang) => <ToastDemo lang={lang} />,
    code: `const { toast } = useToast();\ntoast({ title: '저장 완료', message: '...' });`,
    codeEn: `const { toast } = useToast();\ntoast({ title: 'Saved', message: '...' });`,
    props: [
      { name: 'ToastProvider position', type: 'ToastPosition', defaultValue: "'bottom-center'" },
      { name: 'defaultDuration / maxToasts', type: 'number', defaultValue: '3200 / 4' },
      { name: 'toast tone', type: "'default' | 'neutral' | 'positive' | 'warning' | 'error'" },
      { name: 'closeLabel', type: 'string', description: '닫기 버튼 라벨 (toast 옵션 또는 ToastProvider 기본값)', descriptionEn: 'Close label (per-toast option or ToastProvider default)' },
    ],
  },
  {
    slug: 'tabs',
    name: 'Tabs',
    category: '내비게이션',
    description: '화살표 키 이동을 지원하는 탭이에요.',
    descriptionEn: 'Tabs with arrow-key navigation.',
    demo: (lang) => (
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">{L(lang,'개요','Overview')}</TabsTrigger>
          <TabsTrigger value="spec">{L(lang,'스펙','Specs')}</TabsTrigger>
          <TabsTrigger value="review">{L(lang,'리뷰','Reviews')}</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">{L(lang,'화살표 키로 탭을 이동할 수 있어요.','Use arrow keys to move between tabs.')}</TabsContent>
        <TabsContent value="spec">{L(lang,'의존성 0, CSS 토큰 기반.','Zero dependencies, CSS tokens.')}</TabsContent>
        <TabsContent value="review">{L(lang,'아직 리뷰가 없어요.','No reviews yet.')}</TabsContent>
      </Tabs>
    ),
    code: `<Tabs defaultValue="a">\n  <TabsList><TabsTrigger value="a">개요</TabsTrigger></TabsList>\n  <TabsContent value="a">내용</TabsContent>\n</Tabs>`,
    codeEn: `<Tabs defaultValue=\"a\">\n  <TabsList><TabsTrigger value=\"a\">Overview</TabsTrigger></TabsList>\n  <TabsContent value=\"a\">Body</TabsContent>\n</Tabs>`,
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
    demo: (lang) => (
      <Breadcrumb
        ariaLabel={L(lang,'현재 위치','Breadcrumb')}
        items={[
          { label: L(lang,'홈','Home'), href: '/' },
          { label: L(lang,'컴포넌트','Components'), href: '/components' },
          { label: L(lang,'버튼','Button') },
        ]}
      />
    ),
    code: `<Breadcrumb items={[{ label: '홈', href: '/' }, { label: '버튼' }]} />`,
    codeEn: `<Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Button' }]} />`,
    props: [
      { name: 'items', type: 'BreadcrumbItem[]', description: '{ label, href? }' },
      { name: 'separator', type: 'ReactNode', defaultValue: "'/'" },
      { name: 'ariaLabel', type: 'string', defaultValue: "'breadcrumb'", description: '내비게이션 접근성 라벨', descriptionEn: 'Navigation accessible label' },
    ],
  },
  {
    slug: 'pagination',
    name: 'Pagination',
    category: '내비게이션',
    description: '말줄임을 자동 처리하는 페이지네이션이에요.',
    descriptionEn: 'Pagination with automatic ellipsis.',
    demo: (lang) => <PaginationDemo lang={lang} />,
    code: `<Pagination page={page} totalPages={12} onPageChange={setPage} />`,
    props: [
      { name: 'page / totalPages / onPageChange', type: 'number', description: '필수', descriptionEn: 'Required' },
      { name: 'siblingCount', type: 'number', defaultValue: '1' },
      { name: 'ariaLabel / prevLabel / nextLabel', type: 'string', description: '접근성 라벨', descriptionEn: 'Accessible labels' },
      { name: 'pageLabel', type: 'string | ((page: number) => string)', description: '페이지 버튼 라벨 ({page} 템플릿 가능)', descriptionEn: 'Page button label ({page} template allowed)' },
    ],
  },
  {
    slug: 'steps',
    name: 'Steps',
    category: '내비게이션',
    description: '단계 진행 상태를 보여줘요.',
    descriptionEn: 'Shows step progress.',
    demo: (lang) => (
      <Steps
        current={1}
        items={[
          { key: 'a', title: L(lang,'정보 입력','Details'), description: L(lang,'기본 정보','Basic info') },
          { key: 'b', title: L(lang,'확인','Review'), description: L(lang,'내용 검토','Check contents') },
          { key: 'c', title: L(lang,'완료','Done') },
        ]}
      />
    ),
    code: `<Steps current={1} items={[{ key: 'a', title: '입력' }, ...]} />`,
    codeEn: `<Steps current={1} items={[{ key: 'a', title: 'Details' }, ...]} />`,
    props: [
      { name: 'items / current', type: 'StepItem[] / number', description: '필수', descriptionEn: 'Required' },
      { name: 'orientation / onStepClick', type: "'horizontal' | 'vertical' / (index) => void" },
    ],
  },
  {
    slug: 'modal',
    name: 'Modal',
    category: '오버레이',
    description: '포털 렌더링, 포커스 트랩, 중첩 모달 순서를 지원하는 모달이에요.',
    descriptionEn: 'Modal with portal rendering, focus trap and nested ordering.',
    demo: (lang) => <ModalDemo lang={lang} />,
    code: `<Modal open={open} onClose={close} title="제목">내용</Modal>`,
    codeEn: `<Modal open={open} onClose={close} title=\"Title\">Body</Modal>`,
    props: [
      { name: 'open / onClose', type: 'boolean / () => void', description: '필수', descriptionEn: 'Required' },
      { name: 'title / eyebrow / description / footer', type: 'ReactNode' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'" },
      { name: 'disableClose', type: 'boolean', description: '닫기 전면 비활성화', descriptionEn: 'Disables all close actions' },
    ],
  },
  {
    slug: 'drawer',
    name: 'Drawer',
    category: '오버레이',
    description: '네 방향에서 슬라이드되는 드로어예요.',
    descriptionEn: 'Drawer sliding from any of four sides.',
    demo: (lang) => <DrawerDemo lang={lang} />,
    code: `<Drawer open={open} onClose={close} side="right" title="필터">내용</Drawer>`,
    codeEn: `<Drawer open={open} onClose={close} side=\"right\" title=\"Filter\">Body</Drawer>`,
    props: [
      { name: 'open / onClose', type: 'boolean / () => void', description: '필수', descriptionEn: 'Required' },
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
    demo: (lang) => (
      <DropdownMenu
        trigger={<Button variant="secondary">{L(lang,'메뉴 ▾','Menu ▾')}</Button>}
        items={[
          { key: 'edit', label: L(lang,'수정하기','Edit') },
          { key: 'copy', label: L(lang,'복제하기','Duplicate') },
          { key: 'del', label: L(lang,'삭제하기','Delete'), danger: true, separatorBefore: true },
        ]}
      />
    ),
    code: `<DropdownMenu trigger={<Button>메뉴</Button>} items={[...]} />`,
    codeEn: `<DropdownMenu trigger={<Button>Menu</Button>} items={[...]} />`,
    props: [
      { name: 'trigger / items', type: 'ReactElement / DropdownMenuItem[]', description: '필수', descriptionEn: 'Required' },
      { name: 'align', type: "'start' | 'end'", defaultValue: "'start'" },
    ],
  },
  {
    slug: 'popover',
    name: 'Popover',
    category: '오버레이',
    description: '네 방향 정렬을 지원하는 팝오버예요.',
    descriptionEn: 'Popover with four-side alignment.',
    demo: (lang) => (
      <Popover trigger={<Button variant="secondary">{L(lang,'팝오버','Popover')}</Button>} title={L(lang,'팝오버 제목','Popover title')}>
        {L(lang,'바깥을 클릭하거나 Esc를 누르면 닫혀요.','Click outside or press Esc to close.')}
      </Popover>
    ),
    code: `<Popover trigger={<Button>열기</Button>} title="제목">내용</Popover>`,
    codeEn: `<Popover trigger={<Button>Open</Button>} title=\"Title\">Body</Popover>`,
    props: [
      { name: 'trigger / children', type: 'ReactElement / ReactNode', description: '필수', descriptionEn: 'Required' },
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
    demo: (lang) => (
      <Tooltip content={L(lang,'툴팁이에요','This is a tooltip')}>
        <Button variant="ghost">{L(lang,'호버해 보세요','Hover me')}</Button>
      </Tooltip>
    ),
    code: `<Tooltip content="도움말"><Button>버튼</Button></Tooltip>`,
    codeEn: `<Tooltip content=\"Help\"><Button>Button</Button></Tooltip>`,
    props: [
      { name: 'content / children', type: 'ReactNode / ReactElement', description: '필수', descriptionEn: 'Required' },
      { name: 'side / delay', type: "'top' | 'bottom' | 'left' | 'right' / number", defaultValue: "'top' / 300" },
    ],
  },
];

export function findComponent(slug: string | undefined): ComponentEntry | undefined {
  return COMPONENTS.find((c) => c.slug === slug);
}
