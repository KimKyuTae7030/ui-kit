import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export const props = [
  { name: "checked", type: "boolean", default: "", description: "바깥에서 정할 때" },
  { name: "defaultChecked", type: "boolean", default: "", description: "처음 값" },
  { name: "onCheckedChange", type: "(checked: boolean) => void", default: "", description: "바뀐 값 — shadcn 과 같은 이름" },
  { name: "...props", type: "input 속성", default: "", description: "name · disabled 등 그대로" },
];

/** 설정 */
export function Settings() {
  return (
    <div style={{ display: "grid", gap: 12, width: 260 }}>
      <Label style={{ justifyContent: "space-between" }}>
        자동 저장
        <Switch defaultChecked />
      </Label>
      <Label style={{ justifyContent: "space-between" }}>
        어두운 화면
        <Switch />
      </Label>
      <Label style={{ justifyContent: "space-between" }}>
        베타 기능
        <Switch disabled />
      </Label>
    </div>
  );
}
