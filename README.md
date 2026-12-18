# Lumen UI

AI가 짤 때마다 조금씩 달라지던 화면을, 팀의 규칙 하나로 맞추려고 만든 UI 키트입니다. 같은 설정 화면을 부탁해도 AI는 버튼 높이 · 색 · 둥글기를 매번 다르게 골랐습니다. 그래서 컴포넌트와 토큰, 화면 규칙을 한 저장소에서 배포하고 — 팀원은 shadcn 레지스트리로 받고, AI는 Claude Code 스킬로 읽고 — 규칙에서 벗어나면 lint 와 화면 비교가 배포를 멈춥니다.

**데모** https://kimkyutae7030.github.io/ui-kit/ · [만든 과정](https://kimkyutae7030.github.io/ui-kit/#/story)

> 회사에서 만든 사내 UI 키트의 구조를 개인 포트폴리오용으로 **처음부터 다시 구현**한 저장소입니다. 회사 코드 · 디자인 · 데이터는 들어 있지 않습니다.

## 무엇이 들어 있나

| | |
|---|---|
| **컴포넌트 52개** | props 는 shadcn 과 같고, 모양은 `src/styles/lumen.css` 하나가 정합니다. 업무 화면 부품(사이드바 · 트리 · 날짜 선택 · 파일 올리기 · 차트 …)과 AI 화면 부품(메시지 · 프롬프트 입력 · 출처 · 코드 블록)도 있습니다. 대화상자 · 시트는 `dialog`, 메뉴 · 선택은 `popover` 속성과 CSS anchor positioning, 접기는 `details`, 라디오 · 슬라이더는 `input` — 브라우저 기본 요소 위에 지어 키보드 · 포커스가 그대로 동작합니다 |
| **토큰** | 색 토큰을 바탕 값 세 개(색상 · 진하기 · 둥글기)에서 계산합니다. 디자인 교체는 값 교체이고, `[data-design]` 을 붙인 곳만 바꿀 수도 있습니다 |
| **AI 안내** | `@lumen/ai-guide` — Claude Code 스킬(`ai/SKILL.md` · `ai/rules.md` · `ai/existing-app.md` · `ai/troubleshooting.md` · 자동으로 만드는 `components.md`). 사이트의 ‘AI 규칙’ 구역이 같은 파일을 그대로 보입니다 |
| **lint 규칙** | `@lumen/eslint` — `lumen/no-raw-style` 가 토큰 밖의 색 · 글자 크기 · Tailwind 임의 값을 막습니다. 이 저장소에도 걸려 있습니다 |
| **화면 비교** | 모든 예시를 디자인 3종 × 밝은 · 어두운 테마로 찍어 견줍니다(450장). 달라지면 배포하지 않습니다 |

## 구조

```mermaid
flowchart LR
  css["lumen.css<br/>토큰 · 컴포넌트 CSS"] --> ui["components/ui/*.tsx<br/>shadcn props + lm-* 클래스"]
  rules["ai/rules.md<br/>화면 규칙"] --> skill["@lumen/ai-guide<br/>Claude Code 스킬"]
  rules --> site
  lint["lint/eslint.lumen.mjs"] --> eslintItem["@lumen/eslint"]
  ui --> reg[registry.json]
  skill --> reg
  eslintItem --> reg
  reg -->|shadcn build| r["/r/*.json"]
  reg --> site["문서 사이트"]
  site --> test["Playwright 화면 비교"]
  r --> pages[GitHub Pages]
  site --> pages
```

- **규칙은 한 파일** — `ai/rules.md` 가 AI 스킬에도, 문서 사이트의 ‘화면 규칙’에도 그대로 들어갑니다.
- **보이는 코드 = 실제 예시** — 문서의 코드 탭은 `site/demos/*.tsx` 소스를 그대로 읽습니다.
- **치수선은 그리지 않고 잰다** — 컴포넌트 페이지의 ‘치수’ 보기(`site/anatomy.tsx`)는 화면의 실제 부품을 재서 너비 · 높이 · 둥글기 · 글자 · 색이 어느 토큰인지 그립니다.
- **registry.json 하나가 목록의 원본** — 레지스트리, 사이트 메뉴 · 검색, `components.md`, `llms.txt`, 화면 비교 대상이 모두 여기서 나옵니다.

## 쓰기

```bash
# components.json 의 registries 에 "@lumen": "https://kimkyutae7030.github.io/ui-kit/r/{name}.json"
npx shadcn@latest add @lumen/button @lumen/card    # 직접
npx shadcn@latest add @lumen/ai-guide              # AI 안내 + lint 규칙
```

전역 CSS 에 `@import "./styles/lumen.css";` 한 줄. 자세한 것은 사이트의 [시작하기](https://kimkyutae7030.github.io/ui-kit/#/start) — 위에서 “AI와 함께” · “직접” 중 길을 고릅니다.

## 개발

```bash
pnpm install
pnpm dev                  # 문서 사이트
pnpm check                # 타입 검사 · lint 규칙 테스트 · 저장소 lint
pnpm build                # dist/ = 사이트 + /r 레지스트리 + llms.txt
pnpm test:visual          # 화면 비교 (CI 에서 돈다)
pnpm test:visual:update   # 기준 그림 다시 만들기 — 도커 필요, 모양을 일부러 바꿨을 때
```

main 에 push 하면 GitHub Actions 가 검사 → 빌드 → 화면 비교를 돌리고, 통과하면 GitHub Pages 에 배포합니다.

| 경로 | 내용 |
|---|---|
| `src/components/ui/` · `src/styles/lumen.css` | 키트 — 레지스트리로 나가는 것 |
| `ai/` · `lint/` | AI 안내 스킬 · lint 규칙과 그 테스트 |
| `site/` | 문서 사이트 — `kit.ts`(목록) · `demos/`(예시 · Props) · `anatomy.tsx`(치수선 · 부품 이름표) · `home.tsx` · `pages.tsx` · `main.tsx` |
| `changes.json` | 변경 이력 — 판 · 날짜 · 다시 추가할 항목 · 기존 화면이 바뀌는지 |
| `scripts/gen-docs.mjs` | registry.json 에서 `ai/components.md` · `llms.txt` 를 만든다 |

## 다음 단계

- [ ] 디자인 목업(HTML)에서 토큰 · CSS 를 자동으로 옮기는 스크립트와 검사
- [ ] `registry.json` · Props 표를 컴포넌트 소스에서 자동으로 만들기
- [ ] 판별 레지스트리 (`/r/<판>/`) 와 덮어쓰기 전 대조 도구
