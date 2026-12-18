import * as React from "react";

import { cn } from "@/lib/utils";

// AI에게 보낼 글 — 브라우저 form 그대로(onSubmit · FormData). 칸은 글을 따라 자라고(field-sizing),
// Enter 는 보내기 · Shift+Enter 는 줄바꿈. 한글을 조합하는 중의 Enter 는 보내지 않는다.
// mentions 를 주면 @ 를 쳤을 때 목록이 뜨고, ↑ ↓ 로 옮기고 Enter · Tab 으로 넣는다 (목록 모양은 메뉴 · 콤보박스와 같다)
export type MentionItem = { value: string; label: string; description?: string };

export function PromptInput({ className, ...props }: React.ComponentProps<"form">) {
  return <form data-slot="prompt-input" className={cn("lm-prompt", className)} {...props} />;
}

// React 가 지켜보는 칸에 글을 넣는다 — 값을 바꾸고 input 이벤트를 보내야 onChange 가 불린다
function setValue(el: HTMLTextAreaElement, value: string, caret: number) {
  Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")!.set!.call(el, value);
  el.dispatchEvent(new Event("input", { bubbles: true }));
  el.setSelectionRange(caret, caret);
}

export function PromptInputTextarea({
  mentions = [],
  className,
  style,
  onChange,
  onKeyDown,
  onBlur,
  onClick,
  ...props
}: React.ComponentProps<"textarea"> & {
  /** @ 로 부를 수 있는 것 — 사람 · 파일 · 채널 */
  mentions?: MentionItem[];
}) {
  const uid = React.useId().replace(/[^\w-]/g, "");
  const listId = `lm-mention-${uid}`;
  const [query, setQuery] = React.useState<string | null>(null); // 커서 앞 @ 뒤의 글. null 이면 목록을 닫는다
  const [active, setActive] = React.useState(0);
  const list = React.useRef<HTMLDivElement>(null);
  const shown =
    query === null ? [] : mentions.filter((m) => `${m.label} ${m.value} ${m.description ?? ""}`.toLowerCase().includes(query.toLowerCase()));
  const open = shown.length > 0;

  React.useEffect(() => {
    const el = list.current;
    if (!el) return;
    if (open && !el.matches(":popover-open")) el.showPopover();
    if (!open && el.matches(":popover-open")) el.hidePopover();
  }, [open]);

  // 커서 바로 앞이 ‘@낱말’이면 그 낱말로 목록을 거른다
  const read = (el: HTMLTextAreaElement) => {
    const next = el.value.slice(0, el.selectionStart).match(/(?:^|\s)@([^\s@]*)$/)?.[1] ?? null;
    if (next !== query) setActive(0);
    setQuery(next);
  };
  const insert = (el: HTMLTextAreaElement, item: MentionItem) => {
    const before = el.value.slice(0, el.selectionStart).replace(/@[^\s@]*$/, `@${item.label} `);
    setValue(el, before + el.value.slice(el.selectionStart), before.length);
    setQuery(null);
  };

  const anchor = { "--lm-anchor": `--lm-anchor-${uid}` } as React.CSSProperties;
  return (
    <>
      <textarea
        rows={1}
        aria-autocomplete={mentions.length ? "list" : undefined}
        aria-controls={mentions.length ? listId : undefined}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        data-slot="prompt-input-textarea"
        data-lm-anchor=""
        className={cn("lm-prompt__textarea", className)}
        style={{ ...anchor, ...style }}
        onChange={(e) => {
          onChange?.(e);
          read(e.currentTarget);
        }}
        onClick={(e) => {
          onClick?.(e);
          read(e.currentTarget);
        }}
        onBlur={(e) => {
          onBlur?.(e);
          setQuery(null);
        }}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.defaultPrevented || e.nativeEvent.isComposing || e.keyCode === 229) return; // 229: 사파리는 조합을 끝낸 Enter 도 이렇게 온다
          if (open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
            setActive((a) => (a + (e.key === "ArrowDown" ? 1 : -1) + shown.length) % shown.length);
          } else if (open && (e.key === "Enter" || e.key === "Tab")) {
            insert(e.currentTarget, shown[active]);
          } else if (open && e.key === "Escape") {
            setQuery(null);
          } else if (e.key === "Enter" && !e.shiftKey) {
            e.currentTarget.form?.requestSubmit();
          } else return;
          e.preventDefault();
        }}
        {...props}
      />
      {mentions.length > 0 && (
        <div ref={list} id={listId} role="listbox" popover="manual" data-side="top" className="lm-popover lm-menu lm-prompt__mentions" style={anchor}>
          {shown.map((item, i) => (
            <div
              key={item.value}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              data-active={i === active || undefined}
              className="lm-menu__item"
              onMouseDown={(e) => e.preventDefault()} // 칸에서 포커스가 나가지 않게
              onMouseMove={() => setActive(i)}
              onClick={() => insert(list.current!.previousElementSibling as HTMLTextAreaElement, item)} // 목록 바로 앞이 칸
            >
              <span className="lm-menu__text">
                {item.label}
                {item.description && <small>{item.description}</small>}
              </span>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

// 칸 아래 줄 — 첨부 같은 버튼은 왼쪽, 보내기는 오른쪽 끝
export function PromptInputFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="prompt-input-footer" className={cn("lm-prompt__footer", className)} {...props} />;
}

// 보내기 — 답을 쓰는 중(streaming)이면 멈추기로 바뀐다. 멈추기는 onClick 으로 받는다
export function PromptInputSubmit({
  status = "ready",
  className,
  children,
  ...props
}: React.ComponentProps<"button"> & { status?: "ready" | "streaming" }) {
  const streaming = status === "streaming";
  return (
    <button
      type={streaming ? "button" : "submit"}
      aria-label={streaming ? "멈추기" : "보내기"}
      data-slot="prompt-input-submit"
      data-status={status}
      className={cn("lm-btn lm-btn--default lm-btn--icon lm-prompt__submit", className)}
      {...props}
    >
      {children ??
        (streaming ? (
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <rect x="4.5" y="4.5" width="7" height="7" rx="1.5" />
          </svg>
        ) : (
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
          </svg>
        ))}
    </button>
  );
}
