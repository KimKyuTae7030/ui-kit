import { Timeline, TimelineContent, TimelineItem, TimelineTime, TimelineTitle } from "@/components/ui/timeline";

export const props = [
  { component: "TimelineTime", name: "dateTime", type: "string", default: "", description: "기계가 읽는 시간(2026-12-18T09:30) — 보이는 글은 사람 말로" },
  { component: "Timeline", name: "...props", type: "ol 속성", default: "", description: "Item 은 li, Title · Content 는 div 속성" },
];

/** 작업 기록 — 최근이 위. 시간 · 무슨 일 · 내용. */
export function Activity() {
  return (
    <Timeline style={{ width: 420, maxWidth: "100%" }}>
      <TimelineItem>
        <TimelineTime dateTime="2026-12-18T09:30">오늘 09:30</TimelineTime>
        <TimelineTitle>화면 비교 통과</TimelineTitle>
        <TimelineContent>기준 그림과 모두 같습니다. 배포했습니다.</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineTime dateTime="2026-12-17T16:10">어제 16:10</TimelineTime>
        <TimelineTitle>lint 가 막음</TimelineTitle>
        <TimelineContent>settings.tsx 에 색을 직접 썼습니다 — 토큰으로 고쳤습니다.</TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineTime dateTime="2026-12-17T11:00">어제 11:00</TimelineTime>
        <TimelineTitle>작업 만듦</TimelineTitle>
        <TimelineContent>팀 알림 설정 화면</TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
