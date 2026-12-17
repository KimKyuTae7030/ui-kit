import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const props = [
  { component: "Tabs", name: "defaultValue", type: "string", default: "", description: "처음 고른 탭" },
  { component: "Tabs", name: "value · onValueChange", type: "string · (value: string) => void", default: "", description: "바깥에서 정할 때" },
  { component: "TabsTrigger", name: "value", type: "string", default: "", description: "이 탭의 값 — 같은 값의 TabsContent 가 보입니다" },
  { component: "TabsContent", name: "value", type: "string", default: "", description: "보일 탭의 값" },
];

/** 기본 — 같은 자리에서 내용을 바꿔 볼 때 씁니다. ← → 로 옮기고, disabled 탭은 건너뜁니다. */
export function Basic() {
  return (
    <Tabs defaultValue="overview" style={{ width: 380 }}>
      <TabsList>
        <TabsTrigger value="overview">개요</TabsTrigger>
        <TabsTrigger value="activity">활동</TabsTrigger>
        <TabsTrigger value="settings">설정</TabsTrigger>
        <TabsTrigger value="billing" disabled>
          결제
        </TabsTrigger>
      </TabsList>
      <TabsContent value="overview">이번 주 작업 12개 중 8개를 마쳤어요.</TabsContent>
      <TabsContent value="activity">하늘 님이 토큰 이름을 바꿨어요.</TabsContent>
      <TabsContent value="settings">알림 · 권한을 바꿉니다.</TabsContent>
    </Tabs>
  );
}
