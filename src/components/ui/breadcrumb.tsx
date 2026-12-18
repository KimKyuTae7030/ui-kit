import * as React from "react";

import { cn } from "@/lib/utils";

// 지금 위치까지의 길 — 마지막은 링크가 아니라 지금 페이지(aria-current). props 는 shadcn Breadcrumb 과 같다
export function Breadcrumb({ "aria-label": label = "현재 위치", ...props }: React.ComponentProps<"nav">) {
  return <nav aria-label={label} data-slot="breadcrumb" {...props} />;
}

export function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">) {
  return <ol data-slot="breadcrumb-list" className={cn("lm-breadcrumb", className)} {...props} />;
}

export function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">) {
  return <li data-slot="breadcrumb-item" className={cn("lm-breadcrumb__item", className)} {...props} />;
}

export function BreadcrumbLink({ className, ...props }: React.ComponentProps<"a">) {
  return <a data-slot="breadcrumb-link" className={cn("lm-breadcrumb__link", className)} {...props} />;
}

export function BreadcrumbPage({ className, ...props }: React.ComponentProps<"span">) {
  return <span aria-current="page" data-slot="breadcrumb-page" className={cn("lm-breadcrumb__page", className)} {...props} />;
}

export function BreadcrumbSeparator({ className, children, ...props }: React.ComponentProps<"li">) {
  return (
    <li role="presentation" aria-hidden="true" data-slot="breadcrumb-separator" className={cn("lm-breadcrumb__separator", className)} {...props}>
      {children ?? (
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 4 4 4-4 4" />
        </svg>
      )}
    </li>
  );
}

export function BreadcrumbEllipsis({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span role="presentation" data-slot="breadcrumb-ellipsis" className={cn("lm-breadcrumb__ellipsis", className)} {...props}>
      …<span className="lm-sr-only">더 보기</span>
    </span>
  );
}
