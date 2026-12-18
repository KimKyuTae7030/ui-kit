import { Combobox } from "@/components/ui/combobox";
import { Label } from "@/components/ui/label";

export const props = [
  { name: "items", type: "{ value, label, description?, disabled? }[]", default: "", description: "고를 것들. label 과 description 으로 찾습니다" },
  { name: "value · onValueChange", type: "string · (value: string) => void", default: "", description: "바깥에서 정할 때" },
  { name: "defaultValue", type: "string", default: '""', description: "처음 값" },
  { name: "emptyText", type: "string", default: '"맞는 항목이 없습니다"', description: "거른 결과가 없을 때" },
  { name: "inline", type: "boolean", default: "false", description: "문서 · 안내용 — 목록을 펼쳐 둡니다" },
  { name: "...props", type: "input 속성", default: "", description: "id · placeholder · aria-label 등은 입력 칸에" },
];

const PEOPLE = [
  { value: "haneul", label: "김하늘", description: "디자인" },
  { value: "minjun", label: "이민준", description: "프론트엔드" },
  { value: "seoyeon", label: "박서연", description: "백엔드" },
  { value: "jiwoo", label: "최지우", description: "기획" },
  { value: "doyun", label: "박도윤", description: "프론트엔드" },
];

/** 찾아서 고르기 — 이름이나 팀을 입력하면 거릅니다. ↑ ↓ 로 옮기고 Enter 로 고릅니다. */
export function People() {
  return <Combobox items={PEOPLE} inline placeholder="이름 · 팀으로 찾기" aria-label="사람 찾기" />;
}

/** 이름표와 함께 — id 는 입력 칸에 붙습니다. 고르지 않고 나가면 고른 값으로 되돌아갑니다. */
export function Assignee() {
  return (
    <div style={{ display: "grid", gap: 6 }}>
      <Label htmlFor="assignee">담당자</Label>
      <Combobox id="assignee" items={PEOPLE} defaultValue="minjun" placeholder="이름으로 찾기" />
    </div>
  );
}
