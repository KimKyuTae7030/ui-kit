import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export const props = [
  { component: "Breadcrumb", name: "aria-label", type: "string", default: '"현재 위치"', description: "읽기 프로그램이 이 길을 부르는 이름" },
  { component: "BreadcrumbLink", name: "...props", type: "a 속성", default: "", description: "href 로 그 페이지에 갑니다" },
  { component: "BreadcrumbPage", name: "children", type: "ReactNode", default: "", description: "지금 페이지 — 링크가 아니고 aria-current 가 붙습니다" },
  { component: "BreadcrumbSeparator", name: "children", type: "ReactNode", default: "›", description: "사이 표시. 읽기 프로그램은 건너뜁니다" },
];

/** 지금 위치 — 마지막은 지금 페이지라 링크가 아닙니다. */
export function Path() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/">홈</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#/components">컴포넌트</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>경로</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

/** 줄여 보이기 — 길이 길면 가운데를 … 로 줄이고 처음과 끝 둘을 남깁니다. */
export function Collapsed() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/">홈</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbEllipsis />
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#/tokens">토큰</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>색</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
