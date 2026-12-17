import * as React from "react";

import { cn } from "@/lib/utils";

const TabsContext = React.createContext<{ id: string; value: string; select: (value: string) => void } | null>(null);

function useTabs() {
  const tabs = React.useContext(TabsContext);
  if (!tabs) throw new Error("TabsList · TabsTrigger · TabsContent 는 Tabs 안에서 씁니다");
  return tabs;
}

// value 를 주면 바깥에서 정하고(onValueChange 로 받음), 아니면 defaultValue 에서 시작해 스스로 바꾼다
export function Tabs({
  className,
  value,
  defaultValue = "",
  onValueChange,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}) {
  const id = React.useId();
  const [own, setOwn] = React.useState(defaultValue);
  const current = value ?? own;
  const select = (next: string) => {
    if (value === undefined) setOwn(next);
    onValueChange?.(next);
  };
  return (
    <TabsContext.Provider value={{ id, value: current, select }}>
      <div data-slot="tabs" className={cn("lm-tabs", className)} {...props} />
    </TabsContext.Provider>
  );
}

// ← → Home End 로 탭을 옮기면 바로 고른다 (WAI-ARIA 탭, 자동 선택)
export function TabsList({ className, onKeyDown, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="tablist"
      data-slot="tabs-list"
      className={cn("lm-tabs__list", className)}
      {...props}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        const tabs = [...e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)')];
        const at = tabs.indexOf(document.activeElement as HTMLButtonElement);
        const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (at < 0 || to === undefined) return;
        e.preventDefault();
        const tab = tabs[(to + tabs.length) % tabs.length];
        tab.focus();
        tab.click();
      }}
    />
  );
}

export function TabsTrigger({ className, value, onClick, ...props }: React.ComponentProps<"button"> & { value: string }) {
  const tabs = useTabs();
  const selected = tabs.value === value;
  return (
    <button
      type="button"
      role="tab"
      id={`${tabs.id}-tab-${value}`}
      aria-controls={`${tabs.id}-panel-${value}`}
      aria-selected={selected}
      tabIndex={selected || !tabs.value ? 0 : -1}
      data-state={selected ? "active" : "inactive"}
      data-slot="tabs-trigger"
      className={cn("lm-tabs__trigger", className)}
      {...props}
      onClick={(e) => {
        onClick?.(e);
        tabs.select(value);
      }}
    />
  );
}

export function TabsContent({ className, value, ...props }: React.ComponentProps<"div"> & { value: string }) {
  const tabs = useTabs();
  if (tabs.value !== value) return null;
  return (
    <div
      role="tabpanel"
      id={`${tabs.id}-panel-${value}`}
      aria-labelledby={`${tabs.id}-tab-${value}`}
      tabIndex={0}
      data-slot="tabs-content"
      className={cn("lm-tabs__content", className)}
      {...props}
    />
  );
}
