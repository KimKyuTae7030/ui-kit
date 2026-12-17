import * as React from "react";

import { cn } from "@/lib/utils";

// 마우스를 올리거나 키보드로 들어오면 CSS 만으로 뜬다. 내용은 aria-describedby 로 읽힌다
const TooltipId = React.createContext("");

// shadcn 과 같은 짜임을 위해 둔다 — 하는 일은 없다
export function TooltipProvider({ children }: { children: React.ReactNode; delayDuration?: number }) {
  return <>{children}</>;
}

export function Tooltip({ open, children }: { open?: boolean; children: React.ReactNode }) {
  const id = React.useId();
  return (
    <TooltipId.Provider value={id}>
      <span data-slot="tooltip" data-open={open || undefined} className="lm-tooltip">
        {children}
      </span>
    </TooltipId.Provider>
  );
}

export function TooltipTrigger({ asChild, children, ...props }: React.ComponentProps<"button"> & { asChild?: boolean }) {
  const id = React.useContext(TooltipId);
  if (asChild && React.isValidElement<React.ComponentProps<"button">>(children)) {
    return React.cloneElement(children, { ...props, "aria-describedby": id });
  }
  return (
    <button type="button" aria-describedby={id} data-slot="tooltip-trigger" {...props}>
      {children}
    </button>
  );
}

export function TooltipContent({
  className,
  side = "top",
  ...props
}: React.ComponentProps<"span"> & { side?: "top" | "bottom" }) {
  const id = React.useContext(TooltipId);
  return <span role="tooltip" id={id} data-side={side} data-slot="tooltip-content" className={cn("lm-tooltip__content", className)} {...props} />;
}
