import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const props = [
  { name: "htmlFor", type: "string", default: "", description: "연결할 칸의 id — 이름표를 누르면 그 칸으로 갑니다" },
  { name: "...props", type: "label 속성", default: "", description: "그대로" },
];

/** 칸 위 · 칸 옆 — 입력 칸은 위에, 체크박스 · 스위치는 감싸서 옆에 둡니다. */
export function Placement() {
  return (
    <div style={{ display: "grid", gap: 16, width: 280 }}>
      <div style={{ display: "grid", gap: 6 }}>
        <Label htmlFor="label-email">이메일</Label>
        <Input id="label-email" placeholder="name@example.com" />
      </div>
      <Label>
        <Checkbox defaultChecked />
        로그인 상태 유지
      </Label>
    </div>
  );
}
