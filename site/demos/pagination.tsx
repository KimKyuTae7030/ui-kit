import { useState } from "react";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

export const props = [
  { component: "PaginationLink", name: "isActive", type: "boolean", default: "false", description: "지금 쪽 — aria-current 가 붙고 테두리로 보입니다" },
  { component: "PaginationLink · Previous · Next", name: "...props", type: "a 속성", default: "", description: "href 나 onClick. 더 갈 곳이 없으면 aria-disabled" },
  { component: "PaginationPrevious · Next", name: "children", type: "ReactNode", default: '"이전" · "다음"', description: "버튼 글" },
];

/** 쪽 나누기 — 처음 · 끝과 지금 쪽 둘레만 보이고 나머지는 … 로 줄입니다. */
export function Pages() {
  const last = 12;
  const [page, setPage] = useState(3);
  const go = (n: number) => setPage(Math.min(Math.max(n, 1), last));
  const shown = [...new Set([1, page - 1, page, page + 1, last])].filter((n) => n >= 1 && n <= last);
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href="#"
            aria-disabled={page === 1}
            onClick={(e) => {
              e.preventDefault();
              go(page - 1);
            }}
          />
        </PaginationItem>
        {shown.map((n, i) => (
          <PaginationItem key={n}>
            {i > 0 && n - shown[i - 1] > 1 && <PaginationEllipsis />}
            <PaginationLink
              href="#"
              isActive={n === page}
              onClick={(e) => {
                e.preventDefault();
                go(n);
              }}
            >
              {n}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext
            href="#"
            aria-disabled={page === last}
            onClick={(e) => {
              e.preventDefault();
              go(page + 1);
            }}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
