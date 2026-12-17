import { Badge } from "@/components/ui/badge";

export const props = [
  { name: "variant", type: '"default" | "secondary" | "outline" | "destructive"', default: '"default"', description: "모양" },
  { name: "...props", type: "span 속성", default: "", description: "그대로" },
];

/** 모양 — 상태를 색으로만 말하지 말고 글자로도 적습니다 — 진행 중 · 완료 · 지연. */
export function Variants() {
  return (
    <>
      <Badge>진행 중</Badge>
      <Badge variant="secondary">초안</Badge>
      <Badge variant="outline">보관</Badge>
      <Badge variant="destructive">지연</Badge>
    </>
  );
}
