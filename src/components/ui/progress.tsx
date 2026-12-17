import * as React from "react";

import { cn } from "@/lib/utils";

export function Progress({ className, value = 0, ...props }: React.ComponentProps<"div"> & { value?: number }) {
  const percent = Math.min(100, Math.max(0, value));
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      data-slot="progress"
      className={cn("lm-progress", className)}
      {...props}
    >
      <div className="lm-progress__bar" style={{ width: `${percent}%` }} />
    </div>
  );
}
