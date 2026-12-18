import * as React from "react";

import { cn } from "@/lib/utils";

// 관련된 버튼 묶음 — 탭으로는 한 번만 들어오고, 안에서는 ← → Home End 로 옮긴다(WAI-ARIA toolbar). 버튼은 키트 Button
const ITEM = "button:not(:disabled)";

export function Toolbar({ className, onKeyDown, onFocus, ...props }: React.ComponentProps<"div">) {
  const ref = React.useRef<HTMLDivElement>(null);
  // 탭으로 들어올 자리 하나만 남긴다 — 마지막으로 머문 버튼
  const keep = (current?: Element | null) => {
    const items = [...ref.current!.querySelectorAll<HTMLElement>(ITEM)];
    const at = Math.max(items.indexOf(current as HTMLElement), 0);
    items.forEach((item, i) => (item.tabIndex = i === at ? 0 : -1));
  };
  React.useEffect(() => keep(), []);
  return (
    <div
      ref={ref}
      role="toolbar"
      aria-orientation="horizontal"
      data-slot="toolbar"
      className={cn("lm-toolbar", className)}
      onFocus={(e) => {
        onFocus?.(e);
        keep(e.target);
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        const items = [...e.currentTarget.querySelectorAll<HTMLElement>(ITEM)];
        const at = items.indexOf(document.activeElement as HTMLElement);
        const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: items.length - 1 }[e.key];
        if (at < 0 || to === undefined) return;
        e.preventDefault();
        items[(to + items.length) % items.length].focus();
      }}
      {...props}
    />
  );
}

export function ToolbarSeparator({ className, ...props }: React.ComponentProps<"div">) {
  return <div role="separator" aria-orientation="vertical" data-slot="toolbar-separator" className={cn("lm-toolbar__separator", className)} {...props} />;
}
