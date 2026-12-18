// registry.json 에서 만드는 글 두 가지 (빌드 맨 앞에서)
//   ai/components.md — AI 안내 스킬이 읽는 컴포넌트 목록
//   public/llms.txt  — AI 가 읽는 사이트 요약 (vite 가 dist 로 옮긴다)
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const registry = JSON.parse(readFileSync("registry.json", "utf8"));
const site = registry.homepage;
const ui = registry.items.filter((item) => item.type === "registry:ui");
const categories = [...new Set(ui.map((item) => item.categories?.[0] ?? "기타"))];

const components = [
  "# Lumen UI 컴포넌트",
  "",
  "레지스트리 `@lumen`. 추가는 `npx shadcn@latest add @lumen/<이름>`, 예시 코드는 `npx shadcn@latest view @lumen/<이름>`.",
  ...categories.flatMap((category) => [
    "",
    `## ${category}`,
    "",
    ...ui
      .filter((item) => (item.categories?.[0] ?? "기타") === category)
      .map((item) => `- \`${item.name}\` — ${item.title} (${item.meta?.en ?? item.name}): ${item.description}`),
  ]),
  "",
];
writeFileSync("ai/components.md", components.join("\n"));

const llms = [
  "# Lumen UI",
  "",
  "> 컴포넌트 · 토큰 · 화면 규칙을 shadcn 레지스트리로 배포하는 UI 키트. 팀원은 레지스트리로, AI 는 Claude Code 스킬로 같은 키트를 쓴다.",
  "",
  `레지스트리: ${site}r/{name}.json — components.json 의 registries 에 "@lumen" 으로 등록하고 \`npx shadcn@latest add @lumen/<이름>\`.`,
  "AI 안내: `npx shadcn@latest add @lumen/ai-guide` → .claude/skills/lumen-ui/ (SKILL.md · rules.md · components.md) 와 eslint.lumen.mjs.",
  "",
  "## 컴포넌트",
  "",
  ...ui.map((item) => `- [${item.title} ${item.meta?.en ?? ""}](${site}#/c/${item.name}): ${item.description}`),
  "",
  "## 문서",
  "",
  `- [시작하기 — AI와 함께](${site}#/start)`,
  `- [시작하기 — 직접](${site}#/start/manual)`,
  `- [만든 과정](${site}#/story)`,
  `- [AI 규칙 — 순서 · 고르기 표 · lint](${site}#/ai)`,
  `- [화면 규칙](${site}#/rules)`,
  `- [기존 앱에 넣기](${site}#/existing-app)`,
  `- [막히면](${site}#/troubleshooting)`,
  `- [토큰](${site}#/tokens)`,
  `- [변경 이력](${site}#/changelog)`,
  "",
];
mkdirSync("public", { recursive: true });
writeFileSync("public/llms.txt", llms.join("\n"));
