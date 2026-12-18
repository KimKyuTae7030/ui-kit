import * as React from "react";

import { cn } from "@/lib/utils";

// 숫자 하나와 그 변화 — 대시보드 맨 위. 변화는 색만이 아니라 화살표와 글(“지난주보다 3 늘었어요”)로도 말한다.
// 늘어난 게 늘 좋은 것은 아니니(지연 건수) 좋고 나쁨은 tone 으로 따로 준다 — 없으면 늘면 좋음 · 줄면 나쁨
export function Stat({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="stat" className={cn("lm-stat", className)} {...props} />;
}

export function StatLabel({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="stat-label" className={cn("lm-stat__label", className)} {...props} />;
}

export function StatValue({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="stat-value" className={cn("lm-stat__value", className)} {...props} />;
}

const ARROW = { up: "M8 12.5v-9M4 7.5l4-4 4 4", down: "M8 3.5v9M4 8.5l4 4 4-4", flat: "M3 8h10" };

export function StatChange({
  trend = "flat",
  tone,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { trend?: "up" | "down" | "flat"; tone?: "positive" | "negative" | "neutral" }) {
  const resolved = tone ?? { up: "positive", down: "negative", flat: "neutral" }[trend];
  return (
    <div data-trend={trend} data-tone={resolved} data-slot="stat-change" className={cn("lm-stat__change", className)} {...props}>
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={ARROW[trend]} />
      </svg>
      {children}
    </div>
  );
}
