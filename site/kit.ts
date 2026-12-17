// 사이트가 보이는 모든 목록의 원본 — registry.json · changes.json · demos/ 에서 만든다
import type { ComponentType } from "react";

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

// 예시 하나의 코드 = 쓰는 import + 파일 위쪽 상수 + 그 함수 (props 표 · 다른 예시는 뺀다)
function exampleCode(source: string, fn: string) {
  const body = source.replace(/export const props = \[[\s\S]*?\n\];\n+/, "");
  const head = body.slice(0, body.indexOf("/** "));
  const consts = head.replace(/^import .*\n/gm, "").trim();
  const func = body.match(new RegExp(`export function ${fn}\\(\\) \\{[\\s\\S]*?\\n\\}`))![0];
  const used = consts + func;
  const imports = (head.match(/^import .*$/gm) ?? []).flatMap((line) => {
    const names = line.match(/\{ (.+) \}/)![1].split(", ").filter((n) => new RegExp(`\\b${n}\\b`).test(used));
    return names.length ? [line.replace(/\{ .+ \}/, `{ ${names.join(", ")} }`)] : [];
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

export const DESIGNS = {
  lumen: { label: "Lumen", note: "기본", description: "청록 강조 · 8px 둥글기. 차분한 업무 화면." },
  warm: { label: "Warm", note: "", description: "호박색 강조 · 4px 둥글기. 따뜻하고 단단한 느낌." },
  mono: { label: "Mono", note: "", description: "무채색 · 2px 둥글기. 내용이 앞에 서는 화면." },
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

export type Page = { path: string; title: string; group?: string; note?: string };
export type Section = { id: string; label: string; icon: IconName; pages: Page[] };
export type IconName = "rocket" | "palette" | "grid" | "history";
export const SECTIONS: Section[] = [
  {
    id: "start",
    label: "시작하기",
    icon: "rocket",
    pages: [
      { path: "intro", title: "소개", note: "원칙 · 만드는 흐름" },
      { path: "install", title: "직접 시작", note: "레지스트리 · 추가 명령" },
      { path: "update", title: "업데이트 · 문제 해결", note: "다시 추가 · 막힐 때" },
      { path: "request", title: "추가 요청", note: "없는 부품 · 고칠 점" },
    ],
  },
  {
    id: "foundations",
    label: "기초",
    icon: "palette",
    pages: [
      { path: "design", title: "디자인 · 테마", note: "3종 · 밝은/어두운" },
      { path: "tokens", title: "토큰", note: "색 · 글자 · 둥글기" },
    ],
  },
  {
    id: "components",
    label: "컴포넌트",
    icon: "grid",
    pages: [
      { path: "components", title: "전체 보기" },
      ...COMPONENTS.map((c) => ({ path: `c/${c.name}`, title: c.title, group: c.category })),
    ],
  },
  {
    id: "changelog",
    label: "변경 이력",
    icon: "history",
    pages: [{ path: "changelog", title: "UI kit 변경", note: "다시 받을 명령" }],
  },
];

export const sectionOf = (path: string) => SECTIONS.find((s) => s.pages.some((p) => p.path === path));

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

// 말로 찾기 — 낱말이 이름에 있으면 2점, 설명에 있으면 1점. 높은 것부터
export function findComponents(text: string) {
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return COMPONENTS.map((c) => {
    const name = `${c.title} ${c.en} ${c.name}`.toLowerCase();
    const description = c.description.toLowerCase();
    const score = words.reduce((n, w) => n + (name.includes(w) ? 2 : 0) + (description.includes(w) ? 1 : 0), 0);
    return { c, score };
  })
    .filter((r) => r.score)
    .sort((a, b) => b.score - a.score)
    .filter((r, _, [best]) => r.score * 2 > best.score) // 1등의 절반 이하는 '비슷한 것'으로 보이지 않는다
    .slice(0, 3)
    .map((r) => r.c);
}

export const ISSUES_URL = `${REPO_URL}/issues/new`;
export const SHOTS = (COMPONENTS.reduce((n, c) => n + c.examples.length, 0) + 1) * Object.keys(DESIGNS).length * 2; // tests/visual.spec.ts 와 같은 셈
