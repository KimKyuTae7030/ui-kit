import * as React from "react";

import { DialogClose, ModalDialog } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

// 되돌릴 수 없는 동작을 한 번 더 묻는다 — 배경을 눌러도 닫히지 않고, 처음 포커스는 취소에 있다. 키트 대화상자(<dialog>) 위에 지었다
export {
  Dialog as AlertDialog,
  DialogDescription as AlertDialogDescription,
  DialogFooter as AlertDialogFooter,
  DialogHeader as AlertDialogHeader,
  DialogTitle as AlertDialogTitle,
  DialogTrigger as AlertDialogTrigger,
} from "@/components/ui/dialog";

export function AlertDialogContent(props: React.ComponentProps<"dialog">) {
  return <ModalDialog role="alertdialog" dismissible={false} data-slot="alert-dialog-content" {...props} />;
}

// 동작 버튼 — 버튼 이름은 동작 그대로 (“삭제”). 되돌릴 수 없으면 variant="destructive"
export function AlertDialogAction({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"button"> & { variant?: "default" | "destructive" }) {
  return <DialogClose data-slot="alert-dialog-action" className={cn("lm-btn", `lm-btn--${variant}`, className)} {...props} />;
}

export function AlertDialogCancel({ className, ...props }: React.ComponentProps<"button">) {
  return <DialogClose autoFocus data-slot="alert-dialog-cancel" className={cn("lm-btn lm-btn--outline", className)} {...props} />;
}
