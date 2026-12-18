import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item";
import { Switch } from "@/components/ui/switch";

export const props = [
  { component: "Item", name: "variant", type: '"default" | "outline" | "muted"', default: '"default"', description: "default 는 ItemGroup 안에서 줄 사이에 선, outline 은 줄마다 테두리" },
  { component: "Item", name: "size", type: '"default" | "sm"', default: '"default"', description: "sm 은 촘촘한 목록" },
  { component: "ItemMedia", name: "variant", type: '"default" | "icon"', default: '"default"', description: "icon 은 옅은 면 위의 아이콘. 사람은 Avatar 를 그대로 넣습니다" },
  { component: "ItemGroup", name: "...props", type: "div 속성", default: "", description: "role=list — 안의 Item 은 목록 항목으로 읽힙니다" },
];

/** 설정 줄 — 이름 · 설명 왼쪽, 스위치 오른쪽. 켜면 바로 반영되는 설정입니다. */
export function Settings() {
  return (
    <ItemGroup style={{ width: 420, maxWidth: "100%" }}>
      {[
        ["새 작업 배정", "누가 나에게 작업을 넘길 때", true],
        ["마감 하루 전", "맡은 작업의 마감 전날 오전 9시", true],
        ["주간 요약 메일", "월요일 아침, 지난주 완료 · 지연", false],
      ].map(([title, description, on]) => (
        <Item key={title as string}>
          <ItemContent>
            <ItemTitle>{title}</ItemTitle>
            <ItemDescription>{description}</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Switch defaultChecked={on as boolean} aria-label={title as string} />
          </ItemActions>
        </Item>
      ))}
    </ItemGroup>
  );
}

/** 사람 목록 — 그림 · 이름 · 역할, 오른쪽에 상태와 동작. 줄마다 테두리(outline). */
export function People() {
  return (
    <ItemGroup style={{ width: 420, maxWidth: "100%" }}>
      <Item variant="outline">
        <ItemMedia>
          <Avatar>
            <AvatarFallback>서연</AvatarFallback>
          </Avatar>
        </ItemMedia>
        <ItemContent>
          <ItemTitle>서연</ItemTitle>
          <ItemDescription>디자인 · 편집 가능</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Badge variant="secondary">관리자</Badge>
        </ItemActions>
      </Item>
      <Item variant="outline">
        <ItemMedia>
          <Avatar>
            <AvatarFallback>민준</AvatarFallback>
          </Avatar>
        </ItemMedia>
        <ItemContent>
          <ItemTitle>민준</ItemTitle>
          <ItemDescription>초대 보냄 · 아직 들어오지 않음</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            다시 보내기
          </Button>
        </ItemActions>
      </Item>
    </ItemGroup>
  );
}
