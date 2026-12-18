import * as React from "react";

import { cn } from "@/lib/utils";

// 여러 쪽으로 나눈 목록 사이를 옮긴다 — 지금 쪽은 aria-current. props 는 shadcn Pagination 과 같다
export function Pagination({ className, "aria-label": label = "쪽 이동", ...props }: React.ComponentProps<"nav">) {
  return <nav aria-label={label} data-slot="pagination" className={cn("lm-pagination", className)} {...props} />;
}

export function PaginationContent({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="pagination-content" className={cn("lm-pagination__list", className)} {...props} />;
}

export function PaginationItem(props: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />;
}

export function PaginationLink({ className, isActive, ...props }: React.ComponentProps<"a"> & { isActive?: boolean }) {
  return (
    <a
      aria-current={isActive ? "page" : undefined}
      data-slot="pagination-link"
      className={cn("lm-btn", isActive ? "lm-btn--outline" : "lm-btn--ghost", "lm-btn--icon lm-pagination__link", className)}
      {...props}
    />
  );
}

export function PaginationPrevious({ className, children = "이전", ...props }: React.ComponentProps<"a">) {
  return (
    <a data-slot="pagination-previous" className={cn("lm-btn lm-btn--ghost lm-pagination__step", className)} {...props}>
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m10 4-4 4 4 4" />
      </svg>
      {children}
    </a>
  );
}

export function PaginationNext({ className, children = "다음", ...props }: React.ComponentProps<"a">) {
  return (
    <a data-slot="pagination-next" className={cn("lm-btn lm-btn--ghost lm-pagination__step", className)} {...props}>
      {children}
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m6 4 4 4-4 4" />
      </svg>
    </a>
  );
}

export function PaginationEllipsis({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span aria-hidden="true" data-slot="pagination-ellipsis" className={cn("lm-pagination__ellipsis", className)} {...props}>
      …
    </span>
  );
}
