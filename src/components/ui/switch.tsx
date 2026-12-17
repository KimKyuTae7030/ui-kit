import * as React from "react";

import { cn } from "@/lib/utils";

// 브라우저 체크박스에 role="switch" — 화면 읽기 프로그램은 '켬 · 끔'으로 읽는다
export function Switch({
  className,
  onChange,
  onCheckedChange,
  ...props
}: Omit<React.ComponentProps<"input">, "type"> & { onCheckedChange?: (checked: boolean) => void }) {
  return (
    <input
      type="checkbox"
      role="switch"
      data-slot="switch"
      className={cn("lm-switch", className)}
      {...props}
      onChange={(e) => {
        onChange?.(e);
        onCheckedChange?.(e.target.checked);
      }}
    />
  );
}
