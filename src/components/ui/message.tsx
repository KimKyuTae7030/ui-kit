import * as React from "react";

import { cn } from "@/lib/utils";

// AI와 주고받는 대화 — 보낸 사람(from)에 따라 자리와 모양이 갈린다. 사람 말은 오른쪽 옅은 면, AI 답은 왼쪽 면 없이.
// MessageList 는 role="log" 라서 새로 붙은 메시지를 화면 읽기 프로그램이 읽어 준다
export function MessageList({ className, ...props }: React.ComponentProps<"div">) {
  return <div role="log" aria-live="polite" data-slot="message-list" className={cn("lm-message-list", className)} {...props} />;
}

export function Message({ from = "assistant", className, ...props }: React.ComponentProps<"div"> & { from?: "user" | "assistant" }) {
  return <div data-from={from} data-slot="message" className={cn("lm-message", className)} {...props} />;
}

export function MessageContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="message-content" className={cn("lm-message__content", className)} {...props} />;
}

// 답을 쓰는 동안 — 점 세 개는 움직임 줄이기 설정을 따른다
export function MessageLoading({ className, children = "작업 중", ...props }: React.ComponentProps<"div">) {
  return (
    <div role="status" data-slot="message-loading" className={cn("lm-message__loading", className)} {...props}>
      <span className="lm-message__dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      {children}
    </div>
  );
}
