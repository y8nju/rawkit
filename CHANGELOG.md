# Changelog

rawkit의 주요 변경 사항을 기록합니다. 형식은 [Keep a Changelog](https://keepachangelog.com/ko/1.1.0/)를 따릅니다.

## [0.1.0] - 2026-12-31

첫 태그 릴리스입니다. GitHub 의존성으로 고정해 사용할 수 있습니다.

```bash
npm install github:y8nju/rawkit#v0.1.0
```

### Added

- 컴포넌트 38종: Accordion, Alert, Avatar, AvatarGroup, Badge, Breadcrumb, Button, Calendar, Card, Checkbox, DatePicker, Drawer, DropdownMenu, Empty, Input, InputNumber, Kbd, Modal, Pagination, Popover, Progress, RadioGroup, Rate, Segmented, Select, Separator, Skeleton, Slider, Spinner, Statistic, Steps, Switch, Table, Tabs, Tag, Textarea, Timeline, Toast, Tooltip
- 테마 6종(brutalist, brutalist-muted, brutalist-pastel, brutalist-dark, paper, cobalt)과 `data-theme` 전환, SSR 테마 초기화 스크립트(`getThemeInitScript()`)
- Tailwind v4 토큰 브리지(`rawkit/tailwind.css`)
- 레이어드 CSS(`@layer base`/`components`)로 Tailwind 유틸리티가 컴포넌트 기본값을 덮어쓸 수 있음
- Segmented `variant="joined"`(공유 테두리)와 `variant="inset"`(기본)
- DropdownMenu 키보드 탐색(방향키/Home/End, 포커스 복귀)과 뷰포트 클램프
- 오버레이 레이어 스택: Modal 안 Popover·DropdownMenu·DatePicker는 Esc로 최상위부터 닫힘
- Modal/Drawer 포털 테마 동기화
- Calendar/DatePicker, Pagination, Rate, InputNumber, AvatarGroup, Toast, Breadcrumb 등의 aria-label 현지화 props
- 한국어/영어 라우팅 가이드(https://y8nju.github.io/rawkit/)와 복사 버튼·설치 명령 블록

[0.1.0]: https://github.com/y8nju/rawkit/releases/tag/v0.1.0
