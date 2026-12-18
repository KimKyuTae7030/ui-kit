// 설계도 — 치수선과 부품 이름표. 그려 둔 그림이 아니라 화면에 있는 실제 부품을 재서 그린다
import { type ReactNode, useEffect, useRef, useState } from "react";

import { COLOR_TOKENS, COMPONENTS, TEXT_TOKENS } from "./kit";
import { usePrefs } from "./ui";

// 디자인 · 테마 · 창 크기 · 글꼴이 바뀌면 다시 잰다. html 에 디자인이 입혀진 다음 프레임에 재야 맞는 값이 나온다
function useMeasure<T>(measure: () => T | null, deps: unknown[]) {
  const [value, setValue] = useState<T | null>(null);
  useEffect(() => {
    const run = () => setValue(measure());
    const frame = requestAnimationFrame(run);
    const settled = setTimeout(run, 300); // 색 · 모서리 전환(0.15초)이 끝난 값으로 한 번 더
    document.fonts.ready.then(run);
    addEventListener("resize", run);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(settled);
      removeEventListener("resize", run);
    };
  }, deps);
  return value;
}

const px = (n: number) => `${+n.toFixed(1)}px`;

type Spec = {
  boxW: number;
  x: number;
  y: number;
  w: number;
  h: number;
  corner: number; // 모서리 호 위의 점까지 거리
  width: string;
  height: string;
  radius: string;
  text: string | null;
  fill: string | null;
};

// 부품 하나를 잰다 — 크기는 실제 값(확대 전), 둥글기 · 글자 · 색은 어느 토큰인지까지
function read(root: HTMLElement, el: HTMLElement, scale: number): Spec {
  const box = root.getBoundingClientRect();
  const rect = el.getBoundingClientRect();
  const style = getComputedStyle(el);

  // 색 → 토큰 이름: 토큰마다 실제 색을 계산해 견준다
  const probe = root.appendChild(document.createElement("span"));
  const tokenOf = new Map<string, string>();
  for (const [name] of COLOR_TOKENS) {
    probe.style.color = `var(${name})`;
    const color = getComputedStyle(probe).color;
    if (!tokenOf.has(color)) tokenOf.set(color, name);
  }
  probe.remove();

  const r = parseFloat(style.borderTopLeftRadius) || 0;
  const more = r - parseFloat(getComputedStyle(root).getPropertyValue("--lm-radius"));
  const size = parseFloat(style.fontSize);
  const textToken = TEXT_TOKENS.find(([, value]) => parseFloat(value) === size)?.[0];
  const hasText = [...el.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim());
  const clear = style.backgroundColor === "rgba(0, 0, 0, 0)" || style.backgroundColor === "transparent";

  return {
    boxW: box.width,
    x: rect.left - box.left,
    y: rect.top - box.top,
    w: rect.width,
    h: rect.height,
    corner: Math.min(r * scale, rect.height / 2, rect.width / 2) * 0.29,
    width: px(rect.width / scale),
    height: px(rect.height / scale),
    radius:
      r >= 999
        ? "999px"
        : more === 0
          ? `--lm-radius ${px(r)}`
          : more > 0 && more <= 8 && Number.isInteger(more)
            ? `--lm-radius + ${more}px`
            : px(r),
    text: hasText ? `${textToken ? `${textToken} ` : ""}${px(size)} · ${style.fontWeight}` : null,
    fill: tokenOf.get(clear ? style.color : style.backgroundColor) ?? null,
  };
}

// 치수선 — 안에 든 첫 키트 부품([data-slot])의 너비 · 높이 · 둥글기 · 글자 · 색을 재서 그린다
export function Anatomy({ children, scale = 1, className = "" }: { children: ReactNode; scale?: number; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const { look, dark } = usePrefs();
  const s = useMeasure(() => {
    const el = root.current?.querySelector<HTMLElement>(".anatomy__subject [data-slot]");
    return el ? read(root.current!, el, scale) : null;
  }, [look, dark, scale]);

  const fillX = s ? s.x + s.w * 0.62 : 0;
  const textX = s ? s.x + s.w * 0.72 : 0;
  const textY = s ? s.y + s.h * 0.36 : 0;
  // 글자 이름표가 도면 오른쪽 밖으로 나가지 않게 (고정폭 11px 글자 한 칸 ≈ 6.7px)
  const textLabelX = s?.text ? Math.min(textX + 30, s.boxW - 10 - s.text.length * 6.7) : 0;

  return (
    <div ref={root} className={`anatomy ${className}`}>
      <div
        className={scale === 1 ? "anatomy__subject" : "anatomy__subject anatomy__subject--scaled"}
        style={scale === 1 ? undefined : { transform: `scale(${scale})` }}
      >
        {children}
      </div>
      {s && (
        <>
          <svg className="anatomy__lines" aria-hidden="true">
            <path d={`M${s.x} ${s.y - 21}v10M${s.x + s.w} ${s.y - 21}v10M${s.x} ${s.y - 16}h${s.w}`} />
            <text x={s.x + s.w / 2} y={s.y - 26} textAnchor="middle">
              {s.width}
            </text>
            <path d={`M${s.x + s.w + 11} ${s.y}h10M${s.x + s.w + 11} ${s.y + s.h}h10M${s.x + s.w + 16} ${s.y}v${s.h}`} />
            <text x={s.x + s.w + 28} y={s.y + s.h / 2 + 4}>
              {s.height}
            </text>
            <path d={`M${s.x + s.corner} ${s.y + s.h - s.corner}L${s.x - 10} ${s.y + s.h + 26}`} />
            <circle cx={s.x + s.corner} cy={s.y + s.h - s.corner} r="3.5" />
            <text x={s.x - 14} y={s.y + s.h + 42}>
              {s.radius}
            </text>
            {s.fill && (
              <>
                <path d={`M${fillX} ${s.y + s.h - 7}V${s.y + s.h + 50}`} />
                <circle cx={fillX} cy={s.y + s.h - 7} r="3.5" />
                <text x={fillX} y={s.y + s.h + 66} textAnchor="middle">
                  {s.fill}
                </text>
              </>
            )}
            {s.text && (
              <>
                <path d={`M${textX} ${textY}L${textX + 26} ${s.y - 48}`} />
                <circle cx={textX} cy={textY} r="3.5" />
                <text x={textLabelX} y={s.y - 52}>
                  {s.text}
                </text>
              </>
            )}
          </svg>
          <span className="sr-only">
            너비 {s.width}, 높이 {s.height}, 둥글기 {s.radius}
            {s.text && `, 글자 ${s.text}`}
            {s.fill && `, 색 ${s.fill}`}
          </span>
        </>
      )}
    </div>
  );
}

// 부품 이름 — 안에서 data-part 가 붙은 부품마다 점선을 두르고, 코드에서 쓰는 이름(InputGroup)을 달아 그 문서로 잇는다
export function Parts({ show, only, children }: { show: boolean; only?: string[]; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const { look, dark } = usePrefs();
  const [clicks, setClicks] = useState(0); // 탭을 누르면 안의 배치가 바뀌니 다시 잰다
  const tags = useMeasure(() => {
    const box = root.current?.getBoundingClientRect();
    if (!box) return null;
    return [...root.current!.querySelectorAll<HTMLElement>("[data-part]")].flatMap((el) => {
      const slot = el.dataset.slot ?? "";
      // 가장 길게 맞는 이름 — input-group 을 input 으로, alert-dialog 를 alert 로 잘못 읽지 않게
      const doc = COMPONENTS.filter((c) => slot === c.name || slot.startsWith(`${c.name}-`)).sort((a, b) => b.name.length - a.name.length)[0];
      const rect = el.getBoundingClientRect();
      // 좁은 무대에서는 옆 칸이 숨는다 — 보이지 않는 부품(너비 0)에는 달지 않는다
      if (!doc || !rect.width || (only && !only.includes(doc.name))) return [];
      const code = doc.name.replace(/(^|-)(\w)/g, (_, __, c: string) => c.toUpperCase()); // input-group → InputGroup
      return [{ name: doc.name, title: doc.title, code, x: rect.left - box.left, y: rect.top - box.top, w: rect.width, h: rect.height }];
    });
  }, [look, dark, show, only, clicks]);

  return (
    <div ref={root} className="part-map" onClickCapture={() => setClicks((n) => n + 1)}>
      {children}
      {show &&
        tags?.map((tag) => (
          <a
            key={tag.name}
            className="part-tag"
            href={`#/c/${tag.name}`}
            aria-label={`${tag.code} — ${tag.title} 문서`}
            style={{ left: tag.x, top: tag.y, width: tag.w, height: tag.h }}
          >
            <span>{tag.code}</span>
          </a>
        ))}
    </div>
  );
}
