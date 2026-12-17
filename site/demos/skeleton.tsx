import { Skeleton } from "@/components/ui/skeleton";

export const props = [{ name: "...props", type: "div 속성", default: "", description: "크기는 style · className 으로" }];

/** 카드 불러오는 중 — 실제 내용과 같은 모양 · 크기로 둡니다. 움직임 줄이기 설정이면 깜박이지 않습니다. */
export function CardLoading() {
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center", width: 300 }}>
      <Skeleton style={{ width: 40, height: 40, borderRadius: 999 }} />
      <div style={{ display: "grid", gap: 8, flex: 1 }}>
        <Skeleton style={{ height: 14, width: "70%" }} />
        <Skeleton style={{ height: 12, width: "45%" }} />
      </div>
    </div>
  );
}
