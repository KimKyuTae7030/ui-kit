import * as React from "react";

import { cn } from "@/lib/utils";

export function Badge({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"span"> & {
  variant?: "default" | "secondary" | "outline" | "destructive";
}) {
  return <span data-slot="badge" className={cn("lm-badge", `lm-badge--${variant}`, className)} {...props} />;
}
