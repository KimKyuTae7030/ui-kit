import * as React from "react";

import { cn } from "@/lib/utils";

// 브라우저 popover 속성 그대로 — 맨 위 층에 뜨고, 바깥 누르기 · Esc 로 닫히고, 닫히면 포커스가 버튼으로 돌아간다.
// 자리는 CSS anchor positioning 으로 버튼 옆에 잡는다 (지원하지 않는 브라우저에서는 화면 가운데에 뜬다).
// 드롭다운 메뉴 · 선택(목록형)도 이 위에 짓는다.
type PopoverState = {
  id: string;
  open: boolean;
  setOpen: (open: boolean) => void;
  inline: boolean;
  anchor: React.CSSProperties; // 버튼과 내용이 같은 이름을 나눠 갖는다
};
const PopoverContext = React.createContext<PopoverState | null>(null);

export function usePopover() {
  const popover = React.useContext(PopoverContext);
  if (!popover) throw new Error("Popover 부품은 Popover 안에서 씁니다");
  return popover;
}

export function Popover({
  open,
  defaultOpen = false,
  onOpenChange,
  inline = false,
  children,
}: {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** 문서 · 안내용 — 떠 있지 않고 버튼 아래에 펼쳐 둔다 */
  inline?: boolean;
  children: React.ReactNode;
}) {
  const id = React.useId().replace(/[^\w-]/g, "");
  const [own, setOwn] = React.useState(defaultOpen);
  // 브라우저 popover 를 그 자리에서 열고 닫는다 — 다음 렌더나 열림 알림(toggle)을 기다리면 빠른 키보드 입력 사이에 어긋난다
  const setOpen = (next: boolean) => {
    const el = inline ? null : document.getElementById(`lm-popover-${id}`);
    if (el && el.matches(":popover-open") !== next) {
      if (next) el.showPopover();
      else el.hidePopover();
    }
    if (open === undefined) setOwn(next);
    onOpenChange?.(next);
  };
  const anchor = { "--lm-anchor": `--lm-anchor-${id}` } as React.CSSProperties;
  const state = { id: `lm-popover-${id}`, open: inline || (open ?? own), setOpen, inline, anchor };
  return (
    <PopoverContext.Provider value={state}>
      {inline ? <div className="lm-popover-inline">{children}</div> : children}
    </PopoverContext.Provider>
  );
}

// asChild 면 자식(예: Button)에 여는 동작만 얹는다 — shadcn 과 같은 쓰임
export function PopoverTrigger({
  asChild,
  children,
  style,
  onKeyDown,
  ...props
}: React.ComponentProps<"button"> & { asChild?: boolean }) {
  const popover = usePopover();
  const own = {
    "aria-expanded": popover.open,
    "aria-controls": popover.id,
    popoverTarget: popover.inline ? undefined : popover.id,
    "data-slot": "popover-trigger",
    "data-lm-anchor": "",
    ...props,
    // 메뉴 · 목록은 버튼에서 ↑ ↓ 로도 연다 — 그 자리에서 열고 포커스를 옮긴다(열림 알림을 기다리지 않는다)
    onKeyDown: (e: React.KeyboardEvent<HTMLButtonElement>) => {
      onKeyDown?.(e);
      const content = document.getElementById(popover.id);
      if ((e.key !== "ArrowDown" && e.key !== "ArrowUp") || !content?.matches('[role="menu"], [role="listbox"]')) return;
      e.preventDefault();
      if (!popover.inline && !content.matches(":popover-open")) popover.setOpen(true);
      (content.querySelector<HTMLElement>('[aria-selected="true"]') ?? content.querySelector<HTMLElement>(":is([role=menuitem], [role=option]):not(:disabled)"))?.focus();
    },
  };
  if (asChild && React.isValidElement<React.ComponentProps<"button">>(children)) {
    return React.cloneElement(children, { ...own, style: { ...children.props.style, ...popover.anchor, ...style } });
  }
  return (
    <button type="button" {...own} style={{ ...popover.anchor, ...style }}>
      {children}
    </button>
  );
}

export function PopoverContent({
  className,
  align = "start",
  side = "bottom",
  onOpenAutoFocus,
  style,
  ...props
}: React.ComponentProps<"div"> & {
  align?: "start" | "center" | "end";
  side?: "top" | "bottom";
  /** 열린 직후 — 메뉴는 첫 항목에, 선택은 고른 항목에 포커스를 둔다 */
  onOpenAutoFocus?: (content: HTMLDivElement) => void;
}) {
  const popover = usePopover();
  const ref = React.useRef<HTMLDivElement>(null);
  const latest = React.useRef({ open: popover.open, setOpen: popover.setOpen, onOpenAutoFocus });
  latest.current = { open: popover.open, setOpen: popover.setOpen, onOpenAutoFocus };

  // 브라우저가 열고 닫은 것(버튼 · 바깥 누르기 · Esc)을 상태로 받는다.
  // 알림은 몰려서 늦게 올 수 있으니 알림에 적힌 값 대신 지금 열려 있는지를 읽고, 이미 안에 포커스가 있으면 옮기지 않는다
  React.useEffect(() => {
    const el = ref.current!;
    const onToggle = () => {
      const open = el.matches(":popover-open");
      if (open !== latest.current.open) latest.current.setOpen(open);
      if (open && !el.contains(document.activeElement)) latest.current.onOpenAutoFocus?.(el);
    };
    el.addEventListener("toggle", onToggle);
    return () => el.removeEventListener("toggle", onToggle);
  }, []);

  // 바깥에서 open 을 바꾼 것을 브라우저에 알린다
  React.useEffect(() => {
    const el = ref.current!;
    if (popover.inline) return;
    const shown = el.matches(":popover-open");
    if (popover.open && !shown) el.showPopover();
    if (!popover.open && shown) el.hidePopover();
  }, [popover.open, popover.inline]);

  return (
    <div
      ref={ref}
      id={popover.id}
      popover={popover.inline ? undefined : "auto"}
      data-align={align}
      data-side={side}
      data-slot="popover-content"
      className={cn("lm-popover", className)}
      style={{ ...popover.anchor, ...style }}
      {...props}
    />
  );
}

// 화살표 · Home · End 로 항목 사이를 옮긴다 — 메뉴와 목록이 같이 쓴다
export function moveFocus(e: React.KeyboardEvent<HTMLElement>, selector: string) {
  const items = [...e.currentTarget.querySelectorAll<HTMLElement>(selector)];
  const at = items.indexOf(document.activeElement as HTMLElement);
  const to = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: items.length - 1 }[e.key];
  if (to === undefined || !items.length) return;
  e.preventDefault();
  items[(to + items.length) % items.length].focus();
}
