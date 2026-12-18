import * as React from "react";

import { cn } from "@/lib/utils";

// AI 답의 근거 — 본문에는 번호 칩(Citation), 아래에는 출처 목록(Sources). 칩은 그 출처로 가는 링크이고
// 화면 읽기 프로그램에는 "출처 1: 제목"으로 읽힌다. 목록 번호는 순서대로 매겨지니 칩의 index 와 순서를 맞춘다
export function Citation({ index, title, className, ...props }: React.ComponentProps<"a"> & { index: number; title: string }) {
  return (
    <a aria-label={`출처 ${index}: ${title}`} data-slot="citation" className={cn("lm-citation", className)} {...props}>
      {index}
    </a>
  );
}

export function Sources({ heading = "출처", className, children, ...props }: React.ComponentProps<"div"> & { heading?: string }) {
  const id = React.useId();
  return (
    <div data-slot="sources" className={cn("lm-sources", className)} {...props}>
      <p id={id} className="lm-sources__heading">
        {heading}
      </p>
      <ol aria-labelledby={id} className="lm-sources__list">
        {children}
      </ol>
    </div>
  );
}

export function SourcesItem({ href, title, className, children, ...props }: React.ComponentProps<"li"> & { href: string; title: string }) {
  return (
    <li data-slot="sources-item" className={cn("lm-sources__item", className)} {...props}>
      <a href={href}>{title}</a>
      {children && <span>{children}</span>}
    </li>
  );
}
