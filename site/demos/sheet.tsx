import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";

export const props = [
  { component: "Sheet", name: "open · onOpenChange · defaultOpen", type: "", default: "", description: "Dialog 와 같습니다" },
  { component: "SheetContent", name: "side", type: '"right" | "left" | "bottom"', default: '"right"', description: "붙는 쪽. 아래는 휴대폰에서 씁니다" },
  { component: "SheetTrigger · SheetClose", name: "asChild", type: "boolean", default: "false", description: "자식(예: Button)에 여닫는 동작만 얹습니다" },
];

/** 옆에서 자세히 — 목록을 떠나지 않고 한 항목을 보고 고칩니다. 행동 버튼은 맨 아래에 붙습니다. */
export function Detail() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">작업 상세</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>로그인 화면 다듬기</SheetTitle>
          <SheetDescription>웹 앱 · 12월 18일 마감</SheetDescription>
        </SheetHeader>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="sheet-owner">담당</FieldLabel>
            <Input id="sheet-owner" defaultValue="김하늘" />
          </Field>
          <Field>
            <FieldLabel htmlFor="sheet-note">메모</FieldLabel>
            <Textarea id="sheet-note" defaultValue="버튼 둥글기를 토큰으로 바꾸기" />
          </Field>
        </FieldGroup>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="outline">취소</Button>
          </SheetClose>
          <SheetClose asChild>
            <Button>저장</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

/** 왼쪽 메뉴 — 좁은 화면에서 사이드 메뉴를 접어 두었다가 엽니다. */
export function Menu() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" aria-label="메뉴 열기">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            <path d="M2.5 4h11M2.5 8h11M2.5 12h11" />
          </svg>
        </Button>
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Lumen Tasks</SheetTitle>
          <SheetDescription>디자인 시스템 팀</SheetDescription>
        </SheetHeader>
        <nav style={{ display: "grid", gap: 2 }}>
          {["받은 작업", "프로젝트", "캘린더", "팀"].map((name) => (
            <SheetClose key={name} asChild>
              <Button variant="ghost" style={{ justifyContent: "flex-start" }}>
                {name}
              </Button>
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
