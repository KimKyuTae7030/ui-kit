// dist/llms.txt — AI 가 읽는 사이트 요약. registry.json 에서 만든다 (빌드 마지막에)
import { readFileSync, writeFileSync } from "node:fs";

const registry = JSON.parse(readFileSync("registry.json", "utf8"));
const site = registry.homepage;
const lines = [
  "# Lumen UI",
  "",
  "> shadcn 레지스트리로 배포하는 UI 키트. props 는 shadcn 과 같고 모양은 CSS 토큰(--lm-*)이 정한다.",
  "",
  `레지스트리: ${site}r/{name}.json — components.json 의 registries 에 "@lumen" 으로 등록하고 \`npx shadcn@latest add @lumen/<이름>\`.`,
  "디자인: <html data-design=\"lumen | warm | mono\">, 다크: <html class=\"dark\">.",
  "",
  "## 컴포넌트",
  "",
  ...registry.items
    .filter((item) => item.type === "registry:ui")
    .map((item) => `- [${item.title} ${item.meta?.en ?? ""}](${site}#/c/${item.name}): ${item.description} — @lumen/${item.name}`),
  "",
  "## 문서",
  "",
  `- [직접 시작](${site}#/install)`,
  `- [토큰](${site}#/tokens)`,
  `- [변경 이력](${site}#/changelog)`,
];
writeFileSync("dist/llms.txt", lines.join("\n") + "\n");
