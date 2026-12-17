import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";

export const props = [
  { component: "Empty", name: "...props", type: "div 속성", default: "", description: "Header · Media · Title · Description · Content 도 모두 div 속성 그대로" },
];

/** 빈 목록 — 무엇이 비었는지와 채우는 행동 하나를 함께 둡니다. */
export function NoProjects() {
  return (
    <Empty style={{ width: 420 }}>
      <EmptyHeader>
        <EmptyMedia>
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M3 6.5h5l1.5 2H17v7.5H3Z" strokeLinejoin="round" />
          </svg>
        </EmptyMedia>
        <EmptyTitle>아직 프로젝트가 없어요</EmptyTitle>
        <EmptyDescription>프로젝트를 만들면 팀원을 초대하고 문서를 함께 편집할 수 있습니다.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>프로젝트 만들기</Button>
      </EmptyContent>
    </Empty>
  );
}
