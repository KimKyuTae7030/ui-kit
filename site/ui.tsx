// 사이트 틀에서 여러 곳이 쓰는 작은 부품 — 키트 컴포넌트가 아니라 문서 사이트용
import { createContext, type ReactNode, useContext, useState } from "react";

import { Button } from "@/components/ui/button";

import { CHANGES, type Design, DESIGNS, type Section as SectionType, VERSION } from "./kit";

// 디자인은 미리보기 · 쇼케이스 · 견본에만 입힌다(data-design). 문서 틀은 늘 기본 디자인, 테마는 전체
export const Prefs = createContext<{
  design: Design;
  setDesign: (design: Design) => void;
  dark: boolean;
  setDark: (dark: boolean) => void;
  openSearch: () => void;
}>(null!);
export const usePrefs = () => useContext(Prefs);

export const go = (path: string) => (location.hash = `#/${path}`);

const ICONS = {
  search: "M7 12.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11ZM11 11l3.5 3.5",
  sun: "M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM8 1v1.5M8 13.5V15M1 8h1.5M13.5 8H15M3 3l1 1M12 12l1 1M3 13l1-1M12 4l1-1",
  moon: "M13.5 9.5A6 6 0 0 1 6.5 2.5a6 6 0 1 0 7 7Z",
  copy: "M5.5 5.5V3a1 1 0 0 1 1-1H13a1 1 0 0 1 1 1v6.5a1 1 0 0 1-1 1h-2.5M3 5.5h6.5a1 1 0 0 1 1 1V13a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6.5a1 1 0 0 1 1-1Z",
  check: "M3 8.5 6.5 12 13 4.5",
  arrow: "M3 8h10M9 4l4 4-4 4",
  chevron: "M6 4l4 4-4 4",
  rocket: "M8.5 11.5 4.5 7.5C6 4 9 2 13.5 2.5 14 7 12 10 8.5 11.5ZM4.5 7.5 2 8l1.5-3h3M8.5 11.5 8 14l3-1.5v-3M3.5 12.5 5 11",
  palette: "M8 2a6 6 0 1 0 0 12c.8 0 1.2-.6 1-1.3-.3-.9.3-1.7 1.2-1.7H12a2 2 0 0 0 2-2A6 6 0 0 0 8 2ZM5 8h.01M6.5 5h.01M9.5 5h.01M11 8h.01",
  grid: "M2.5 2.5h4.5v4.5H2.5ZM9 2.5h4.5v4.5H9ZM2.5 9h4.5v4.5H2.5ZM9 9h4.5v4.5H9Z",
  history: "M2.5 8a5.5 5.5 0 1 0 1.6-3.9M2.5 2.5v2.5H5M8 5v3l2 1.5",
  code: "M5.5 4.5 2 8l3.5 3.5M10.5 4.5 14 8l-3.5 3.5",
  pen: "M10.5 2.5l3 3-8 8H2.5v-3Z",
  eye: "M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8ZM8 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  file: "M4 1.5h5l3 3v10H4ZM9 1.5v3h3",
  external: "M9.5 2.5h4v4M13.5 2.5 8 8M11.5 9.5v4h-9v-9h4",
  sparkle: "M8 1.5 9.3 6.7 14.5 8 9.3 9.3 8 14.5 6.7 9.3 1.5 8 6.7 6.7Z",
  github:
    "M8 1.5a6.5 6.5 0 0 0-2.05 12.67c.32.06.44-.14.44-.31v-1.1c-1.8.39-2.18-.87-2.18-.87-.3-.75-.72-.95-.72-.95-.59-.4.04-.39.04-.39.65.05 1 .67 1 .67.58 1 1.52.71 1.9.54.05-.42.22-.71.4-.87-1.44-.16-2.95-.72-2.95-3.2 0-.71.25-1.29.67-1.74-.07-.17-.29-.83.06-1.72 0 0 .55-.18 1.79.66a6.2 6.2 0 0 1 3.26 0c1.24-.84 1.79-.66 1.79-.66.35.89.13 1.55.06 1.72.42.45.67 1.03.67 1.74 0 2.49-1.51 3.04-2.96 3.2.23.2.44.6.44 1.2v1.79c0 .17.12.37.45.31A6.5 6.5 0 0 0 8 1.5Z",
};
export type Icons = keyof typeof ICONS;

export function Icon({ name, size = 16 }: { name: Icons; size?: number }) {
  const filled = name === "github";
  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={ICONS[name]} />
    </svg>
  );
}

// 구역 색 아이콘 타일 — 머리줄 · 왼쪽 메뉴 · 사이트 지도 · 카드에서 같은 모양
export function Tile({ section, size = "md" }: { section: SectionType; size?: "md" | "lg" }) {
  return (
    <span className={`tile tile--${size}`} data-tone={section.id}>
      <Icon name={section.icon} size={size === "lg" ? 18 : 14} />
    </span>
  );
}

export function CopyButton({ text, label = "복사" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      variant="ghost"
      size="sm"
      aria-label={label || "복사"}
      onClick={() =>
        navigator.clipboard.writeText(text).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        })
      }
    >
      <Icon name={copied ? "check" : "copy"} />
      {label && (copied ? "복사됨" : label)}
    </Button>
  );
}

export function CodeBlock({ code, label }: { code: string; label?: ReactNode }) {
  return (
    <div className="codeblock">
      <div className="codeblock__bar">
        <span>{label}</span>
        <CopyButton text={code} label="" />
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function InstallBox({ names }: { names: string[] }) {
  const command = `npx shadcn@latest add ${names.map((n) => `@lumen/${n}`).join(" ")}`;
  return (
    <CodeBlock
      code={command}
      label={
        <>
          프로젝트에 추가 <b className="mono">shadcn</b>
        </>
      }
    />
  );
}

export function ThemeToggle() {
  const { dark, setDark } = usePrefs();
  return (
    <button className="round-button" aria-label={dark ? "밝은 화면" : "어두운 화면"} onClick={() => setDark(!dark)}>
      <Icon name={dark ? "sun" : "moon"} />
    </button>
  );
}

export function DesignPicker({ withTheme = false, note = false }: { withTheme?: boolean; note?: boolean }) {
  const { design, setDesign } = usePrefs();
  return (
    <div className="design-picker-wrap">
      <div className="design-picker" role="radiogroup" aria-label="디자인">
        <span className="design-picker__label">
          <Icon name="palette" />
          디자인
        </span>
        {(Object.keys(DESIGNS) as Design[]).map((id) => (
          <button key={id} role="radio" aria-checked={design === id} onClick={() => setDesign(id)}>
            <span className="design-dot" data-design={id} />
            {DESIGNS[id].label}
            {DESIGNS[id].note && <small>{DESIGNS[id].note}</small>}
          </button>
        ))}
        {withTheme && (
          <>
            <span className="design-picker__sep" />
            <ThemeToggle />
          </>
        )}
      </div>
      {note && (
        <p className="design-note">
          {DESIGNS[design].description} 미리보기가 이 디자인으로 바뀝니다. 코드는 같습니다.
        </p>
      )}
    </div>
  );
}

export function PageHead({
  section,
  crumb,
  title,
  en,
  count,
  children,
}: {
  section: SectionType;
  crumb?: string;
  title: string;
  en?: string;
  count?: number;
  children?: ReactNode;
}) {
  return (
    <header className="page-head">
      <div className="crumb" data-tone={section.id}>
        <Tile section={section} />
        <a href={`#/${section.pages[0].path}`}>{section.label}</a>
        {crumb && (
          <>
            <Icon name="chevron" size={12} />
            <span>{crumb}</span>
          </>
        )}
      </div>
      <h1>
        {title}
        {en && <span className="en">{en}</span>}
        {count !== undefined && <sup className="count">{count}</sup>}
      </h1>
      {children}
    </header>
  );
}

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section>
      <h2 id={id}>{title}</h2>
      {children}
    </section>
  );
}

export function Sub({ id, title, mono, children }: { id: string; title: string; mono?: boolean; children: ReactNode }) {
  return (
    <div className="sub">
      <h3 id={id} className={mono ? "mono" : undefined}>
        {title}
      </h3>
      {children}
    </div>
  );
}

// 첫 화면 구획 머리 — 작은 이름표 · 큰 제목 · 설명
export function HomeHead({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <header className="home-head">
      <span className="eyebrow">
        <span />
        {eyebrow}
      </span>
      <h2>{title}</h2>
      {children}
    </header>
  );
}

export function DocFooter() {
  return (
    <footer className="doc-footer">
      <span>
        <span className="brand-mark brand-mark--sm" /> Lumen UI · v{VERSION} · {CHANGES[0].date}
      </span>
      <span>
        <a href="#/changelog">변경 이력</a>
        <a href="#/request">추가 요청</a>
        <a href="llms.txt">llms.txt</a>
        <a href="https://github.com/KimKyuTae7030/ui-kit">저장소</a>
      </span>
    </footer>
  );
}
