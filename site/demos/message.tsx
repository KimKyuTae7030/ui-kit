import { Message, MessageContent, MessageList, MessageLoading } from "@/components/ui/message";

export const props = [
  { component: "Message", name: "from", type: '"user" | "assistant"', default: '"assistant"', description: "보낸 사람 — 사람 말은 오른쪽 옅은 면, AI 답은 왼쪽 면 없이" },
  { component: "MessageList", name: "...props", type: "div 속성", default: "", description: 'role="log" — 새로 붙은 메시지를 화면 읽기 프로그램이 읽어 줍니다' },
  { component: "MessageLoading", name: "children", type: "ReactNode", default: '"작업 중"', description: "답을 쓰는 동안 보일 글. 점은 움직임 줄이기 설정을 따릅니다" },
];

/** 대화 — 사람 말은 오른쪽, AI 답은 왼쪽. 답을 쓰는 동안에는 MessageLoading 을 둡니다. */
export function Conversation() {
  return (
    <MessageList style={{ width: 420, maxWidth: "100%" }}>
      <Message from="user">
        <MessageContent>팀 알림 설정 화면 만들어 줘. 켜면 바로 반영되게.</MessageContent>
      </Message>
      <Message>
        <MessageContent>켜면 바로 반영되는 설정이라 스위치로 짰습니다. 색은 토큰만 썼고 lint 를 통과했습니다.</MessageContent>
      </Message>
      <Message from="user">
        <MessageContent>주간 요약 메일도 넣어 줘.</MessageContent>
      </Message>
      <Message>
        <MessageLoading />
      </Message>
    </MessageList>
  );
}
