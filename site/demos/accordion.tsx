import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const props = [
  { component: "Accordion", name: "type", type: '"single" | "multiple"', default: '"single"', description: "single 이면 하나를 열면 나머지가 닫힙니다" },
  { component: "AccordionItem", name: "open", type: "boolean", default: "false", description: "처음에 열어 둘 때 (details 속성)" },
  { component: "AccordionTrigger", name: "children", type: "ReactNode", default: "", description: "누르는 줄 — 키보드 Enter · Space 로도 엽니다" },
];

/** 자주 묻는 질문 — 긴 답을 접어 두고 질문만 훑게 합니다. */
export function Faq() {
  return (
    <Accordion style={{ width: 420 }}>
      <AccordionItem open>
        <AccordionTrigger>기존 shadcn 화면에 쓸 수 있나요?</AccordionTrigger>
        <AccordionContent>네. props 가 같아서 import 경로만 바꾸면 새 디자인이 입혀집니다.</AccordionContent>
      </AccordionItem>
      <AccordionItem>
        <AccordionTrigger>디자인을 우리 팀 색으로 바꿀 수 있나요?</AccordionTrigger>
        <AccordionContent>토큰 세 개(색상 · 진하기 · 둥글기)만 바꾸면 모든 컴포넌트가 따라옵니다.</AccordionContent>
      </AccordionItem>
      <AccordionItem>
        <AccordionTrigger>AI 가 키트를 무시하면요?</AccordionTrigger>
        <AccordionContent>lint 규칙이 토큰 밖의 색 · 글자 크기를 막습니다.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
