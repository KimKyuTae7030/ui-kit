import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Message, MessageContent, MessageList } from "@/components/ui/message";
import { PromptInput, PromptInputFooter, PromptInputSubmit, PromptInputTextarea } from "@/components/ui/prompt-input";

export const props = [
  { component: "PromptInput", name: "...props", type: "form 속성", default: "", description: "onSubmit 으로 받고 FormData 로 글을 읽습니다. 보낸 뒤 비우려면 form.reset()" },
  { component: "PromptInputTextarea", name: "mentions", type: "{ value, label, description? }[]", default: "[]", description: "@ 로 부를 것 — 주면 @ 를 쳤을 때 목록이 뜨고 ↑ ↓ Enter · Tab 으로 넣습니다" },
  { component: "PromptInputTextarea", name: "...props", type: "textarea 속성", default: "", description: "name · placeholder · aria-label. Enter 는 보내기, Shift+Enter 는 줄바꿈, 한글 조합 중 Enter 는 보내지 않습니다" },
  { component: "PromptInputSubmit", name: "status", type: '"ready" | "streaming"', default: '"ready"', description: "streaming 이면 멈추기 버튼이 됩니다(type=button, onClick 으로 받습니다)" },
];

const TEAM = [
  { value: "seoyeon", label: "서연", description: "디자인" },
  { value: "minjun", label: "민준", description: "프론트엔드" },
  { value: "jiwoo", label: "지우", description: "백엔드" },
  { value: "haneul", label: "하늘", description: "기획" },
];

/** 보내기 — Enter 로 보내고 Shift+Enter 로 줄을 바꿉니다. 칸은 글을 따라 자랍니다. */
export function Send() {
  const [sent, setSent] = useState<string[]>([]);
  return (
    <div style={{ display: "grid", gap: 12, width: 440, maxWidth: "100%" }}>
      {sent.length > 0 && (
        <MessageList>
          {sent.map((text, i) => (
            <Message key={i} from="user">
              <MessageContent>{text}</MessageContent>
            </Message>
          ))}
        </MessageList>
      )}
      <PromptInput
        onSubmit={(e) => {
          e.preventDefault();
          const text = String(new FormData(e.currentTarget).get("prompt") ?? "").trim();
          if (text) setSent((list) => [...list, text]);
          e.currentTarget.reset();
        }}
      >
        <PromptInputTextarea name="prompt" placeholder="무엇을 만들까요?" aria-label="AI에게 부탁하기" />
        <PromptInputFooter>
          <Button type="button" variant="ghost" size="icon" aria-label="파일 첨부">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
              <path d="m10.5 5-4.8 4.8a1.4 1.4 0 0 0 2 2l5-5a2.8 2.8 0 0 0-4-4l-5 5a4.2 4.2 0 0 0 6 6l4.3-4.3" />
            </svg>
          </Button>
          <PromptInputSubmit />
        </PromptInputFooter>
      </PromptInput>
    </div>
  );
}

/** @멘션 — @ 를 치면 팀원 목록이 위로 뜨고, 이어서 치면 거릅니다. ↑ ↓ 로 옮기고 Enter 로 넣습니다. */
export function Mention() {
  return (
    <PromptInput style={{ width: 440, maxWidth: "100%" }} onSubmit={(e) => e.preventDefault()}>
      <PromptInputTextarea name="prompt" mentions={TEAM} defaultValue="이 화면 검토를 " aria-label="AI에게 부탁하기" />
      <PromptInputFooter>
        <PromptInputSubmit />
      </PromptInputFooter>
    </PromptInput>
  );
}

/** 답을 쓰는 중 — 보내기 버튼이 멈추기로 바뀝니다. */
export function Streaming() {
  return (
    <PromptInput style={{ width: 440, maxWidth: "100%" }} onSubmit={(e) => e.preventDefault()}>
      <PromptInputTextarea name="prompt" placeholder="답을 쓰는 동안에도 다음 부탁을 적어 둘 수 있어요" aria-label="AI에게 부탁하기" />
      <PromptInputFooter>
        <PromptInputSubmit status="streaming" />
      </PromptInputFooter>
    </PromptInput>
  );
}
