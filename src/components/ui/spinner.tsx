import * as React from "react";

import { cn } from "@/lib/utils";

// 진행률을 모르는 짧은 기다림 — 버튼 안 · 작은 자리. 내용이 들어올 자리는 Skeleton, 진행률을 알면 Progress
export function Spinner({ className, "aria-label": label = "불러오는 중", ...props }: React.ComponentProps<"svg">) {
  return (
    <svg role="status" aria-label={label} viewBox="0 0 16 16" fill="none" data-slot="spinner" className={cn("lm-spinner", className)} {...props}>
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.5" opacity="0.25" />
      <path d="M14.25 8A6.25 6.25 0 0 0 8 1.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
