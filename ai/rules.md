# 화면 규칙

사람과 AI가 같은 규칙으로 화면을 짭니다. 이 파일은 AI 안내 스킬에도 그대로 들어갑니다. **lint** 가 붙은 규칙은 `lumen/no-raw-style` 이 막습니다.

## 색 · 글자 · 모양

- 색은 토큰만 씁니다. `var(--lm-primary)`, `var(--lm-fg)`, `var(--lm-muted)`, `var(--lm-border)`, `var(--lm-danger)` 처럼 씁니다. 16진수나 `rgb()` 를 직접 쓰지 않습니다. **lint**
- 글자 크기는 `var(--lm-text-xs)` 부터 `var(--lm-text-2xl)` 까지의 단계에서 고릅니다. 단계 밖의 값을 새로 만들지 않습니다. **lint**
- 둥글기와 그림자는 `var(--lm-radius)`, `var(--lm-shadow)` 를 씁니다.
- 키트에 있는 모양을 다시 만들지 않습니다. 버튼처럼 보이는 `div` 대신 `Button` 을 씁니다.

## 버튼과 행동

- 강조 버튼(`variant="default"`)은 한 영역에 하나만 둡니다. 나머지는 `outline` 이나 `ghost` 입니다.
- 버튼 이름은 일어나는 일 그대로 씁니다. “저장”, “초대 보내기”처럼 쓰고 “확인”, “제출”은 피합니다.
- 되돌릴 수 없는 동작은 `AlertDialog` 로 한 번 더 묻습니다. 동작 버튼은 `AlertDialogAction variant="destructive"` 이고 이름도 동작 그대로 “삭제”입니다.
- 동작이 세 개를 넘으면 버튼을 늘어놓지 않고 `DropdownMenu` 에 모읍니다. 지우는 동작은 메뉴 맨 끝, 선 아래에 둡니다.
- 아이콘만 있는 버튼(`size="icon"`)에는 `aria-label` 을 줍니다.

## 입력

- 입력 칸마다 이름표를 둡니다. 설명이나 오류가 붙는 칸은 `Field` 로 묶습니다(`FieldLabel` · `FieldDescription` · `FieldError`). placeholder 에는 예시만 적습니다.
- 오류는 칸의 `aria-invalid` 와 `FieldError` 로 알립니다. 무엇이 잘못됐고 어떻게 고치는지 적습니다.
- 칸 앞뒤의 아이콘 · 단위 · 버튼은 `InputGroup` 으로 붙입니다.
- 켜면 바로 반영되면 `Switch`, 저장해야 반영되면 `Checkbox` 입니다.
- 하나를 고를 때 2~4개면 `RadioGroup` 이나 `ToggleGroup`, 그보다 많으면 `Select`, 찾아야 할 만큼 길면 `Combobox` 입니다. 휴대폰 기기 창이 나은 곳은 `NativeSelect` 입니다.

## 상태와 피드백

- 상태를 색으로만 말하지 않습니다. `Badge` 에 “진행 중”, “지연”처럼 글자를 함께 씁니다.
- 불러오는 동안에는 실제 내용 자리에 `Skeleton` 을 두고, 진행률을 알면 `Progress` 를 씁니다. 버튼 안이나 작은 자리의 짧은 기다림은 `Spinner` 입니다.
- 비어 있으면 `Empty` 로 무엇을 하면 채워지는지 보여 줍니다. 빈 화면은 다음 행동으로 이어집니다.
- 화면 안에 남겨 둘 알림은 `Alert`, 잠깐 알리고 사라질 결과(“저장했어요”)는 `toast()` 입니다. 실패한 결과는 `toast.error()` 에 다시 할 방법을 버튼으로 붙입니다.

## 구조

- 관련된 입력과 행동은 `Card` 하나로 묶고, 행동 버튼은 `CardFooter` 에 둡니다.
- 같은 자리에서 바꿔 볼 내용은 `Tabs`, 접어 둘 긴 내용은 `Accordion` 입니다.
- 버튼 옆의 짧은 설정은 `Popover`, 목록을 떠나지 않고 자세히 볼 것은 `Sheet`, 짧은 입력을 받는 창은 `Dialog` 입니다.
- 깊은 페이지에는 `Breadcrumb` 으로 지금 위치를, 여러 쪽으로 나눈 목록에는 `Pagination` 을 둡니다.
- 행과 열로 된 데이터는 `Table` 입니다. 상태 열은 `Badge` 로 보입니다.

## 업무 화면

- 페이지 맨 위는 `PageHeader` 입니다. 제목은 하나, 페이지 단위 동작은 오른쪽 `PageHeaderActions` 에 두고 강조 버튼은 하나입니다.
- 대시보드 맨 위의 숫자는 `Stat` 입니다. 변화는 색만이 아니라 화살표와 글로 말하고, 늘어서 나쁜 것(지연)은 `tone="negative"` 입니다.
- 그림 · 제목 · 설명 · 동작이 한 줄인 목록과 설정 줄은 `Item` 입니다. 목록이면 `ItemGroup` 으로 감쌉니다.
- 차트는 할 일로 고릅니다. 크기 비교는 `BarChart`, 시간에 따른 변화는 `LineChart`, 하나를 나눈 몫은 `SegmentedBar`(6몫까지, 넘으면 ‘기타’)입니다. 도넛과 이중 축은 쓰지 않습니다. 계열 색은 `--lm-chart-1` 부터 순서대로 쓰고, 글자에는 계열 색을 입히지 않습니다.
- 날짜는 `DatePicker`, 파일은 `FileUpload`, 계층 목록은 `Tree`, 앱 왼쪽 메뉴는 `Sidebar`, 단계는 `Steps`, 기록은 `Timeline` 입니다.

## AI 화면

- 대화는 `MessageList` 안에 `Message` 로 둡니다. 사람 말은 `from="user"`, 답을 쓰는 동안은 `MessageLoading` 입니다. 새 메시지는 화면 읽기 프로그램이 읽어 줍니다.
- AI에게 보낼 글은 `PromptInput` 입니다. Enter 는 보내기, Shift+Enter 는 줄바꿈이고, 한글을 조합하는 중의 Enter 는 보내지 않습니다. 답을 쓰는 동안 보내기 버튼은 `status="streaming"` 으로 멈추기가 됩니다.
- 사람 · 파일을 부르는 @멘션은 `PromptInputTextarea` 의 `mentions` 로 줍니다. 목록을 따로 만들지 않습니다.
- AI 답의 근거는 본문에 `Citation` 번호로 달고 아래에 `Sources` 목록을 둡니다. 링크를 본문에 늘어놓지 않습니다.
- 복사할 코드나 명령은 `CodeBlock` 으로 보입니다. 복사 버튼을 따로 만들지 않습니다.

## 접근성

- 모든 동작은 키보드로 됩니다. 키트 컴포넌트는 처음부터 되어 있으니 `div` 에 `onClick` 을 달지 않습니다.
- 글자와 바탕의 대비는 4.5:1 이상입니다. 토큰 조합(`--lm-fg` 와 `--lm-bg`, `--lm-muted` 와 `--lm-bg`)은 이미 맞춰져 있습니다.
- 움직임 줄이기 설정을 지킵니다.

## 끝내기 전에

- 바꾼 파일에 `npx eslint` 를 돌려 lumen 규칙 오류가 없는지 봅니다.
- 밝은 테마와 어두운 테마에서 한 번씩 봅니다.
