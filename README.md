# Lumen UI

shadcn 레지스트리로 배포하는 UI 키트 — 컴포넌트 17개 · 디자인 3종 × 밝은/어두운 테마, 문서 사이트, 화면 비교 테스트, GitHub Pages 자동 배포까지.

**데모** https://kimkyutae7030.github.io/ui-kit/

> 회사에서 만든 사내 UI 키트의 구조를 개인 포트폴리오용으로 **처음부터 다시 구현**한 저장소입니다. 회사 코드 · 디자인 · 데이터는 들어 있지 않습니다. 실제 프로젝트 이야기는 ✏️ [Notion](https://notion.so)

## 구조

```mermaid
flowchart LR
  css["src/styles/lumen.css<br/>토큰 · 디자인 3종 · 다크 · 컴포넌트 CSS"] --> ui["src/components/ui/*.tsx<br/>shadcn props + lm-* 클래스"]
  ui --> reg[registry.json]
  reg -->|shadcn build| r["dist/r/*.json"]
  reg --> site["문서 사이트 (site/)<br/>+ site/demos · changes.json"]
  site --> test["Playwright 화면 비교<br/>예시 × 디자인 3 × 테마 2"]
  r --> pages[GitHub Pages]
  site --> pages
  pages -->|"npx shadcn add @lumen/button"| app[사용하는 앱]
```

- **모양의 원본은 CSS 한 파일** — 컴포넌트는 클래스만 붙입니다. 디자인을 바꾸는 것은 토큰 값을 바꾸는 것입니다.
- **props 는 shadcn 과 같음** — shadcn 으로 만든 기존 화면에 import 만 바꿔 새 디자인을 입힙니다.
- **registry.json 하나가 전부를 정함** — 레지스트리, 문서 사이트 메뉴 · 검색, 화면 비교 대상이 모두 여기서 나옵니다. 컴포넌트를 더하면 셋이 함께 따라옵니다.
- **보이는 코드 = 실제 예시** — 코드 탭은 `site/demos/*.tsx` 소스를 Vite `?raw` 로 그대로 보여 줍니다. 미리보기와 어긋날 수 없습니다.
- **디자인은 일부에만도** — 색 토큰을 `[data-design]` 마다 다시 계산해서, 화면 한 부분에만 다른 디자인을 입힐 수 있습니다.
- **기준 그림은 CI 와 같은 도커 이미지에서** — OS · 글꼴 차이로 화면 비교가 흔들리지 않습니다.

## 문서 사이트

머리줄 구역 메뉴(시작하기 · 기초 · 컴포넌트 · 변경 이력) · 왼쪽 메뉴 · 오른쪽 목차 · ⌘K 검색 · 첫 화면 쇼케이스(키트 컴포넌트만으로 짠 업무 앱) · 컴포넌트 전체 보기 · 미리보기/코드 탭 · Props 표 · 토큰 견본(누르면 복사) · 변경 이력(다시 받을 명령 복사). 사이트 틀도 키트 컴포넌트와 토큰으로 만들었습니다.

| 파일 | 내용 |
|---|---|
| `site/kit.ts` | 사이트의 모든 목록 — registry.json · changes.json · demos 에서 만든다 |
| `site/demos/<이름>.tsx` | 예시(`/** 제목 */ export function …`)와 Props 표 |
| `site/pages.tsx` · `site/showcase.tsx` · `site/main.tsx` | 페이지 · 첫 화면 쇼케이스 · 틀(라우터 · 검색 · 목차) |
| `changes.json` | 변경 이력 — 버전 · 날짜 · 다시 추가할 항목 · 기존 화면이 바뀌는지 |

## 쓰기

`components.json` 에 한 번:

```json
{ "registries": { "@lumen": "https://kimkyutae7030.github.io/ui-kit/r/{name}.json" } }
```

```bash
npx shadcn@latest add @lumen/button @lumen/card   # 스타일 · utils 가 함께 들어온다
```

전역 CSS 에 `@import "./styles/lumen.css";` 한 줄 (경로는 전역 CSS 위치 기준). 디자인은 `<html data-design="warm | mono">`, 다크는 `<html class="dark">`.

## 개발

```bash
pnpm install
pnpm dev                  # 문서 사이트
pnpm check                # 타입 검사
pnpm build                # dist/ = 문서 사이트 + dist/r 레지스트리
pnpm test:visual          # 화면 비교 (CI 에서 돈다)
pnpm test:visual:update   # 기준 그림 다시 만들기 — 도커 필요, 모양을 일부러 바꿨을 때
```

main 에 push 하면 GitHub Actions 가 타입 검사 → 빌드 → 화면 비교를 돌리고, 통과하면 GitHub Pages 에 배포합니다. 화면 비교가 실패하면 차이 그림이 든 보고서가 `visual-report` 산출물로 남습니다.

## 다음 단계

- [ ] 디자인 목업(HTML) → 토큰 · CSS 를 자동으로 옮기는 스크립트와 검사
- [ ] `registry.json` 자동 생성 — `src/` 를 훑고 import 에서 의존성을 뽑기
- [ ] ESLint 규칙 — 임의 색 · 크기 금지, 토큰만 허용
- [ ] Claude Code 스킬을 레지스트리 항목으로 배포
- [ ] 버전별 레지스트리 (`/r/<버전>/`)
- [ ] Props 표를 컴포넌트 소스에서 자동으로 만들기 (지금은 demos 에 손으로)
- [ ] 컴포넌트 더하기 (Dialog · Tooltip · Combobox …)
