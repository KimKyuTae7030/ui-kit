import * as React from "react";

import { cn } from "@/lib/utils";

// 하나를 고르는 붙은 단추 (보기 전환). ← → Home End 로 옮기면 바로 고른다
const ToggleContext = React.createContext<{ value: string; select: (value: string) => void } | null>(null);

export function ToggleGroup({
  className,
  value,
  defaultValue = "",
  onValueChange,
  onKeyDown,
  type: _single, // 하나 고르기만 — shadcn 처럼 type="single" 을 받는다
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  type?: "single";
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}) {
  const [own, setOwn] = React.useState(defaultValue);
  const select = (next: string) => {
    if (value === undefined) setOwn(next);
    onValueChange?.(next);
  };
  return (
    <ToggleContext.Provider value={{ value: value ?? own, select }}>
      <div
        role="radiogroup"
        data-slot="toggle-group"
        className={cn("lm-toggle-group", className)}
        {...props}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          const items = [...e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]:not(:disabled)')];
          const at = items.indexOf(document.activeElement as HTMLButtonElement);
          const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: items.length - 1 }[e.key];
          if (at < 0 || to === undefined) return;
          e.preventDefault();
          const item = items[(to + items.length) % items.length];
          item.focus();
          item.click();
        }}
      />
    </ToggleContext.Provider>
  );
}

export function ToggleGroupItem({ className, value, onClick, ...props }: React.ComponentProps<"button"> & { value: string }) {
  const group = React.useContext(ToggleContext);
  if (!group) throw new Error("ToggleGroupItem 은 ToggleGroup 안에서 씁니다");
  const on = group.value === value;
  return (
    <button
      type="button"
      role="radio"
      aria-checked={on}
      tabIndex={on || !group.value ? 0 : -1}
      data-state={on ? "on" : "off"}
      data-slot="toggle-group-item"
      className={cn("lm-toggle-group__item", className)}
      {...props}
      onClick={(e) => {
        onClick?.(e);
        group.select(value);
      }}
    />
  );
}
