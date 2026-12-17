import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export const props = [
  { component: "Tooltip", name: "open", type: "boolean", default: "", description: "늘 보이게 할 때 (문서 · 안내용)" },
  { component: "TooltipTrigger", name: "asChild", type: "boolean", default: "false", description: "자식(예: Button)에 설명을 잇습니다 — aria-describedby" },
  { component: "TooltipContent", name: "side", type: '"top" | "bottom"', default: '"top"', description: "뜨는 쪽" },
];

/** 아이콘 버튼 설명 — 아이콘만 있는 버튼에는 aria-label 과 툴팁을 함께 둡니다. */
export function IconButtons() {
  return (
    <>
      <Tooltip open>
        <TooltipTrigger asChild>
          <Button variant="outline" size="icon" aria-label="새로 고침">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
              <path d="M13 8a5 5 0 1 1-1.5-3.6M13 2.5v3h-3" />
            </svg>
          </Button>
        </TooltipTrigger>
        <TooltipContent>새로 고침</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" size="icon" aria-label="링크 복사">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
              <path d="M6.5 9.5 9.5 6.5M7 4.5l1-1a2.8 2.8 0 0 1 4 4l-1 1M9 11.5l-1 1a2.8 2.8 0 0 1-4-4l1-1" />
            </svg>
          </Button>
        </TooltipTrigger>
        <TooltipContent side="bottom">링크 복사</TooltipContent>
      </Tooltip>
    </>
  );
}
