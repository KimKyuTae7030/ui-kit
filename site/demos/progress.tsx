import { Progress } from "@/components/ui/progress";

export const props = [
  { name: "value", type: "number", default: "0", description: "0~100. 범위를 넘으면 끝에 맞춥니다" },
  { name: "...props", type: "div 속성", default: "", description: "aria-label 로 무엇의 진행인지 알려 주세요" },
];

/** 진행 — 얼마나 남았는지 알 수 있을 때 씁니다. aria-label 로 무엇의 진행인지 알려 주세요. */
export function Steps() {
  return (
    <div style={{ display: "grid", gap: 12, width: 320 }}>
      <Progress value={20} aria-label="업로드" />
      <Progress value={60} aria-label="변환" />
      <Progress value={100} aria-label="완료" />
    </div>
  );
}
