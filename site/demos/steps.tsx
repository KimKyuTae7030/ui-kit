import { Step, Steps } from "@/components/ui/steps";

export const props = [
  { component: "Steps", name: "current", type: "number", default: "", description: "지금 단계 — 0부터. 앞은 끝남(체크), 뒤는 남음" },
  { component: "Steps", name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "세로는 설명이 긴 단계에" },
  { component: "Step", name: "title · description", type: "ReactNode", default: "", description: "단계 이름과 한 줄 설명. 지금 단계는 aria-current=\"step\"" },
];

/** 가로 — 단계가 셋 남짓이고 이름이 짧을 때. */
export function Horizontal() {
  return (
    <Steps current={1} style={{ width: 520, maxWidth: "100%" }}>
      <Step title="정보" />
      <Step title="권한" />
      <Step title="확인" />
    </Steps>
  );
}

/** 세로 — 단계마다 설명이 붙을 때. */
export function Vertical() {
  return (
    <Steps current={2} orientation="vertical">
      <Step title="저장소 연결" description="레지스트리 주소를 components.json 에" />
      <Step title="AI 안내 받기" description="스킬과 lint 규칙" />
      <Step title="화면 짜기" description="말로 부탁하고 lint 로 확인" />
    </Steps>
  );
}
