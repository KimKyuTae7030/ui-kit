import { Separator } from "@/components/ui/separator";

export const props = [
  { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "방향" },
  { name: "decorative", type: "boolean", default: "true", description: "false 면 화면 읽기 프로그램에 구분선으로 알립니다" },
];

/** 가로 · 세로 — 가로는 구획 사이, 세로는 한 줄 안의 항목 사이에 씁니다. */
export function Orientation() {
  return (
    <div style={{ width: 280, fontSize: "var(--lm-text-md)" }}>
      <div style={{ fontWeight: 600 }}>Lumen UI</div>
      <div style={{ opacity: 0.7 }}>shadcn 레지스트리로 배포하는 UI 키트</div>
      <Separator style={{ margin: "12px 0" }} />
      <div style={{ display: "flex", gap: 12, height: 20, alignItems: "center" }}>
        <span>문서</span>
        <Separator orientation="vertical" />
        <span>컴포넌트</span>
        <Separator orientation="vertical" />
        <span>변경 이력</span>
      </div>
    </div>
  );
}
