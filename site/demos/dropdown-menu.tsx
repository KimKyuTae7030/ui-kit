import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const props = [
  { component: "DropdownMenu", name: "open · onOpenChange · inline", type: "", default: "", description: "Popover 와 같습니다" },
  { component: "DropdownMenuContent", name: "align · side", type: "", default: '"start" · "bottom"', description: "Popover 와 같습니다" },
  { component: "DropdownMenuItem", name: "onSelect", type: "(event) => void", default: "", description: "고를 때. event.preventDefault() 하면 닫히지 않습니다" },
  { component: "DropdownMenuItem", name: "variant", type: '"default" | "destructive"', default: '"default"', description: "지우기 같은 동작은 destructive" },
  { component: "DropdownMenuShortcut", name: "children", type: "ReactNode", default: "", description: "단축키 글자 — 오른쪽 끝에 붙습니다" },
];

/** 동작 모음 — 열리면 첫 항목에 포커스가 가고 ↑ ↓ 로 옮깁니다. 지우는 동작은 선 아래 맨 끝에 둡니다. */
export function Share() {
  return (
    <DropdownMenu inline>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">공유</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>
          링크 복사
          <DropdownMenuShortcut>⌘C</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>팀에 보내기</DropdownMenuItem>
        <DropdownMenuItem disabled>메일로 보내기</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">공유 끊기</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** 더 보기 버튼 — 아이콘 버튼에는 aria-label 을 두고, 메뉴는 버튼 오른쪽 끝에 맞춥니다(align="end"). */
export function More() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" aria-label="작업 더 보기">
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <circle cx="3.5" cy="8" r="1.25" />
            <circle cx="8" cy="8" r="1.25" />
            <circle cx="12.5" cy="8" r="1.25" />
          </svg>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>로그인 화면 다듬기</DropdownMenuLabel>
        <DropdownMenuItem>이름 바꾸기</DropdownMenuItem>
        <DropdownMenuItem>복제</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">삭제</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
