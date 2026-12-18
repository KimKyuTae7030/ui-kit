import { Button } from "@/components/ui/button";
import { Toast, toast } from "@/components/ui/toast";

export const props = [
  { component: "toast", name: "(title, options?)", type: "(ReactNode, { description?, action?, duration? }) => id", default: "", description: "띄웁니다. toast.error(…) 는 오류 모양 · toast.dismiss(id) 는 닫기" },
  { component: "toast", name: "options.action", type: "{ label: string; onClick: () => void }", default: "", description: "버튼 하나 — 누르면 닫힙니다" },
  { component: "toast", name: "options.duration", type: "number", default: "4000", description: "사라질 때까지 ms" },
  { component: "Toaster", name: "className", type: "string", default: "", description: "앱 맨 위에 한 번만 둡니다" },
  { component: "Toast", name: "title · description · action · variant · onClose", type: "", default: "", description: "한 장의 모양 — Toaster 가 그립니다. 안내 화면에 따로 보일 때만" },
];

/** 모양 — 결과를 잠깐 알리고 사라집니다. 오류는 다시 할 방법을 버튼으로 붙입니다. */
export function Look() {
  return (
    <div style={{ display: "grid", gap: 8, width: 360 }}>
      <Toast title="링크를 복사했어요" description="팀원에게 붙여 넣으면 열립니다." onClose={() => {}} />
      <Toast
        variant="destructive"
        title="저장하지 못했어요"
        description="연결을 확인하고 다시 시도하세요."
        action={{ label: "다시 시도", onClick: () => {} }}
        onClose={() => {}}
      />
    </div>
  );
}

/** 띄우기 — 앱 맨 위에 <Toaster /> 를 한 번 두고, 어디서든 toast() 를 부릅니다. */
export function Trigger() {
  return (
    <>
      <Button variant="outline" onClick={() => toast("링크를 복사했어요", { description: "팀원에게 붙여 넣으면 열립니다." })}>
        링크 복사
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.error("저장하지 못했어요", {
            description: "연결을 확인하고 다시 시도하세요.",
            action: { label: "다시 시도", onClick: () => toast("다시 저장했어요") },
          })
        }
      >
        실패해 보기
      </Button>
    </>
  );
}
