import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Toolbar, ToolbarSeparator } from "@/components/ui/toolbar";

export const props = [
  { component: "Toolbar", name: "aria-label", type: "string", default: "", description: "무슨 도구인지 — 꼭 줍니다" },
  { component: "Toolbar", name: "...props", type: "div 속성", default: "", description: "안의 Button 사이를 ← → Home End 로 옮깁니다" },
  { component: "ToolbarSeparator", name: "", type: "", default: "", description: "묶음 사이의 세로 선" },
];

/** 글 서식 — 탭으로는 한 번만 들어오고 안에서는 ← → 로 옮깁니다. 켜고 끄는 버튼은 aria-pressed. */
export function Format() {
  const [on, setOn] = useState(["bold"]);
  const toggle = (key: string) => setOn(on.includes(key) ? on.filter((k) => k !== key) : [...on, key]);
  return (
    <Toolbar aria-label="글 서식">
      <Button variant="ghost" size="icon" aria-label="굵게" aria-pressed={on.includes("bold")} onClick={() => toggle("bold")}>
        <b>B</b>
      </Button>
      <Button variant="ghost" size="icon" aria-label="기울임" aria-pressed={on.includes("italic")} onClick={() => toggle("italic")}>
        <i>I</i>
      </Button>
      <Button variant="ghost" size="icon" aria-label="밑줄" aria-pressed={on.includes("underline")} onClick={() => toggle("underline")}>
        <u>U</u>
      </Button>
      <ToolbarSeparator />
      <Button variant="ghost" size="sm">
        링크
      </Button>
      <Button variant="ghost" size="sm">
        표
      </Button>
      <ToolbarSeparator />
      <Button variant="ghost" size="sm">
        되돌리기
      </Button>
    </Toolbar>
  );
}
