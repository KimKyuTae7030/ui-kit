# 막히면

설치하고 쓰다가 막히기 쉬운 곳입니다. 사람과 AI가 같은 표를 봅니다(문서 사이트의 시작하기 › 막히면).

| 이럴 때 | 이렇게 |
| --- | --- |
| 모양이 하나도 안 입혀져요 | 전역 CSS 에 `lumen.css` 의 `@import` 가 있는지 봅니다. 경로는 전역 CSS 파일 위치 기준입니다. |
| `@/lib/utils` 를 못 찾아요 | tsconfig 의 paths 에 `"@/*": ["./src/*"]` 가 있어야 합니다. shadcn init 이 만든 설정 그대로면 됩니다. |
| className 으로 준 Tailwind 유틸리티가 안 먹어요 | `lumen.css` 의 부품 규칙은 `@layer components` 안에 있어 유틸리티가 이깁니다. `@import` 가 Tailwind 보다 뒤에 있는지 봅니다. |
| 키트 부품인데 제목 · 여백이 다르게 보여요 | 앱의 전역 요소 규칙(`h1` · `button`)이 층 밖에 있어 키트를 덮습니다. 그 규칙을 `:not([class*="lm-"])` 로 좁히거나 앱 CSS 를 앞선 층에 넣습니다 — `existing-app.md` 3. |
| AI가 키트를 안 써요 | `CLAUDE.md` 에 스킬을 따르라는 한 줄이 있는지, `.claude/skills/lumen-ui/SKILL.md` 가 있는지 봅니다. |
| lint 가 기존 화면에서 많이 걸려요 | 규칙을 끄지 말고 지금 있는 오류를 기록해 둡니다(ESLint 9.24 이상 `--suppress-rule lumen/no-raw-style`). 새 코드부터 지키게 됩니다 — `existing-app.md` 5. |
| 메뉴 · 팝오버가 화면 가운데에 떠요 | 그 브라우저가 CSS anchor positioning 을 아직 모릅니다. 자리만 다르고 동작(포커스 · Esc · 바깥 누르기)은 같습니다. |
| 메뉴 · @멘션 목록이 반대쪽으로 떠요 | 뜰 자리가 모자라면 반대쪽으로 뒤집힙니다. 고칠 일이 아닙니다. |
| 프롬프트 입력 칸이 글을 따라 자라지 않아요 | 그 브라우저가 `field-sizing` 을 아직 모릅니다. 칸 높이는 그대로이고 칸 안에서 스크롤됩니다. |
| ⌘/Ctrl+B 로 사이드바가 안 접혀요 | 단축키는 기본으로 꺼져 있습니다. 앱에 사이드바가 하나면 `<Sidebar shortcut>` 으로 켭니다. |
