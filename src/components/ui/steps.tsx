import * as React from "react";

import { cn } from "@/lib/utils";

// 몇 단계로 나눈 일의 지금 위치 — 끝난 단계 · 지금 단계(aria-current="step") · 남은 단계. current 는 0부터 센다
type Status = "complete" | "current" | "upcoming";
const StepContext = React.createContext<{ index: number; status: Status }>({ index: 0, status: "upcoming" });

export function Steps({
  current,
  orientation = "horizontal",
  className,
  children,
  ...props
}: React.ComponentProps<"ol"> & { current: number; orientation?: "horizontal" | "vertical" }) {
  return (
    <ol data-orientation={orientation} data-slot="steps" className={cn("lm-steps", className)} {...props}>
      {React.Children.toArray(children).map((child, index) => (
        <StepContext.Provider key={index} value={{ index, status: index < current ? "complete" : index === current ? "current" : "upcoming" }}>
          {child}
        </StepContext.Provider>
      ))}
    </ol>
  );
}

export function Step({ title, description, className, ...props }: Omit<React.ComponentProps<"li">, "title"> & { title: React.ReactNode; description?: React.ReactNode }) {
  const { index, status } = React.useContext(StepContext);
  return (
    <li data-status={status} aria-current={status === "current" ? "step" : undefined} data-slot="step" className={cn("lm-steps__item", className)} {...props}>
      <span className="lm-steps__marker" aria-hidden="true">
        {status === "complete" ? (
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
          </svg>
        ) : (
          index + 1
        )}
      </span>
      <span className="lm-steps__text">
        <span className="lm-steps__title">
          {title}
          {status === "complete" && <span className="lm-sr-only"> (끝남)</span>}
        </span>
        {description && <span className="lm-steps__description">{description}</span>}
      </span>
    </li>
  );
}
