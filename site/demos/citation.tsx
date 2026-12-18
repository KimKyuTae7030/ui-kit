import { Citation, Sources, SourcesItem } from "@/components/ui/citation";

export const props = [
  { component: "Citation", name: "index", type: "number", default: "", description: "번호 — 출처 목록의 순서와 맞춥니다" },
  { component: "Citation", name: "title", type: "string", default: "", description: "출처 이름 — 화면 읽기 프로그램에는 “출처 1: 이름”으로 읽힙니다" },
  { component: "Citation", name: "...props", type: "a 속성", default: "", description: "href 는 그 출처로" },
  { component: "Sources", name: "heading", type: "string", default: '"출처"', description: "목록 위의 이름" },
  { component: "SourcesItem", name: "href · title", type: "string", default: "", description: "출처 링크와 이름. children 은 이름 아래의 설명" },
];

/** 답과 출처 — 본문의 번호를 누르면 그 출처로 갑니다. 번호는 아래 목록의 순서와 같습니다. */
export function Answer() {
  return (
    <div style={{ display: "grid", gap: 16, width: 440, maxWidth: "100%" }}>
      <p style={{ margin: 0 }}>
        켜면 바로 반영되는 설정이라 스위치로 짰습니다
        <Citation index={1} href="#/c/switch" title="스위치 — 언제 쓰나" />. 색은 토큰만 썼습니다
        <Citation index={2} href="#/tokens" title="토큰" />.
      </p>
      <Sources>
        <SourcesItem href="#/c/switch" title="스위치 — 언제 쓰나">
          Lumen UI · 컴포넌트
        </SourcesItem>
        <SourcesItem href="#/tokens" title="토큰">
          Lumen UI · 기초
        </SourcesItem>
      </Sources>
    </div>
  );
}
