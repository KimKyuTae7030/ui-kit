import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

export const props = [
  { component: "AlertDialog", name: "open · onOpenChange · defaultOpen", type: "", default: "", description: "Dialog 와 같습니다" },
  { component: "AlertDialogContent", name: "...props", type: "dialog 속성", default: "", description: "role=alertdialog. 배경을 눌러도 닫히지 않고 Esc 로만 닫힙니다" },
  { component: "AlertDialogAction", name: "variant", type: '"default" | "destructive"', default: '"default"', description: "되돌릴 수 없는 동작은 destructive" },
  { component: "AlertDialogCancel", name: "children", type: "ReactNode", default: "", description: "처음 포커스가 여기 있습니다 — Enter 를 잘못 눌러도 지워지지 않게" },
];

/** 되돌릴 수 없는 동작 확인 — 버튼 이름은 동작 그대로 씁니다. 처음 포커스는 취소에 있습니다. */
export function Confirm() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">프로젝트 삭제</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>프로젝트를 삭제할까요?</AlertDialogTitle>
          <AlertDialogDescription>문서 12개와 댓글이 함께 지워지고, 되돌릴 수 없습니다.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>취소</AlertDialogCancel>
          <AlertDialogAction variant="destructive">삭제</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
