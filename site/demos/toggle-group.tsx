import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export const props = [
  { component: "ToggleGroup", name: "type", type: '"single"', default: '"single"', description: "하나 고르기" },
  { component: "ToggleGroup", name: "defaultValue", type: "string", default: "", description: "처음 고른 값" },
  { component: "ToggleGroup", name: "value · onValueChange", type: "string · (value: string) => void", default: "", description: "바깥에서 정할 때" },
  { component: "ToggleGroupItem", name: "value", type: "string", default: "", description: "이 단추의 값" },
];

/** 보기 전환 — 같은 내용을 다른 모양으로 볼 때. ← → 로 옮깁니다. */
export function Views() {
  return (
    <ToggleGroup type="single" defaultValue="list" aria-label="보기">
      <ToggleGroupItem value="list">목록</ToggleGroupItem>
      <ToggleGroupItem value="board">보드</ToggleGroupItem>
      <ToggleGroupItem value="calendar">캘린더</ToggleGroupItem>
    </ToggleGroup>
  );
}
