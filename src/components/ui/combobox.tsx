import * as React from "react";

import { cn } from "@/lib/utils";

// 입력으로 거르며 하나 고르기 — 목록이 길어 찾아야 할 때. 포커스는 입력 칸에 두고 ↑ ↓ 로 고를 항목을 옮긴다(aria-activedescendant).
// 목록은 popover="manual" 로 맨 위 층에 뜨고, 칸에서 나가거나 Esc 를 누르면 닫힌다
export type ComboboxItem = { value: string; label: string; description?: string; disabled?: boolean };

export function Combobox({
  items,
  value,
  defaultValue = "",
  onValueChange,
  placeholder,
  emptyText = "맞는 항목이 없습니다",
  inline = false,
  className,
  id,
  disabled,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue"> & {
  items: ComboboxItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  emptyText?: string;
  /** 문서 · 안내용 — 목록을 펼쳐 둔다 */
  inline?: boolean;
}) {
  const uid = React.useId().replace(/[^\w-]/g, "");
  const listId = `lm-combobox-${uid}`;
  const [own, setOwn] = React.useState(defaultValue);
  const current = value ?? own;
  const labelOf = (v: string) => items.find((item) => item.value === v)?.label ?? "";
  const [text, setText] = React.useState(() => labelOf(current));
  const [typing, setTyping] = React.useState(false); // 고른 뒤 그대로면 전체를 보인다
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(0);
  const list = React.useRef<HTMLDivElement>(null);

  const words = typing ? text.trim().toLowerCase().split(/\s+/).filter(Boolean) : [];
  const shown = items.filter((item) => words.every((w) => `${item.label} ${item.description ?? ""}`.toLowerCase().includes(w)));
  const visible = inline || open;

  React.useEffect(() => setText(labelOf(current)), [current]); // 바깥에서 value 를 바꾸면 칸의 글도

  React.useEffect(() => {
    const el = list.current!;
    if (inline) return;
    if (open && !el.matches(":popover-open")) el.showPopover();
    if (!open && el.matches(":popover-open")) el.hidePopover();
  }, [open, inline]);

  const choose = (item: ComboboxItem | undefined) => {
    if (!item || item.disabled) return;
    if (value === undefined) setOwn(item.value);
    onValueChange?.(item.value);
    setText(item.label);
    setTyping(false);
    setOpen(false);
  };
  const move = (to: number) => {
    setOpen(true);
    const next = (to + shown.length) % Math.max(shown.length, 1);
    setActive(next);
    list.current?.querySelectorAll('[role="option"]')[next]?.scrollIntoView({ block: "nearest" });
  };

  const anchor = { "--lm-anchor": `--lm-anchor-${uid}` } as React.CSSProperties;
  return (
    <div data-slot="combobox" data-inline={inline || undefined} className={cn("lm-combobox", className)}>
      <span className="lm-combobox__field" data-lm-anchor="" style={anchor}>
        <input
          id={id}
          role="combobox"
          aria-expanded={visible}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={visible && shown[active] ? `${listId}-${active}` : undefined}
          autoComplete="off"
          placeholder={placeholder}
          disabled={disabled}
          value={text}
          className="lm-input lm-combobox__input"
          onChange={(e) => {
            setText(e.target.value);
            setTyping(true);
            setActive(0);
            setOpen(true);
          }}
          onClick={(e) => {
            setOpen(true);
            if (!typing) e.currentTarget.select(); // 고른 이름 뒤에 글자가 이어 붙지 않게 — 누르면 전체를 골라 둔다
          }}
          onBlur={() => {
            setOpen(false);
            setTyping(false);
            setText(labelOf(current)); // 고르지 않고 나가면 고른 것으로 되돌린다
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") move(open ? active + 1 : active);
            else if (e.key === "ArrowUp") move(active - 1);
            else if (e.key === "Enter" && visible) choose(shown[active]);
            else if (e.key === "Escape" && open) setOpen(false);
            else return;
            e.preventDefault();
          }}
          {...props}
        />
      </span>
      <div
        ref={list}
        id={listId}
        role="listbox"
        popover={inline ? undefined : "manual"}
        data-slot="combobox-content"
        className="lm-popover lm-menu lm-combobox__list"
        style={anchor}
      >
        {shown.map((item, i) => (
          <div
            key={item.value}
            id={`${listId}-${i}`}
            role="option"
            aria-selected={item.value === current}
            aria-disabled={item.disabled || undefined}
            data-active={(visible && i === active) || undefined}
            className="lm-menu__item"
            onMouseDown={(e) => e.preventDefault()} // 칸에서 포커스가 나가지 않게
            onMouseMove={() => setActive(i)}
            onClick={() => choose(item)}
          >
            <span className="lm-menu__text">
              {item.label}
              {item.description && <small>{item.description}</small>}
            </span>
            {item.value === current && (
              <svg className="lm-menu__check" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
              </svg>
            )}
          </div>
        ))}
        {!shown.length && <div className="lm-menu__empty">{emptyText}</div>}
      </div>
    </div>
  );
}
