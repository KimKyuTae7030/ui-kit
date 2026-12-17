import * as React from "react";

import { cn } from "@/lib/utils";

// 브라우저 range 그대로. 값은 shadcn 과 같이 배열([값])로 주고받는다 — 손잡이는 하나
export function Slider({
  className,
  style,
  value,
  defaultValue = [0],
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  ...props
}: Omit<React.ComponentProps<"input">, "type" | "value" | "defaultValue" | "onChange" | "min" | "max" | "step"> & {
  value?: number[];
  defaultValue?: number[];
  onValueChange?: (value: number[]) => void;
  min?: number;
  max?: number;
  step?: number;
}) {
  const [own, setOwn] = React.useState(defaultValue[0]);
  const current = value?.[0] ?? own;
  const fill = `${((current - min) / (max - min)) * 100}%`;
  return (
    <input
      type="range"
      data-slot="slider"
      className={cn("lm-slider", className)}
      min={min}
      max={max}
      step={step}
      value={current}
      style={{ ...style, "--lm-slider-fill": fill } as React.CSSProperties}
      onChange={(e) => {
        const next = Number(e.target.value);
        if (value === undefined) setOwn(next);
        onValueChange?.([next]);
      }}
      {...props}
    />
  );
}
