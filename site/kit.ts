// 사이트가 보이는 모든 목록의 원본 — registry.json · changes.json · demos/ 에서 만든다
import type { ComponentType } from "react";

import SKILL from "../ai/SKILL.md?raw";
import TROUBLE from "../ai/troubleshooting.md?raw";
import changes from "../changes.json";
import registry from "../registry.json";

export type Prop = { component?: string; name: string; type: string; default: string; description: string };
export type Example = { id: string; title: string; description: string; Demo: ComponentType; code: string };
export type Doc = {
  name: string;
  title: string;
  en: string;
  description: string;
  category: string;
  examples: Example[];
  props: Prop[];
};
type RegistryItem = {
  name: string;
  type: string;
  title: string;
  description: string;
  categories?: string[];
  meta?: { en?: string };
};
export type Change = { version: string; date: string; items: { text: string; readd?: string[]; breaking?: boolean }[] };

const demos = import.meta.glob<Record<string, unknown>>("./demos/*.tsx", { eager: true });
const sources = import.meta.glob<string>("./demos/*.tsx", { eager: true, query: "?raw", import: "default" });

// 예시 하나의 코드 = 쓰는 import + 파일 위쪽 상수 + 그 함수 (props 표 · 다른 예시는 뺀다). 여러 줄 import 도 한 줄로
const IMPORT = /^import \{([\s\S]+?)\} from (".+?");$/gm;
function exampleCode(source: string, fn: string) {
  const body = source.replace(/export const props = \[[\s\S]*?\n\];\n+/, "");
  const head = body.slice(0, body.indexOf("/** "));
  const consts = head.replace(IMPORT, "").trim();
  const func = body.match(new RegExp(`export function ${fn}\\(\\) \\{[\\s\\S]*?\\n\\}`))![0];
  const used = consts + func;
  const imports = [...head.matchAll(IMPORT)].flatMap(([, names, from]) => {
    const kept = names
      .split(",")
      .map((n) => n.trim())
      .filter((n) => n && new RegExp(`\\b${n}\\b`).test(used));
    return kept.length ? [`import { ${kept.join(", ")} } from ${from};`] : [];
  });
  return [imports.join("\n"), consts, func].filter(Boolean).join("\n\n");
}

export const COMPONENTS: Doc[] = (registry.items as RegistryItem[])
  .filter((item) => item.type === "registry:ui")
  .map((item) => {
    const path = `./demos/${item.name}.tsx`;
    const demo = demos[path];
    const source = sources[path];
    if (!demo || !source) throw new Error(`데모 파일이 없습니다: site/demos/${item.name}.tsx`);
    return {
      name: item.name,
      title: item.title,
      en: item.meta?.en ?? item.name,
      description: item.description,
      category: item.categories?.[0] ?? "기타",
      props: (demo.props as Prop[] | undefined) ?? [],
      // 예시 = /** 제목 — 설명 */ 바로 아래 export function
      examples: [...source.matchAll(/\/\*\* (.+?)(?: — (.+?))? \*\/\nexport function (\w+)\(\)/g)].map(([, title, description = "", fn]) => ({
        id: fn.toLowerCase(),
        title,
        description,
        Demo: demo[fn] as ComponentType,
        code: exampleCode(source, fn),
      })),
    };
  });

export const CATEGORIES = [...new Set(COMPONENTS.map((c) => c.category))];
export const CHANGES = changes as Change[];
export const VERSION = CHANGES[0].version;

// 디자인 = 바탕 값 세 개. lumen.css 의 [data-design] 과 같은 값 — 다이얼의 미리 맞춘 값이기도 하다
export const DESIGNS = {
  lumen: { label: "Lumen", hue: 172, chroma: 0.12, radius: 8, description: "청록 강조와 8px 둥글기. 차분한 업무 화면." },
  warm: { label: "Warm", hue: 48, chroma: 0.16, radius: 4, description: "호박색 강조와 4px 둥글기. 단단하고 따뜻한 느낌." },
  mono: { label: "Mono", hue: 260, chroma: 0, radius: 2, description: "무채색과 2px 둥글기. 내용이 앞에 서는 화면." },
} as const;
export type Design = keyof typeof DESIGNS;

export const COLOR_TOKENS = [
  ["--lm-primary", "강조"],
  ["--lm-primary-fg", "강조 위 글자"],
  ["--lm-primary-soft", "옅은 강조"],
  ["--lm-fg", "글자"],
  ["--lm-muted", "보조 글자"],
  ["--lm-bg", "바탕"],
  ["--lm-surface", "면"],
  ["--lm-subtle", "옅은 면"],
  ["--lm-border", "선"],
  ["--lm-danger", "위험"],
] as const;
export const TEXT_TOKENS = [
  ["--lm-text-display", "52px", "첫 화면 제목"],
  ["--lm-text-2xl", "28px", "페이지 제목"],
  ["--lm-text-xl", "20px", "구획 제목"],
  ["--lm-text-lg", "16px", "카드 제목 · 큰 버튼"],
  ["--lm-text-md", "14px", "본문 · 입력 칸"],
  ["--lm-text-sm", "13px", "보조 글 · 작은 버튼"],
  ["--lm-text-xs", "12px", "배지 · 표 설명"],
] as const;

export const INSTALL = "npx shadcn@latest add @lumen/button";
export const REGISTRY_URL = new URL("r/", location.href.split(/[?#]/)[0]).href + "{name}.json"; // URL() 은 { } 를 인코딩한다
export const REPO_URL = "https://github.com/KimKyuTae7030/ui-kit";

export type Page = { path: string; title: string; group?: string };
export type Section = { id: string; label: string; pages: Page[] };
export const SECTIONS: Section[] = [
  {
    id: "start",
    label: "시작하기",
    pages: [
      { path: "start", title: "시작하기" },
      { path: "update", title: "업데이트" },
      { path: "request", title: "추가 요청" },
    ],
  },
  {
    id: "foundations",
    label: "기초",
    pages: [
      { path: "design", title: "디자인 · 테마" },
      { path: "tokens", title: "토큰" },
    ],
  },
  {
    id: "components",
    label: "컴포넌트",
    pages: [
      { path: "components", title: "전체 보기" },
      ...COMPONENTS.map((c) => ({ path: `c/${c.name}`, title: c.title, group: c.category })),
    ],
  },
  // AI가 읽는 파일(ai/SKILL.md · ai/rules.md)을 사람도 여기서 읽는다
  {
    id: "ai",
    label: "AI 규칙",
    pages: [
      { path: "ai", title: "AI 규칙" },
      { path: "rules", title: "화면 규칙" },
      { path: "existing-app", title: "기존 앱에 넣기" },
      { path: "troubleshooting", title: "막히면" },
    ],
  },
  { id: "changelog", label: "변경 이력", pages: [{ path: "changelog", title: "변경 이력" }] },
  { id: "story", label: "만든 과정", pages: [{ path: "story", title: "만든 과정" }] },
];

// 시작하기는 길에 따라 start · start/manual 두 주소를 쓴다 — 메뉴에서는 한 페이지
export const pageOf = (path: string) => (path.startsWith("start/") ? "start" : path);
export const sectionOf = (path: string) => SECTIONS.find((s) => s.pages.some((p) => p.path === pageOf(path)));

// 누가 · 무엇을 — 첫 화면과 만든 과정이 같은 문장을 쓴다
export const ABOUT = {
  work: "제품 4개가 함께 쓰는 UI 키트를 2개월 동안 만들었습니다. 개발은 혼자 맡아, 기획 목업을 컴포넌트와 레지스트리로 옮기고 자동 검사와 AI 안내까지 만들었습니다.",
  site: "그 코드는 회사 것이라 공개할 수 없어서, 같은 구조를 처음부터 다시 만든 것입니다. 회사 코드와 디자인은 들어 있지 않습니다.",
};

export type SearchItem = { path: string; title: string; kind: string; text: string };
export const SEARCH: SearchItem[] = [
  ...SECTIONS.flatMap((s) =>
    s.pages
      .filter((p) => !p.path.startsWith("c/"))
      .map((p) => ({ path: p.path, title: p.title, kind: s.label, text: `${p.title} ${s.label}` })),
  ),
  ...COMPONENTS.map((c) => ({
    path: `c/${c.name}`,
    title: `${c.title} ${c.en}`,
    kind: "컴포넌트",
    text: `${c.title} ${c.en} ${c.name} ${c.description}`,
  })),
  ...COLOR_TOKENS.map(([name, label]) => ({ path: "tokens", title: name, kind: "토큰", text: `${name} ${label}` })),
  ...TEXT_TOKENS.map(([name, size, use]) => ({ path: "tokens", title: name, kind: "토큰", text: `${name} ${size} ${use}` })),
];

// 이 컴포넌트가 마지막으로 바뀐 변경 이력 (다시 추가에 이름이 있는 가장 새 판)
export const lastChange = (name: string) => CHANGES.find((c) => c.items.some((i) => i.readd?.includes(name)));

export const ISSUES_URL = `${REPO_URL}/issues/new`;
export const SHOTS = (COMPONENTS.reduce((n, c) => n + c.examples.length, 0) + 1) * Object.keys(DESIGNS).length * 2; // tests/visual.spec.ts 와 같은 셈

// AI 고르기 표(ai/SKILL.md) — 첫 화면과 컴포넌트 페이지의 ‘언제 쓰나’가 AI와 같은 표를 읽는다.
// 칸의 첫 영어 낱말을 컴포넌트 이름에 맞춘다 (가장 길게 맞는 것 — AlertDialog 를 Alert 로, CommandDialog 는 Command 로)
export const componentIn = (cell: string) => {
  const word = cell.trim().match(/^[A-Za-z]+/)?.[0].toLowerCase();
  if (!word) return undefined;
  return COMPONENTS.filter((c) => word.startsWith(c.en.replace(/\s/g, "").toLowerCase())).sort((a, b) => b.en.length - a.en.length)[0];
};
export const PICKS = SKILL.slice(SKILL.indexOf("| 하고 싶은 것"))
  .split("\n\n")[0]
  .split("\n")
  .slice(2)
  .map((line) => {
    const [want, use, avoid] = line.split("|").slice(1, 4).map((cell) => cell.trim());
    return { want, use, avoid, useDoc: componentIn(use), avoidDocs: avoid.split(",").flatMap((part) => componentIn(part) ?? []) };
  });

// 막히면(ai/troubleshooting.md) — 시작하기의 ‘막히면’과 AI가 같은 표를 읽는다. [이럴 때, 이렇게]
export const STUCK = TROUBLE.slice(TROUBLE.indexOf("| 이럴 때"))
  .split("\n\n")[0]
  .split("\n")
  .slice(2)
  .filter(Boolean)
  .map((line) => line.split("|").slice(1, 3).map((cell) => cell.trim()) as [string, string]);
