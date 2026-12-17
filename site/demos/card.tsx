import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export const props = [
  { component: "Card", name: "...props", type: "div 속성", default: "", description: "Header · Title · Description · Content · Footer 도 모두 div 속성 그대로" },
];

/** 폼 카드 — 관련 입력과 행동을 한 덩어리로 묶습니다. 행동 버튼은 Footer 에 둡니다. */
export function Form() {
  return (
    <Card style={{ width: 360 }}>
      <CardHeader>
        <CardTitle>프로젝트 초대</CardTitle>
        <CardDescription>팀원이 함께 편집할 수 있어요.</CardDescription>
      </CardHeader>
      <CardContent>
        <Input placeholder="이메일 주소" />
      </CardContent>
      <CardFooter>
        <Button>초대</Button>
        <Button variant="ghost">취소</Button>
      </CardFooter>
    </Card>
  );
}
