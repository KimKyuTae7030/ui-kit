import * as React from "react";

import { cn } from "@/lib/utils";

// 브라우저 체크박스 그대로 — 폼 제출 · 키보드가 따로 짜지 않아도 된다. onCheckedChange 는 shadcn 과 같은 이름
export function Checkbox({
  className,
  onChange,
  onCheckedChange,
  ...props
}: Omit<React.ComponentProps<"input">, "type"> & { onCheckedChange?: (checked: boolean) => void }) {
  return (
    <input
      type="checkbox"
      data-slot="checkbox"
      className={cn("lm-checkbox", className)}
      {...props}
      onChange={(e) => {
        onChange?.(e);
        onCheckedChange?.(e.target.checked);
      }}
    />
  );
}
