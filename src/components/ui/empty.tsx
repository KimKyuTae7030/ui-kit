import * as React from "react";

import { cn } from "@/lib/utils";

// 비어 있는 자리 — 무엇이 비었는지와 채우는 행동을 함께 보인다
export function Empty({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty" className={cn("lm-empty", className)} {...props} />;
}

export function EmptyHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty-header" className={cn("lm-empty__header", className)} {...props} />;
}

export function EmptyMedia({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty-media" className={cn("lm-empty__media", className)} {...props} />;
}

export function EmptyTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty-title" className={cn("lm-empty__title", className)} {...props} />;
}

export function EmptyDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="empty-description" className={cn("lm-empty__description", className)} {...props} />;
}

export function EmptyContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty-content" className={cn("lm-empty__content", className)} {...props} />;
}
