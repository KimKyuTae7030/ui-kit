import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export const props = [
  { component: "Alert", name: "variant", type: '"default" | "destructive"', default: '"default"', description: "모양" },
  { component: "Alert", name: "children", type: "ReactNode", default: "", description: "맨 앞에 svg 아이콘을 두면 왼쪽 칸에 놓입니다" },
];

/** 기본 · 위험 — 화면 안에 남겨 둘 알림입니다. 맨 앞에 아이콘을 두면 왼쪽 칸에 놓입니다. */
export function Variants() {
  return (
    <div style={{ display: "grid", gap: 12, width: 420 }}>
      <Alert>
        <AlertTitle>새 버전이 나왔어요</AlertTitle>
        <AlertDescription>다시 추가하면 바뀐 모양이 반영됩니다.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="8" cy="8" r="6.5" />
          <path d="M8 4.5v4M8 10.8v.2" strokeLinecap="round" />
        </svg>
        <AlertTitle>저장하지 못했어요</AlertTitle>
        <AlertDescription>네트워크 연결을 확인하고 다시 시도해 주세요.</AlertDescription>
      </Alert>
    </div>
  );
}
