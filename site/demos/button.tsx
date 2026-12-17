import { Button } from "@/components/ui/button";

export const props = [
  { name: "variant", type: '"default" | "secondary" | "outline" | "ghost" | "destructive" | "link"', default: '"default"', description: "모양" },
  { name: "size", type: '"default" | "sm" | "lg" | "icon"', default: '"default"', description: "크기. icon 은 정사각형 — aria-label 을 함께 줍니다" },
  { name: "...props", type: "button 속성", default: "", description: "type · disabled · onClick 등 그대로" },
];

/** 모양 — 강조(default)는 한 화면에 하나만 둡니다. 나머지 동작은 외곽선 · 고스트로, 되돌릴 수 없는 동작은 위험(destructive)으로 씁니다. */
export function Variants() {
  return (
    <>
      <Button>저장</Button>
      <Button variant="secondary">보조</Button>
      <Button variant="outline">외곽선</Button>
      <Button variant="ghost">고스트</Button>
      <Button variant="destructive">삭제</Button>
      <Button variant="link">링크</Button>
    </>
  );
}

/** 크기 — 표 · 도구 막대처럼 촘촘한 곳은 sm, 첫 화면 행동 유도는 lg. 아이콘만 있는 단추는 icon 에 aria-label 을 함께 줍니다. */
export function Sizes() {
  return (
    <>
      <Button size="sm">작게</Button>
      <Button>기본</Button>
      <Button size="lg">크게</Button>
      <Button size="icon" aria-label="더하기">
        +
      </Button>
    </>
  );
}

/** 상태 — disabled 면 누를 수 없고 흐려집니다. 왜 막혔는지는 옆 글로 알려 주세요. */
export function States() {
  return (
    <>
      <Button disabled>비활성</Button>
      <Button variant="outline" disabled>
        비활성 외곽선
      </Button>
    </>
  );
}
