import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export const props = [
  { component: "Popover", name: "open · onOpenChange", type: "boolean · (open: boolean) => void", default: "", description: "바깥에서 열고 닫을 때" },
  { component: "Popover", name: "defaultOpen", type: "boolean", default: "false", description: "처음에 열어 둘 때" },
  { component: "Popover", name: "inline", type: "boolean", default: "false", description: "문서 · 안내용 — 떠 있지 않고 버튼 아래에 펼쳐 둡니다" },
  { component: "PopoverTrigger", name: "asChild", type: "boolean", default: "false", description: "자식(예: Button)에 여는 동작만 얹습니다" },
  { component: "PopoverContent", name: "align", type: '"start" | "center" | "end"', default: '"start"', description: "버튼의 어느 끝에 맞출지" },
  { component: "PopoverContent", name: "side", type: '"bottom" | "top"', default: '"bottom"', description: "뜨는 쪽. 자리가 모자라면 반대쪽으로 뒤집힙니다" },
];

/** 짧은 설정 — 화면을 옮기지 않고 버튼 옆에서 고칩니다. 바깥을 누르거나 Esc 를 누르면 닫힙니다. */
export function Columns() {
  return (
    <Popover inline>
      <PopoverTrigger asChild>
        <Button variant="outline">표시할 열</Button>
      </PopoverTrigger>
      <PopoverContent>
        <div style={{ display: "grid", gap: 10 }}>
          <Label>
            <Checkbox defaultChecked />
            프로젝트
          </Label>
          <Label>
            <Checkbox defaultChecked />
            담당
          </Label>
          <Label>
            <Checkbox />
            마감
          </Label>
          <Label>
            <Checkbox defaultChecked />
            상태
          </Label>
        </div>
      </PopoverContent>
    </Popover>
  );
}

/** 바깥에서 닫기 — open 을 상태로 들고 있으면 저장한 뒤 닫을 수 있습니다. */
export function Due() {
  const [open, setOpen] = useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline">마감 바꾸기</Button>
      </PopoverTrigger>
      <PopoverContent>
        <div style={{ display: "grid", gap: 12, width: 220 }}>
          <div style={{ display: "grid", gap: 6 }}>
            <Label htmlFor="due">마감</Label>
            <Input id="due" type="date" defaultValue="2026-12-18" />
          </div>
          <Button size="sm" onClick={() => setOpen(false)}>
            저장
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
