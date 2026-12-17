import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const props = [
  { name: "aria-invalid", type: "boolean", default: "", description: "true 면 오류 테두리" },
  { name: "...props", type: "input 속성", default: "", description: "type · placeholder · value · onChange 등 그대로" },
];

/** 기본 — placeholder 는 예시만 적고, 칸 이름은 Label 로 따로 둡니다. */
export function Basic() {
  return <Input placeholder="이메일" style={{ width: 280 }} />;
}

/** 이름표와 함께 — Label 의 htmlFor 와 Input 의 id 를 맞추면 이름표를 눌러도 칸으로 갑니다. */
export function WithLabel() {
  return (
    <div style={{ display: "grid", gap: 6, width: 280 }}>
      <Label htmlFor="project-name">프로젝트 이름</Label>
      <Input id="project-name" defaultValue="새 디자인 시스템" />
    </div>
  );
}

/** 상태 — aria-invalid="true" 면 오류 테두리가 됩니다. 오류 문구는 칸 아래에 둡니다. */
export function States() {
  return (
    <div style={{ display: "grid", gap: 8, width: 280 }}>
      <Input defaultValue="잘못된 값" aria-invalid="true" />
      <Input placeholder="비활성" disabled />
    </div>
  );
}
