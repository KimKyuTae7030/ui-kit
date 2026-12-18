// 사이트 틀에서 여러 곳이 쓰는 작은 부품 — 키트 컴포넌트가 아니라 문서 사이트용
import { createContext, type CSSProperties, type PointerEvent, type ReactNode, useContext, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

import { CHANGES, type Design, DESIGNS, type Doc, REPO_URL, type Section as SectionType, VERSION } from "./kit";

// 미리보기 모양 — 미리 맞춘 디자인 셋 중 하나, 또는 다이얼로 맞춘 내 값
export type Look = { design: Design | "mine"; hue: number; chroma: number; radius: number };
export const lookOf = (design: Design): Look => ({ design, ...DESIGNS[design] });

// 고른 모양은 페이지 전체에 입힌다 — html 의 data-design 과 바탕 값 세 개. 문서 틀도 키트 토큰으로 그리니 함께 바뀐다
export const Prefs = createContext<{
  look: Look;
  setLook: (look: Look) => void;
  dark: boolean;
  setDark: (dark: boolean) => void;
  openSearch: () => void;
}>(null!);
export const usePrefs = () => useContext(Prefs);

export function applyLook(look: Look, dark: boolean) {
  const html = document.documentElement;
  html.classList.toggle("dark", dark);
  html.dataset.design = look.design;
  const mine = { "--lm-hue": String(look.hue), "--lm-chroma": String(look.chroma), "--lm-radius": `${look.radius}px` };
  for (const [name, value] of Object.entries(mine)) {
    if (look.design === "mine") html.style.setProperty(name, value);
    else html.style.removeProperty(name);
  }
}

export const go = (path: string) => (location.hash = `#/${path}`);

const ICONS = {
  search: "M7 12.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11ZM11 11l3.5 3.5",
  sun: "M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM8 1v1.5M8 13.5V15M1 8h1.5M13.5 8H15M3 3l1 1M12 12l1 1M3 13l1-1M12 4l1-1",
  moon: "M13.5 9.5A6 6 0 0 1 6.5 2.5a6 6 0 1 0 7 7Z",
  copy: "M5.5 5.5V3a1 1 0 0 1 1-1H13a1 1 0 0 1 1 1v6.5a1 1 0 0 1-1 1h-2.5M3 5.5h6.5a1 1 0 0 1 1 1V13a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6.5a1 1 0 0 1 1-1Z",
  check: "M3 8.5 6.5 12 13 4.5",
  chevron: "M6 4l4 4-4 4",
  file: "M4 1.5h5l3 3v10H4ZM9 1.5v3h3",
  external: "M9.5 2.5h4v4M13.5 2.5 8 8M11.5 9.5v4h-9v-9h4",
  github:
    "M8 1.5a6.5 6.5 0 0 0-2.05 12.67c.32.06.44-.14.44-.31v-1.1c-1.8.39-2.18-.87-2.18-.87-.3-.75-.72-.95-.72-.95-.59-.4.04-.39.04-.39.65.05 1 .67 1 .67.58 1 1.52.71 1.9.54.05-.42.22-.71.4-.87-1.44-.16-2.95-.72-2.95-3.2 0-.71.25-1.29.67-1.74-.07-.17-.29-.83.06-1.72 0 0 .55-.18 1.79.66a6.2 6.2 0 0 1 3.26 0c1.24-.84 1.79-.66 1.79-.66.35.89.13 1.55.06 1.72.42.45.67 1.03.67 1.74 0 2.49-1.51 3.04-2.96 3.2.23.2.44.6.44 1.2v1.79c0 .17.12.37.45.31A6.5 6.5 0 0 0 8 1.5Z",
};

export function Icon({ name, size = 16 }: { name: keyof typeof ICONS; size?: number }) {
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
      {label && (copied ? "복사했어요" : label)}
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

export function ThemeToggle() {
  const { dark, setDark } = usePrefs();
  return (
    <Button variant="ghost" size="icon" aria-label={dark ? "밝은 화면으로" : "어두운 화면으로"} onClick={() => setDark(!dark)}>
      <Icon name={dark ? "sun" : "moon"} />
    </Button>
  );
}

// 미리 맞춘 디자인 고르기 — 다이얼에서 맞춘 값이 있으면 '내 값'도
export function DesignSwitch() {
  const { look, setLook } = usePrefs();
  return (
    <ToggleGroup
      type="single"
      value={look.design}
      onValueChange={(value) => value !== "mine" && setLook(lookOf(value as Design))}
      aria-label="미리 맞춘 디자인"
    >
      {(Object.keys(DESIGNS) as Design[]).map((id) => (
        <ToggleGroupItem key={id} value={id}>
          <span className="swatch-dot" data-design={id} />
          {DESIGNS[id].label}
        </ToggleGroupItem>
      ))}
      {look.design === "mine" && (
        <ToggleGroupItem value="mine">
          <span className="swatch-dot" style={{ "--lm-hue": look.hue, "--lm-chroma": look.chroma } as CSSProperties} data-design="mine" />
          내 값
        </ToggleGroupItem>
      )}
    </ToggleGroup>
  );
}

// 색상 바퀴 — 끌어서 돌리거나, 키보드 ← → (1도) · PageUp PageDown (10도)
export function HueWheel() {
  const { look, setLook } = usePrefs();
  const setHue = (hue: number) => setLook({ ...look, design: "mine", hue: ((Math.round(hue) % 360) + 360) % 360 });
  const fromPointer = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - (box.left + box.width / 2);
    const y = e.clientY - (box.top + box.height / 2);
    setHue((Math.atan2(x, -y) * 180) / Math.PI); // 12시가 0도, 시계 방향
  };
  return (
    <div
      className="wheel"
      role="slider"
      tabIndex={0}
      aria-label="색상"
      aria-valuemin={0}
      aria-valuemax={359}
      aria-valuenow={look.hue}
      aria-valuetext={`${look.hue}도`}
      style={{ "--wheel-angle": `${look.hue}deg` } as CSSProperties}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        fromPointer(e);
      }}
      onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && fromPointer(e)}
      onKeyDown={(e) => {
        const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[e.key];
        if (step === undefined) return;
        e.preventDefault();
        setHue(look.hue + step);
      }}
    >
      <span className="wheel__knob" />
      <span className="wheel__core">
        <b>{look.hue}°</b>
        <small>색상</small>
      </span>
    </div>
  );
}

// 토큰 다이얼 — 바탕 값 세 개(색상 바퀴 · 진하기 · 둥글기)를 움직이면 페이지 전체가 바뀐다. 맞춘 값은 CSS 로 복사
export function Dial() {
  const { look, setLook } = usePrefs();
  const set = (patch: Partial<Look>) => setLook({ ...look, ...patch, design: "mine" });
  const css = `[data-design="mine"] {\n  --lm-hue: ${look.hue};\n  --lm-chroma: ${look.chroma.toFixed(2)};\n  --lm-radius: ${look.radius}px;\n}`;
  return (
    <div className="dial">
      <HueWheel />
      <div className="dial__side">
        <div className="dial__rows">
          <label className="dial__row">
            <span>진하기</span>
            <Slider min={0} max={20} value={[Math.round(look.chroma * 100)]} onValueChange={([c]) => set({ chroma: c / 100 })} />
            <code>{look.chroma.toFixed(2)}</code>
          </label>
          <label className="dial__row">
            <span>둥글기</span>
            <Slider min={0} max={16} value={[look.radius]} onValueChange={([radius]) => set({ radius })} />
            <code>{look.radius}px</code>
          </label>
        </div>
        <div className="dial__foot">
          <DesignSwitch />
          <CopyButton text={css} label="CSS로 복사" />
        </div>
      </div>
    </div>
  );
}

export function PageHead({
  section,
  crumb,
  title,
  en,
  children,
}: {
  section: SectionType;
  crumb?: string;
  title: string;
  en?: string;
  children?: ReactNode;
}) {
  return (
    <header className="page-head">
      <div className="crumb">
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

export function DocFooter() {
  return (
    <footer className="doc-footer">
      <span>
        Lumen UI {VERSION} · {CHANGES[0].date}
      </span>
      <span>
        <a href="#/story">만든 과정</a>
        <a href="#/changelog">변경 이력</a>
        <a href="llms.txt">llms.txt</a>
        <a href={REPO_URL}>GitHub</a>
      </span>
    </footer>
  );
}

// 컴포넌트 카드 — 미리보기는 그림이 아니라 첫 예시를 그대로 그린 실제 부품. 첫 화면과 전체 보기가 같이 쓴다
export function ComponentCard({ doc }: { doc: Doc }) {
  const First = doc.examples[0].Demo;
  return (
    <a href={`#/c/${doc.name}`} className="component-card">
      <div className="thumb" inert>
        <div className="thumb-inner">
          <First />
        </div>
      </div>
      <div className="component-card__text">
        <b>
          {doc.title} <span className="en">{doc.en}</span>
        </b>
        <span>{doc.description}</span>
      </div>
    </a>
  );
}

// 첫 화면 ‘01 토큰’의 조절 막대 — 색상 막대 · 둥글기 − + · 미리 맞춘 디자인. 세 값을 모두 맞추는 다이얼은 디자인 · 테마에 있다
export function LookBar() {
  const { look, setLook } = usePrefs();
  const set = (patch: Partial<Look>) => setLook({ ...look, ...patch, design: "mine" });
  const radius = (step: number) => set({ radius: Math.max(0, Math.min(16, look.radius + step)) });
  return (
    <div className="look-bar">
      <label className="look-bar__hue">
        <span>색상</span>
        <input
          type="range"
          className="hue-strip"
          min={0}
          max={359}
          value={look.hue}
          aria-valuetext={`${look.hue}도`}
          onChange={(e) => set({ hue: Number(e.target.value) })}
        />
      </label>
      <div className="look-bar__radius">
        <span>둥글기</span>
        <Button variant="outline" size="icon" aria-label="둥글기 줄이기" disabled={look.radius <= 0} onClick={() => radius(-2)}>
          −
        </Button>
        <code>{look.radius}px</code>
        <Button variant="outline" size="icon" aria-label="둥글기 늘리기" disabled={look.radius >= 16} onClick={() => radius(2)}>
          +
        </Button>
      </div>
      <DesignSwitch />
    </div>
  );
}

// “팀 알림 설정 화면 만들어 줘”의 결과 — 실제 키트 부품. 첫 화면과 시작하기가 같이 쓴다
export function ResultCard() {
  return (
    <div className="result-canvas">
      <Card>
        <CardHeader>
          <CardTitle>팀 알림</CardTitle>
          <CardDescription>바꾸면 바로 반영됩니다.</CardDescription>
        </CardHeader>
        <CardContent className="result-switches">
          <Label>
            새 작업이 배정되면
            <Switch defaultChecked />
          </Label>
          <Label>
            마감 하루 전
            <Switch defaultChecked />
          </Label>
          <Label>
            주간 요약 메일
            <Switch />
          </Label>
        </CardContent>
      </Card>
    </div>
  );
}
