import * as React from "react";

import { moveFocus, Popover, PopoverContent, PopoverTrigger, usePopover } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

// 목록에서 하나 고르기 — 팝오버 위에 지었고 props 는 shadcn Select 와 같다.
// 열리면 고른 항목에 포커스 · 화살표로 옮기고 · Enter 나 누르기로 고른다. 모바일 기기 창이 나은 곳은 NativeSelect
const OPTION = '[role="option"]:not(:disabled)';

type SelectState = {
  value: string;
  disabled?: boolean;
  select: (value: string) => void;
  labels: Map<string, React.ReactNode>; // 항목마다 보이는 글 — SelectValue 가 쓴다
  register: (value: string, label: React.ReactNode) => void;
};
const SelectContext = React.createContext<SelectState | null>(null);

function useSelect() {
  const select = React.useContext(SelectContext);
  if (!select) throw new Error("Select 부품은 Select 안에서 씁니다");
  return select;
}

export function Select({
  value,
  defaultValue = "",
  onValueChange,
  name,
  disabled,
  inline,
  children,
}: {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** 폼으로 보낼 때의 이름 — 숨은 input 이 값을 들고 간다 */
  name?: string;
  disabled?: boolean;
  /** 문서 · 안내용 — 목록을 펼쳐 둔다 */
  inline?: boolean;
  children: React.ReactNode;
}) {
  const [own, setOwn] = React.useState(defaultValue);
  const labels = React.useRef(new Map<string, React.ReactNode>()).current;
  const [, rerender] = React.useReducer((n: number) => n + 1, 0);
  const state: SelectState = {
    value: value ?? own,
    disabled,
    select: (next) => {
      if (value === undefined) setOwn(next);
      onValueChange?.(next);
    },
    labels,
    register: (key, label) => {
      if (labels.get(key) === label) return;
      labels.set(key, label);
      rerender();
    },
  };
  return (
    <SelectContext.Provider value={state}>
      <Popover inline={inline}>{children}</Popover>
      {name && <input type="hidden" name={name} value={state.value} />}
    </SelectContext.Provider>
  );
}

export function SelectTrigger({
  className,
  size = "default",
  children,
  onKeyDown,
  ...props
}: React.ComponentProps<"button"> & { size?: "default" | "sm" }) {
  const popover = usePopover();
  const select = useSelect();
  return (
    <PopoverTrigger
      disabled={select.disabled}
      role="combobox"
      aria-haspopup="listbox"
      data-size={size}
      data-slot="select-trigger"
      className={cn("lm-select-trigger", className)}
      // 닫힌 채로 ↑ ↓ 를 누르면 연다 — 기본 select 와 같다
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if ((e.key === "ArrowDown" || e.key === "ArrowUp") && !popover.open) {
          e.preventDefault();
          popover.setOpen(true);
        }
      }}
      {...props}
    >
      {children}
    </PopoverTrigger>
  );
}

export function SelectValue({ placeholder, className, ...props }: React.ComponentProps<"span"> & { placeholder?: string }) {
  const select = useSelect();
  const label = select.labels.get(select.value);
  return (
    <span data-slot="select-value" data-placeholder={label === undefined || undefined} className={cn("lm-select-trigger__value", className)} {...props}>
      {label ?? placeholder}
    </span>
  );
}

export function SelectContent({ className, onKeyDown, ...props }: React.ComponentProps<typeof PopoverContent>) {
  return (
    <PopoverContent
      role="listbox"
      data-slot="select-content"
      className={cn("lm-menu lm-select-content", className)}
      onOpenAutoFocus={(content) => (content.querySelector<HTMLElement>('[aria-selected="true"]') ?? content.querySelector<HTMLElement>(OPTION))?.focus()}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        moveFocus(e, OPTION);
      }}
      {...props}
    />
  );
}

export function SelectItem({
  className,
  value,
  children,
  onClick,
  ...props
}: Omit<React.ComponentProps<"button">, "value"> & { value: string }) {
  const select = useSelect();
  const popover = usePopover();
  // 처음 한 번 이름을 알린다 — 매번 알리면 JSX 글이 렌더마다 새것이라 끝없이 다시 그린다
  React.useLayoutEffect(() => select.register(value, children), [value]);
  const selected = select.value === value;
  return (
    <button
      type="button"
      role="option"
      aria-selected={selected}
      tabIndex={-1}
      onPointerMove={(e) => document.activeElement !== e.currentTarget && e.currentTarget.focus()} // 올린 항목이 곧 포커스 — 강조가 둘 생기지 않게
      data-slot="select-item"
      className={cn("lm-menu__item", className)}
      onClick={(e) => {
        onClick?.(e);
        select.select(value);
        if (!popover.inline) popover.setOpen(false);
      }}
      {...props}
    >
      {children}
      {selected && (
        <svg className="lm-menu__check" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
        </svg>
      )}
    </button>
  );
}

export function SelectGroup(props: React.ComponentProps<"div">) {
  return <div role="group" data-slot="select-group" {...props} />;
}

export function SelectLabel({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="select-label" className={cn("lm-menu__label", className)} {...props} />;
}

export function SelectSeparator({ className, ...props }: React.ComponentProps<"div">) {
  return <div role="separator" data-slot="select-separator" className={cn("lm-menu__separator", className)} {...props} />;
}
