import * as React from "react";

import { cn } from "@/lib/utils";

export function Avatar({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="avatar" className={cn("lm-avatar", className)} {...props} />;
}

// 그림이 AvatarFallback 위를 덮고, 못 불러오면 숨어서 Fallback 이 보인다 — 상태 없이
export function AvatarImage({ className, onError, ...props }: React.ComponentProps<"img">) {
  return (
    <img
      data-slot="avatar-image"
      className={cn("lm-avatar__image", className)}
      {...props}
      onError={(e) => {
        e.currentTarget.hidden = true;
        onError?.(e);
      }}
    />
  );
}

export function AvatarFallback({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="avatar-fallback" className={className} {...props} />;
}
