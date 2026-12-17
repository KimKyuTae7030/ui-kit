import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export const props = [
  { component: "RadioGroup", name: "defaultValue", type: "string", default: "", description: "처음 고른 값" },
  { component: "RadioGroup", name: "value · onValueChange", type: "string · (value: string) => void", default: "", description: "바깥에서 정할 때" },
  { component: "RadioGroup", name: "name", type: "string", default: "자동", description: "폼으로 보낼 이름" },
  { component: "RadioGroupItem", name: "value", type: "string", default: "", description: "이 항목의 값 — Label 로 감싸 이름을 붙입니다" },
];

/** 하나 고르기 — 두세 개 중 하나를 폼에서 고를 때. 화살표 키로 옮깁니다. */
export function Frequency() {
  return (
    <RadioGroup defaultValue="daily" aria-label="요약 메일">
      <Label>
        <RadioGroupItem value="instant" />
        바로 받기
      </Label>
      <Label>
        <RadioGroupItem value="daily" />
        하루에 한 번
      </Label>
      <Label>
        <RadioGroupItem value="weekly" />
        일주일에 한 번
      </Label>
    </RadioGroup>
  );
}
