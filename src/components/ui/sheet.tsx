import * as React from "react";

import { ModalDialog } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

// 화면 옆에서 열리는 판 — 목록을 떠나지 않고 자세히 보거나 길게 입력한다. 키트 대화상자(<dialog>) 위에 지었다
export {
  Dialog as Sheet,
  DialogClose as SheetClose,
  DialogDescription as SheetDescription,
  DialogFooter as SheetFooter,
  DialogHeader as SheetHeader,
  DialogTitle as SheetTitle,
  DialogTrigger as SheetTrigger,
} from "@/components/ui/dialog";

export function SheetContent({
  className,
  side = "right",
  ...props
}: React.ComponentProps<"dialog"> & { side?: "right" | "left" | "bottom" }) {
  return <ModalDialog data-side={side} data-slot="sheet-content" dialogClassName="lm-sheet" className={cn("lm-sheet__panel", className)} {...props} />;
}
