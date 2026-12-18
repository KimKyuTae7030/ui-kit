import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { Kbd } from "@/components/ui/kbd";

export const props = [
  { component: "CommandItem", name: "value", type: "string", default: "", description: "찾을 글 — 없으면 children 의 글자" },
  { component: "CommandItem", name: "keywords", type: "string[]", default: "", description: "더 찾게 할 말 (영어 이름 등)" },
  { component: "CommandItem", name: "onSelect", type: "(value: string) => void", default: "", description: "Enter 나 누르기로 고를 때" },
  { component: "CommandGroup", name: "heading", type: "ReactNode", default: "", description: "묶음 제목. 맞는 항목이 없으면 묶음째 숨습니다" },
  { component: "CommandEmpty", name: "children", type: "ReactNode", default: "", description: "맞는 것이 하나도 없을 때만 보입니다" },
  { component: "CommandDialog", name: "open · onOpenChange", type: "", default: "", description: "대화상자로 띄울 때 — 열 때마다 찾던 글이 비워집니다" },
];

/** 찾아서 실행 — 입력하면 거르고, ↑ ↓ 로 옮기고, Enter 로 고릅니다. 포커스는 입력 칸에 그대로 있습니다. */
export function Palette() {
  return (
    <Command>
      <CommandInput placeholder="컴포넌트 · 동작 찾기" aria-label="찾기" />
      <CommandList>
        <CommandEmpty>맞는 것이 없습니다</CommandEmpty>
        <CommandGroup heading="컴포넌트">
          <CommandItem keywords={["switch"]}>스위치</CommandItem>
          <CommandItem keywords={["select"]}>선택</CommandItem>
          <CommandItem keywords={["dialog"]}>대화상자</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="동작">
          <CommandItem>
            어두운 화면으로
            <CommandShortcut>⌘D</CommandShortcut>
          </CommandItem>
          <CommandItem>
            링크 복사
            <CommandShortcut>⌘C</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}

/** ⌘K 팔레트 — CommandDialog 로 띄웁니다. 고르면 닫습니다. */
export function Shortcut() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        명령 팔레트 열기 <Kbd>⌘K</Kbd>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="무엇을 할까요?" aria-label="명령 찾기" />
        <CommandList>
          <CommandEmpty>맞는 것이 없습니다</CommandEmpty>
          <CommandGroup heading="작업">
            <CommandItem onSelect={() => setOpen(false)}>새 작업 만들기</CommandItem>
            <CommandItem onSelect={() => setOpen(false)}>팀원 초대</CommandItem>
            <CommandItem onSelect={() => setOpen(false)}>이번 주 작업 보기</CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
