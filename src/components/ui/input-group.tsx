import * as React from "react";

import { cn } from "@/lib/utils";

// 입력 칸 앞뒤에 아이콘 · 단위 · 버튼을 붙인다 — 테두리와 포커스 표시는 묶음 전체에. props 는 shadcn InputGroup 과 같다
export function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div role="group" data-slot="input-group" className={cn("lm-input-group", className)} {...props} />;
}

export function InputGroupInput({ className, ...props }: React.ComponentProps<"input">) {
  return <input data-slot="input-group-control" className={cn("lm-input-group__input", className)} {...props} />;
}

// 붙인 것을 눌러도 칸으로 들어간다. 놓는 자리는 align (DOM 순서와 상관없이)
export function InputGroupAddon({
  className,
  align = "inline-start",
  onClick,
  ...props
}: React.ComponentProps<"div"> & { align?: "inline-start" | "inline-end" }) {
  return (
    <div
      data-align={align}
      data-slot="input-group-addon"
      className={cn("lm-input-group__addon", className)}
      onClick={(e) => {
        onClick?.(e);
        if ((e.target as HTMLElement).closest("button")) return;
        e.currentTarget.parentElement?.querySelector<HTMLInputElement>("input")?.focus();
      }}
      {...props}
    />
  );
}

export function InputGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="input-group-text" className={cn("lm-input-group__text", className)} {...props} />;
}

export function InputGroupButton({ className, ...props }: React.ComponentProps<"button">) {
  return <button type="button" data-slot="input-group-button" className={cn("lm-btn lm-btn--ghost lm-btn--sm lm-input-group__button", className)} {...props} />;
}
