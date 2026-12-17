import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

export const props = [
  { name: "defaultValue", type: "number[]", default: "[0]", description: "처음 값 — shadcn 과 같이 배열, 손잡이는 하나" },
  { name: "value · onValueChange", type: "number[] · (value: number[]) => void", default: "", description: "바깥에서 정할 때" },
  { name: "min · max · step", type: "number", default: "0 · 100 · 1", description: "범위와 한 칸" },
  { name: "...props", type: "input 속성", default: "", description: "aria-label · disabled 등 그대로 (type 은 range 로 고정)" },
];

/** 범위 고르기 — 이름표를 붙이고, 정확한 값이 중요하면 숫자도 함께 보입니다. */
export function Range() {
  return (
    <div style={{ display: "grid", gap: 16, width: 300 }}>
      <div style={{ display: "grid", gap: 8 }}>
        <Label htmlFor="volume">알림 소리</Label>
        <Slider id="volume" defaultValue={[60]} />
      </div>
      <div style={{ display: "grid", gap: 8 }}>
        <Label htmlFor="locked">글자 크기 (잠김)</Label>
        <Slider id="locked" defaultValue={[30]} disabled />
      </div>
    </div>
  );
}
