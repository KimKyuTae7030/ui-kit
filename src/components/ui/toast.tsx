import * as React from "react";

import { cn } from "@/lib/utils";

// 잠깐 알리고 사라지는 결과 — 앱 맨 위에 <Toaster /> 를 한 번 두고, 어디서든 toast("…") 를 부른다 (sonner 와 같은 쓰임).
// Toaster 는 popover="manual" 이라 대화상자 위에도 뜬다. 읽기 프로그램에는 status(오류는 alert)로 읽힌다
type ToastOptions = {
  description?: React.ReactNode;
  action?: { label: string; onClick: () => void };
  /** 사라질 때까지 ms — 기본 4초 */
  duration?: number;
};
type ToastData = ToastOptions & { id: number; title: React.ReactNode; variant: "default" | "destructive" };

let toasts: ToastData[] = [];
let nextId = 1;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());

function show(title: React.ReactNode, variant: ToastData["variant"], options: ToastOptions = {}) {
  const id = nextId++;
  toasts = [...toasts, { id, title, variant, ...options }];
  emit();
  // ponytail: 올려 둔 동안 멈추지 않는다 — 긴 글이면 duration 을 늘린다
  setTimeout(() => toast.dismiss(id), options.duration ?? 4000);
  return id;
}

export const toast = Object.assign((title: React.ReactNode, options?: ToastOptions) => show(title, "default", options), {
  error: (title: React.ReactNode, options?: ToastOptions) => show(title, "destructive", options),
  dismiss: (id?: number) => {
    toasts = id === undefined ? [] : toasts.filter((t) => t.id !== id);
    emit();
  },
});

// 한 장의 모양 — Toaster 가 그리고, 문서에서는 이것만 따로 보인다
export function Toast({
  title,
  description,
  action,
  variant = "default",
  onClose,
  className,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: ToastOptions["action"];
  variant?: "default" | "destructive";
  onClose?: () => void;
  className?: string;
}) {
  return (
    <div role={variant === "destructive" ? "alert" : "status"} data-variant={variant} data-slot="toast" className={cn("lm-toast", className)}>
      <div className="lm-toast__text">
        <div className="lm-toast__title">{title}</div>
        {description && <div className="lm-toast__description">{description}</div>}
      </div>
      {action && (
        <button type="button" className="lm-btn lm-btn--outline lm-btn--sm" onClick={action.onClick}>
          {action.label}
        </button>
      )}
      {onClose && (
        <button type="button" className="lm-toast__close" aria-label="닫기" onClick={onClose}>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            <path d="m4 4 8 8M12 4l-8 8" />
          </svg>
        </button>
      )}
    </div>
  );
}

export function Toaster({ className }: { className?: string }) {
  const list = React.useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => toasts,
  );
  const ref = React.useRef<HTMLElement>(null);
  React.useEffect(() => {
    const el = ref.current!;
    if (list.length && !el.matches(":popover-open")) el.showPopover();
    if (!list.length && el.matches(":popover-open")) el.hidePopover();
  }, [list.length]);
  return (
    <section ref={ref} popover="manual" aria-label="알림" data-slot="toaster" className={cn("lm-toaster", className)}>
      {list.map((t) => (
        <Toast
          key={t.id}
          title={t.title}
          description={t.description}
          variant={t.variant}
          action={t.action && { label: t.action.label, onClick: () => (t.action!.onClick(), toast.dismiss(t.id)) }}
          onClose={() => toast.dismiss(t.id)}
        />
      ))}
    </section>
  );
}
