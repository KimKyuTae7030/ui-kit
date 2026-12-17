import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const props = [
  { component: "Dialog", name: "open · onOpenChange", type: "boolean · (open: boolean) => void", default: "", description: "바깥에서 열고 닫을 때" },
  { component: "Dialog", name: "defaultOpen", type: "boolean", default: "false", description: "처음에 열어 둘 때" },
  { component: "DialogTrigger", name: "asChild", type: "boolean", default: "false", description: "자식(예: Button)에 여는 동작만 얹습니다" },
  { component: "DialogClose", name: "asChild", type: "boolean", default: "false", description: "자식에 닫는 동작만 얹습니다" },
  { component: "DialogContent", name: "...props", type: "dialog 속성", default: "", description: "Esc · 바깥 누르기로 닫힙니다. 제목 · 설명은 자동으로 연결됩니다" },
];

/** 되돌릴 수 없는 동작 확인 — 버튼 이름은 동작 그대로 씁니다. Esc 나 바깥을 누르면 닫힙니다. */
export function Confirm() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="destructive">프로젝트 삭제</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>프로젝트를 삭제할까요?</DialogTitle>
          <DialogDescription>문서 12개와 댓글이 함께 지워지고, 되돌릴 수 없습니다.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">취소</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant="destructive">삭제</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/** 입력 받기 — 짧은 입력 하나는 화면을 옮기지 않고 대화상자로 받습니다. */
export function Form() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">팀원 초대</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>팀원 초대</DialogTitle>
          <DialogDescription>초대 메일을 받은 사람은 이 프로젝트를 편집할 수 있습니다.</DialogDescription>
        </DialogHeader>
        <div style={{ display: "grid", gap: 6 }}>
          <Label htmlFor="invite-email">이메일</Label>
          <Input id="invite-email" placeholder="name@example.com" />
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ghost">취소</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>초대 보내기</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
