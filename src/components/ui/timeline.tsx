import * as React from "react";

import { cn } from "@/lib/utils";

// 일이 일어난 순서 — 언제 · 무슨 일 · 내용. 최근 것을 위에 둔다. 시간은 <time dateTime> 으로 기계도 읽게
export function Timeline({ className, ...props }: React.ComponentProps<"ol">) {
  return <ol data-slot="timeline" className={cn("lm-timeline", className)} {...props} />;
}

export function TimelineItem({ className, ...props }: React.ComponentProps<"li">) {
  return <li data-slot="timeline-item" className={cn("lm-timeline__item", className)} {...props} />;
}

export function TimelineTime({ className, ...props }: React.ComponentProps<"time">) {
  return <time data-slot="timeline-time" className={cn("lm-timeline__time", className)} {...props} />;
}

export function TimelineTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="timeline-title" className={cn("lm-timeline__title", className)} {...props} />;
}

export function TimelineContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="timeline-content" className={cn("lm-timeline__content", className)} {...props} />;
}
