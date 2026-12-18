import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

export const props = [
  { name: "aria-label", type: "string", default: '"불러오는 중"', description: "무엇을 기다리는지 — 화면 읽기 프로그램이 읽습니다" },
  { name: "className", type: "string", default: "", description: "크기는 width · height, 색은 글자색(currentColor)을 따릅니다" },
];

/** 놓는 자리 — 버튼 안에서는 누를 수 없게 하고 글을 바꿉니다. 내용이 들어올 자리는 Skeleton 을 씁니다. */
export function Places() {
  return (
    <>
      <Spinner />
      <Button disabled>
        <Spinner aria-label="저장 중" />
        저장 중
      </Button>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "var(--lm-muted)" }}>
        <Spinner />
        목록을 불러오는 중
      </span>
    </>
  );
}
