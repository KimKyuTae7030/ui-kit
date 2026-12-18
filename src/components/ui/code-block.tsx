import * as React from "react";

import { cn } from "@/lib/utils";

// 복사할 코드 · 명령 — 제목 줄(파일 이름 · 언어)과 복사 버튼. 글자색 입히기(구문 강조)는 하지 않는다
export function CodeBlock({ code, title, className, ...props }: Omit<React.ComponentProps<"figure">, "children" | "title"> & { code: string; title?: React.ReactNode }) {
  const [copied, setCopied] = React.useState(false);
  const copy = () =>
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  return (
    <figure data-slot="code-block" className={cn("lm-code-block", className)} {...props}>
      <figcaption className="lm-code-block__bar">
        <span>{title}</span>
        <button type="button" className="lm-btn lm-btn--ghost lm-btn--sm" onClick={copy}>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={copied ? "M3.5 8.5 6.5 11.5 12.5 4.5" : "M5.5 5.5V3.5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-2M3.5 5.5h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1Z"} />
          </svg>
          {copied ? "복사했어요" : "복사"}
        </button>
      </figcaption>
      <pre className="lm-code-block__pre">
        <code>{code}</code>
      </pre>
    </figure>
  );
}
