import * as React from "react";

import { cn } from "@/lib/utils";

// props 는 shadcn Button 과 같고(asChild 제외), 모양은 lumen.css 의 .lm-btn 이 정한다.
// 그래서 shadcn 으로 만든 기존 화면은 import 만 바뀌고 코드는 그대로다.
export function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: React.ComponentProps<"button"> & {
  variant?: "default" | "secondary" | "outline" | "ghost" | "destructive" | "link";
  size?: "default" | "sm" | "lg" | "icon";
}) {
  return (
    <button
      data-slot="button"
      className={cn("lm-btn", `lm-btn--${variant}`, `lm-btn--${size}`, className)}
      {...props}
    />
  );
}
