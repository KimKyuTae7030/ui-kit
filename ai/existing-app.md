# 기존 앱에 키트 넣기

이미 화면이 있는 앱에 키트를 들일 때 봅니다. 새로 짜는 앱이면 이 파일이 아니라 `SKILL.md` 의 순서대로 합니다.

목표는 둘이고, 섞지 않습니다. ① 키트를 들여도 지금 화면이 하나도 바뀌지 않게 합니다. ② 그다음 부품을 하나씩 키트 것으로 바꿉니다. ①을 확인하기 전에는 ②를 시작하지 않습니다.

## 1. 들이기 — 화면은 그대로

- 키트는 shadcn 레지스트리로 받습니다. 앱에 `components.json` 이 없으면 사용자에게 알리고 멈춥니다. 키트 부품은 Tailwind 클래스를 쓰지 않고 모양은 `lumen.css` 하나가 정하지만, 받는 길(shadcn CLI)과 `cn`(clsx · tailwind-merge)은 있어야 합니다.
- `components.json` 의 `registries` 에 `@lumen` 을 더하고, 스타일만 먼저 받습니다: `npx shadcn@latest add @lumen/lumen-styles`
- 전역 CSS 에 `@import "./styles/lumen.css";` 한 줄을 더합니다. `lumen.css` 는 `--lm-*` 토큰과 `.lm-*` 클래스만 정하고 `body` · `button` · `h1` 같은 요소에는 손대지 않으므로, 이 한 줄로 바뀌는 화면은 없어야 합니다.
- 화면 몇 개를 밝은 · 어두운 테마로 열어 그대로인지 보고 나서 2로 갑니다.

## 2. 부품 바꾸기 — 한 번에 하나씩

- 키트 부품은 shadcn 과 props 가 같고 같은 자리(`src/components/ui/`)에 들어갑니다. 같은 이름의 shadcn 부품이 이미 있으면 `add` 가 덮어쓸지 묻습니다. 덮어쓰면 그 부품을 쓰는 모든 화면의 모양이 바뀌므로, 한 번에 한 부품만 바꾸고 그 부품이 쓰이는 화면을 봅니다.
- 많이 쓰는 것부터 바꿉니다: `Button` → 입력(`Input` · `Field` · `Select`) → 창(`Dialog` · `AlertDialog`) → `Table`.
- 앱이 직접 만든 부품(버튼처럼 보이는 `div`, 앱의 `Modal`)은 `SKILL.md` 고르기 표로 짝을 찾아 바꿉니다. 짝이 없으면 바꾸지 않고 사용자에게 알립니다.
- 바꾼 자리에서 앱이 덧입힌 클래스(색 · 크기 · 여백을 바꾸는 `className`)는 걷어냅니다. 남겨 두면 키트 모양과 섞입니다. 배치(너비 · 위치)를 정하는 클래스는 둡니다.

## 3. 앱 CSS 와 부딪칠 때

키트의 부품 규칙은 `@layer components` 안에 있습니다. 층 밖의 CSS 는 층 안의 규칙보다 앞서므로, 앱의 전역 요소 규칙이 키트 부품을 덮습니다.

- 이럴 때: 키트 부품인데 제목이 너무 크다, 버튼 여백이 다르다, 입력 칸의 테두리가 둘이다.
- 고치는 법 하나 — 그 전역 규칙이 키트 부품을 비켜 가게 좁힙니다: `h1 { … }` → `h1:not([class*="lm-"]) { … }`
- 고치는 법 둘 — 앱 CSS 를 키트보다 앞선 층에 넣습니다. 전역 CSS 맨 위에 `@layer app, components;` 를 두고 `@import "./app.css" layer(app);` 로 부릅니다. 나중에 적은 층이 이깁니다.
- 키트 부품에 앱 모양을 입히려고 `!important` 를 쓰지 않습니다. 바꿔야 할 값이면 토큰(디자인 · 테마의 색상 · 진하기 · 둥글기)으로 바꿉니다.

## 4. 어두운 테마

- 키트는 `html` 의 `class="dark"` 로 어두워집니다. 앱이 다른 방법(`data-theme="dark"` 등)을 쓰면 그 자리에 `dark` 클래스도 함께 붙입니다.

## 5. lint 는 새 코드부터

- `eslint.lumen.mjs` 를 켜면 지금 화면에서 많이 걸릴 수 있습니다. 규칙을 끄지 않습니다.
- 지금 있는 오류는 기록해 두고 새 오류만 막습니다. ESLint 9.24 이상이면 `npx eslint . --suppress-rule lumen/no-raw-style` 이 지금 오류를 `eslint-suppressions.json` 에 적고, 그 뒤로는 새로 생긴 것만 오류가 됩니다. 고친 자리는 `--prune-suppressions` 로 기록에서 뺍니다.
- 기록 대신 범위를 좁혀 시작해도 됩니다: `...lumen.map((config) => ({ ...config, files: ["src/features/settings/**/*.tsx"] }))`

## 끝내기 전에

- 바꾼 부품마다 그 부품을 쓰는 화면을 밝은 · 어두운 테마로 한 번씩 봅니다.
- 바꾸지 못한 것(짝이 없는 부품, 남긴 앱 CSS, 기록해 둔 lint 오류 수)을 사용자에게 목록으로 알립니다.
