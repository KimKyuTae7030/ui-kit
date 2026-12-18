import * as React from "react";

import { cn } from "@/lib/utils";

// 입력 하나의 이름표 · 설명 · 오류를 한 칸에 묶는다 — props 는 shadcn Field 와 같다.
// 칸과 이름표는 id · htmlFor 로, 설명 · 오류는 칸의 aria-describedby 로 잇는다. 오류가 있으면 Field 에 data-invalid
export function Field({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<"div"> & { orientation?: "vertical" | "horizontal" }) {
  return <div role="group" data-orientation={orientation} data-slot="field" className={cn("lm-field", className)} {...props} />;
}

export function FieldLabel({ className, ...props }: React.ComponentProps<"label">) {
  return <label data-slot="field-label" className={cn("lm-field__label", className)} {...props} />;
}

export function FieldContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="field-content" className={cn("lm-field__content", className)} {...props} />;
}

export function FieldDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="field-description" className={cn("lm-field__description", className)} {...props} />;
}

export function FieldError({ className, ...props }: React.ComponentProps<"p">) {
  return <p role="alert" data-slot="field-error" className={cn("lm-field__error", className)} {...props} />;
}

export function FieldGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="field-group" className={cn("lm-field-group", className)} {...props} />;
}

export function FieldSet({ className, ...props }: React.ComponentProps<"fieldset">) {
  return <fieldset data-slot="field-set" className={cn("lm-field-set", className)} {...props} />;
}

export function FieldLegend({ className, ...props }: React.ComponentProps<"legend">) {
  return <legend data-slot="field-legend" className={cn("lm-field-set__legend", className)} {...props} />;
}
