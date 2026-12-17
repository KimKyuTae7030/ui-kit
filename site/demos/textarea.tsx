import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const props = [
  { name: "aria-invalid", type: "boolean", default: "", description: "true 면 오류 테두리" },
  { name: "...props", type: "textarea 속성", default: "", description: "rows · placeholder · value 등 그대로" },
];

/** 기본 */
export function Basic() {
  return (
    <div style={{ display: "grid", gap: 6, width: 320 }}>
      <Label htmlFor="memo">메모</Label>
      <Textarea id="memo" placeholder="팀에게 남길 말을 적어 주세요" />
    </div>
  );
}
