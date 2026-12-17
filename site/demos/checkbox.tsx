import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export const props = [
  { name: "checked", type: "boolean", default: "", description: "바깥에서 정할 때" },
  { name: "defaultChecked", type: "boolean", default: "", description: "처음 값" },
  { name: "onCheckedChange", type: "(checked: boolean) => void", default: "", description: "바뀐 값 — shadcn 과 같은 이름" },
  { name: "...props", type: "input 속성", default: "", description: "name · disabled 등 그대로 (type 은 checkbox 로 고정)" },
];

/** 목록 — 여러 개를 고를 때 씁니다. 하나만 고르는 곳은 선택(native-select)을 쓰세요. */
export function List() {
  return (
    <div style={{ display: "grid", gap: 10 }}>
      <Label>
        <Checkbox defaultChecked />
        이메일 알림
      </Label>
      <Label>
        <Checkbox />
        주간 요약
      </Label>
      <Label>
        <Checkbox disabled />
        문자 알림 (준비 중)
      </Label>
    </div>
  );
}
