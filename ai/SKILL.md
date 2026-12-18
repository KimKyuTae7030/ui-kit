---
name: lumen-ui
description: Lumen UI 키트로 화면을 만들거나 고칠 때, 이미 있는 앱에 키트를 들일 때 쓴다. 컴포넌트를 찾고 고르는 법, 짜기 전에 보일 명세표, 추가 명령, 지켜야 할 화면 규칙, 끝내기 전에 확인할 것.
---

# Lumen UI 로 화면 짜기

이 프로젝트의 화면은 Lumen UI 키트로 만듭니다. 새로 그리기 전에 키트에서 찾고, `rules.md` 의 화면 규칙을 지킵니다. 팀원도 같은 규칙을 봅니다.

이미 화면이 있는 앱에 키트를 처음 들이는 일이면 `existing-app.md` 부터 봅니다. 막히면 `troubleshooting.md` 를 봅니다.

## 순서

1. **나누기** — 만들 화면을 부품 단위로 적습니다. 예: 카드 하나, 이름표와 스위치 세 줄, 저장 버튼.
2. **찾기** — `components.md` 에서 쓰임으로 찾고, 비슷한 것끼리는 아래 고르기 표로 고릅니다. 레지스트리에서 바로 찾을 때는 `npx shadcn@latest search @lumen -q "스위치"`.
3. **명세표 보이기** — 화면을 새로 짜거나 크게 바꿀 때는 짜기 전에 표를 보이고 사용자의 확인을 받습니다. 칸은 자리 · 쓸 부품 · 고른 까닭(고르기 표의 어느 줄) · 키트에 없어 새로 만들 것. 키트에 없는 것은 만들기 전에 묻습니다. 문구 하나 고치기 같은 작은 일은 건너뜁니다.
4. **예시 보기** — 쓰기 전에 예시 코드를 봅니다. `npx shadcn@latest view @lumen/switch`, 또는 문서 사이트 컴포넌트 페이지의 코드 탭.
5. **추가** — 프로젝트에 없는 것만 추가합니다. 스타일과 utils 는 함께 들어옵니다. `npx shadcn@latest add @lumen/card @lumen/switch @lumen/label`
6. **짜기** — 확인받은 명세표대로, `rules.md` 를 지킵니다. 색과 글자 크기는 토큰, 강조 버튼은 한 영역에 하나, 입력 칸에는 Label. 짜다가 명세표와 달라지면 다시 묻습니다.
7. **확인** — 바꾼 파일에 `npx eslint <파일>` 을 돌려 lumen 규칙 오류가 없어야 끝입니다. 밝은 테마와 어두운 테마를 한 번씩 봅니다.

## 비슷한 것 중에서 고르기

| 하고 싶은 것 | 쓸 것 | 쓰지 않을 것 |
|---|---|---|
| 켜면 바로 반영되는 설정 | Switch | Checkbox |
| 저장해야 반영되는 선택, 여러 개 고르기 | Checkbox | Switch |
| 2~4개 중 하나 (폼) | RadioGroup | Select |
| 2~4개 중 하나 (보기 전환) | ToggleGroup | Tabs |
| 다섯 개가 넘는 것 중 하나 | Select | RadioGroup |
| 찾아야 할 만큼 긴 목록에서 하나 | Combobox | Select |
| 휴대폰 기기 고르기 창이 나은 곳 | NativeSelect | Select |
| 이름표 · 설명 · 오류가 있는 입력 | Field | Label 과 p 를 따로 |
| 칸 앞뒤의 아이콘 · 단위 · 버튼 | InputGroup | 칸 위에 absolute 로 얹기 |
| 동작 몇 개를 버튼 하나에 모으기 | DropdownMenu | 버튼 여러 개 나열 |
| 버튼 옆의 짧은 설정 · 입력 | Popover | Dialog |
| 짧은 입력을 받는 창 | Dialog | 새 페이지 |
| 되돌릴 수 없는 동작 확인 | AlertDialog 와 destructive 동작 | Dialog, 브라우저 confirm() |
| 목록을 떠나지 않고 자세히 보기 · 길게 입력 | Sheet | 새 페이지 |
| 잠깐 알리고 사라질 결과 (저장했어요) | toast() | Alert |
| 화면에 남겨 둘 알림 | Alert | toast() |
| 앱 전체 검색 · 명령 (⌘K) | CommandDialog | 직접 만든 검색 창 |
| 같은 자리에서 내용 바꿔 보기 | Tabs | 버튼 여러 개 |
| 긴 내용 접어 두기 | Accordion | — |
| 지금 위치 보이기 | Breadcrumb | 제목 위의 글자 |
| 여러 쪽으로 나눈 목록 | Pagination | 끝없이 늘어나는 표 |
| 관련된 버튼 묶음 (서식 · 편집 도구) | Toolbar | div 에 버튼 나열 |
| 아이콘 버튼 설명 | Tooltip 과 aria-label | title 속성만 |
| 비어 있는 목록 | Empty | 빈 칸 그대로 |
| 내용이 들어올 자리 | Skeleton | Spinner |
| 버튼 안 · 작은 자리의 기다림 | Spinner | 글자만 바꾸기 |
| 값 범위 고르기 | Slider | 숫자 입력 칸만 |
| AI와 주고받는 대화 | Message 와 MessageList | div 에 말풍선 직접 |
| AI에게 보낼 글 · @멘션 | PromptInput | Textarea 와 버튼 따로 |
| AI 답의 근거 | Citation 과 Sources | 본문에 링크 늘어놓기 |
| 복사할 코드 · 명령 | CodeBlock | pre 만 |
| 이름 · 설명 · 동작이 한 줄인 목록, 설정 줄 | Item 과 ItemGroup | div 에 flex 로 직접 |
| 대시보드 맨 위의 숫자 | Stat | Card 에 글자 크기를 직접 |
| 페이지 제목 · 설명 · 페이지 동작 | PageHeader | h1 과 버튼을 따로 |
| 몇 단계로 나눈 일의 지금 위치 | Steps | Progress |
| 일이 일어난 순서 · 기록 | Timeline | Table |
| 앱 왼쪽 메뉴 | Sidebar | nav 에 링크 직접 |
| 접고 펴는 계층(폴더 · 조직) | Tree | Accordion 겹치기 |
| 크기 비교 · 시간에 따른 변화 · 나눈 몫 | Chart 의 BarChart · LineChart · SegmentedBar | 차트 라이브러리, 도넛 · 이중 축 |
| 날짜 하나 고르기 | DatePicker | Input 에 날짜를 글자로 |
| 파일 올리기 | FileUpload | 맨 파일 칸만 |

## lint 가 막는 것

`eslint.lumen.mjs` 의 `lumen/no-raw-style` 규칙입니다.

- style 에 색 값을 직접 쓰기 (`#e11d48`, `rgb(…)`, `oklch(…)`) → `var(--lm-danger)` 같은 토큰
- style 의 `fontSize` 에 숫자나 px → `var(--lm-text-md)` 같은 단계
- Tailwind 임의 값 (`bg-[#e11d48]`, `text-[13px]`) → 토큰

## 파일

- `rules.md` — 화면 규칙 전체
- `components.md` — 컴포넌트 목록과 쓰임 (레지스트리에서 만듭니다)
- `existing-app.md` — 이미 화면이 있는 앱에 키트 들이기
- `troubleshooting.md` — 막히면
- 프로젝트 맨 위 `eslint.lumen.mjs` — lint 규칙
