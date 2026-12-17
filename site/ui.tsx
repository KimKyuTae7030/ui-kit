// 사이트 틀에서 여러 곳이 쓰는 작은 부품 — 키트 컴포넌트가 아니라 문서 사이트용
import { createContext, type ReactNode, useContext, useState } from "react";

import { Button } from "@/components/ui/button";

import { type Design, DESIGNS } from "./kit";

export const Prefs = createContext<{
  design: Design;
  setDesign: (design: Design) => void;
  dark: boolean;
  setDark: (dark: boolean) => void;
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
  github:
    "M8 1.5a6.5 6.5 0 0 0-2.05 12.67c.32.06.44-.14.44-.31v-1.1c-1.8.39-2.18-.87-2.18-.87-.3-.75-.72-.95-.72-.95-.59-.4.04-.39.04-.39.65.05 1 .67 1 .67.58 1 1.52.71 1.9.54.05-.42.22-.71.4-.87-1.44-.16-2.95-.72-2.95-3.2 0-.71.25-1.29.67-1.74-.07-.17-.29-.83.06-1.72 0 0 .55-.18 1.79.66a6.2 6.2 0 0 1 3.26 0c1.24-.84 1.79-.66 1.79-.66.35.89.13 1.55.06 1.72.42.45.67 1.03.67 1.74 0 2.49-1.51 3.04-2.96 3.2.23.2.44.6.44 1.2v1.79c0 .17.12.37.45.31A6.5 6.5 0 0 0 8 1.5Z",
};

export function Icon({ name }: { name: keyof typeof ICONS }) {
  const filled = name === "github";
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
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

export function CopyButton({ text, label = "복사" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() =>
        navigator.clipboard.writeText(text).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        })
      }
    >
      <Icon name={copied ? "check" : "copy"} />
      {copied ? "복사됨" : label}
    </Button>
  );
}

export function CodeBlock({ code, label }: { code: string; label?: string }) {
  return (
    <div className="codeblock">
      <div className="codeblock__bar">
        <span>{label}</span>
        <CopyButton text={code} />
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function DesignPicker() {
  const { design, setDesign } = usePrefs();
  return (
    <div className="design-picker" role="radiogroup" aria-label="디자인">
      {(Object.keys(DESIGNS) as Design[]).map((id) => (
        <button key={id} role="radio" aria-checked={design === id} onClick={() => setDesign(id)}>
          <span className="design-dot" data-design={id} />
          {DESIGNS[id].label}
        </button>
      ))}
    </div>
  );
}

export function ThemeToggle() {
  const { dark, setDark } = usePrefs();
  return (
    <Button variant="ghost" size="icon" aria-label={dark ? "밝은 화면" : "어두운 화면"} onClick={() => setDark(!dark)}>
      <Icon name={dark ? "sun" : "moon"} />
    </Button>
  );
}

export function PageHead({ crumb, title, en, children }: { crumb: string; title: string; en?: string; children?: ReactNode }) {
  return (
    <header className="page-head">
      <div className="crumb">{crumb}</div>
      <h1>
        {title}
        {en && <span className="en">{en}</span>}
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
