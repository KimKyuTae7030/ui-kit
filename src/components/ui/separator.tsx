import * as React from "react";

import { cn } from "@/lib/utils";

// decorative(기본)면 화면 읽기 프로그램이 건너뛴다
export function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}: React.ComponentProps<"div"> & { orientation?: "horizontal" | "vertical"; decorative?: boolean }) {
  return (
    <div
      role={decorative ? "none" : "separator"}
      aria-orientation={decorative ? undefined : orientation}
      data-orientation={orientation}
      data-slot="separator"
      className={cn("lm-separator", className)}
      {...props}
    />
  );
}
