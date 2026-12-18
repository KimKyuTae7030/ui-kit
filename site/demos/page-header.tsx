import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { PageHeader, PageHeaderActions, PageHeaderDescription, PageHeaderHeading, PageHeaderTitle } from "@/components/ui/page-header";

export const props = [
  { component: "PageHeaderTitle", name: "...props", type: "h1 속성", default: "", description: "페이지에 하나뿐인 제목" },
  { component: "PageHeaderActions", name: "...props", type: "div 속성", default: "", description: "페이지 단위 동작 — 강조 버튼은 하나, 셋이 넘으면 DropdownMenu" },
  { component: "PageHeader", name: "...props", type: "header 속성", default: "", description: "Heading · Description 도 속성 그대로" },
];

/** 경로 아래의 제목 — 왼쪽에 제목 · 설명, 오른쪽에 페이지 동작. 좁으면 동작이 아래로 내려갑니다. */
export function Basic() {
  return (
    <div style={{ display: "grid", gap: 12, width: 560, maxWidth: "100%" }}>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#/c/page-header">프로젝트</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>디자인 시스템</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <PageHeader>
        <PageHeaderHeading>
          <PageHeaderTitle>이번 주 작업</PageHeaderTitle>
          <PageHeaderDescription>12월 셋째 주 · 디자인 시스템 팀</PageHeaderDescription>
        </PageHeaderHeading>
        <PageHeaderActions>
          <Button variant="outline">내보내기</Button>
          <Button>새 작업</Button>
        </PageHeaderActions>
      </PageHeader>
    </div>
  );
}
