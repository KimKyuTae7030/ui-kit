import * as React from "react";

import { cn } from "@/lib/utils";

// 페이지 맨 위 — 제목(h1) · 설명 · 페이지 단위 동작. 경로(Breadcrumb)는 그 위, 탭은 그 아래에 둔다
export function PageHeader({ className, ...props }: React.ComponentProps<"header">) {
  return <header data-slot="page-header" className={cn("lm-page-header", className)} {...props} />;
}

export function PageHeaderHeading({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="page-header-heading" className={cn("lm-page-header__heading", className)} {...props} />;
}

export function PageHeaderTitle({ className, ...props }: React.ComponentProps<"h1">) {
  return <h1 data-slot="page-header-title" className={cn("lm-page-header__title", className)} {...props} />;
}

export function PageHeaderDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="page-header-description" className={cn("lm-page-header__description", className)} {...props} />;
}

// 강조 버튼은 하나 — 나머지는 outline · ghost, 셋이 넘으면 DropdownMenu 로
export function PageHeaderActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="page-header-actions" className={cn("lm-page-header__actions", className)} {...props} />;
}
