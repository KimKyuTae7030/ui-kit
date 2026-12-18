import * as React from "react";

import { cn } from "@/lib/utils";

// 브라우저 <dialog> 그대로 — 포커스 가두기 · Esc 닫기 · 배경 막기를 브라우저가 한다
const DialogContext = React.createContext<{ open: boolean; setOpen: (open: boolean) => void; id: string } | null>(null);

export function useDialog() {
  const dialog = React.useContext(DialogContext);
  if (!dialog) throw new Error("Dialog 부품은 Dialog 안에서 씁니다");
  return dialog;
}

// asChild 면 자식(예: Button)에 동작만 얹는다 — shadcn 과 같은 쓰임
function Pressable({ asChild, children, onClick, ...props }: React.ComponentProps<"button"> & { asChild?: boolean }) {
  if (asChild && React.isValidElement<React.ComponentProps<"button">>(children)) {
    return React.cloneElement(children, {
      ...props,
      onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
        children.props.onClick?.(e);
        onClick?.(e);
      },
    });
  }
  return (
    <button type="button" {...props} onClick={onClick}>
      {children}
    </button>
  );
}

export function Dialog({
  open,
  defaultOpen = false,
  onOpenChange,
  children,
}: {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}) {
  const id = React.useId();
  const [own, setOwn] = React.useState(defaultOpen);
  const setOpen = (next: boolean) => {
    if (open === undefined) setOwn(next);
    onOpenChange?.(next);
  };
  return <DialogContext.Provider value={{ open: open ?? own, setOpen, id }}>{children}</DialogContext.Provider>;
}

export function DialogTrigger({ onClick, ...props }: React.ComponentProps<"button"> & { asChild?: boolean }) {
  const dialog = useDialog();
  return (
    <Pressable
      aria-haspopup="dialog"
      data-slot="dialog-trigger"
      {...props}
      onClick={(e) => {
        onClick?.(e);
        dialog.setOpen(true);
      }}
    />
  );
}

export function DialogClose({ onClick, ...props }: React.ComponentProps<"button"> & { asChild?: boolean }) {
  const dialog = useDialog();
  return (
    <Pressable
      data-slot="dialog-close"
      {...props}
      onClick={(e) => {
        onClick?.(e);
        dialog.setOpen(false);
      }}
    />
  );
}

// 시트 · 확인 대화상자도 이 위에 짓는다 — dialogClassName 은 바깥(<dialog>), className 은 안쪽 패널
export function ModalDialog({
  className,
  dialogClassName,
  dismissible = true,
  children,
  ...props
}: React.ComponentProps<"dialog"> & {
  dialogClassName?: string;
  /** 바깥(배경)을 눌러 닫을지 — 확인 대화상자는 false */
  dismissible?: boolean;
}) {
  const dialog = useDialog();
  const ref = React.useRef<HTMLDialogElement>(null);
  React.useEffect(() => {
    const el = ref.current!;
    if (dialog.open && !el.open) el.showModal();
    if (!dialog.open && el.open) el.close();
  }, [dialog.open]);
  return (
    <dialog
      ref={ref}
      aria-labelledby={`${dialog.id}-title`}
      aria-describedby={`${dialog.id}-description`}
      className={cn("lm-dialog", dialogClassName)}
      onClose={() => dialog.setOpen(false)}
      // 배경(dialog 자신)을 누르면 닫는다 — 안쪽 패널을 누른 것은 target 이 패널
      onClick={(e) => dismissible && e.target === e.currentTarget && dialog.setOpen(false)}
      {...props}
    >
      <div className={cn("lm-dialog__panel", className)}>{children}</div>
    </dialog>
  );
}

export function DialogContent(props: React.ComponentProps<"dialog">) {
  return <ModalDialog data-slot="dialog-content" {...props} />;
}

export function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="dialog-header" className={cn("lm-dialog__header", className)} {...props} />;
}

export function DialogTitle({ className, ...props }: React.ComponentProps<"h2">) {
  const dialog = useDialog();
  return <h2 id={`${dialog.id}-title`} data-slot="dialog-title" className={cn("lm-dialog__title", className)} {...props} />;
}

export function DialogDescription({ className, ...props }: React.ComponentProps<"p">) {
  const dialog = useDialog();
  return (
    <p
      id={`${dialog.id}-description`}
      data-slot="dialog-description"
      className={cn("lm-dialog__description", className)}
      {...props}
    />
  );
}

export function DialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="dialog-footer" className={cn("lm-dialog__footer", className)} {...props} />;
}
