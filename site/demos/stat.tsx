import { Stat, StatChange, StatLabel, StatValue } from "@/components/ui/stat";

export const props = [
  { component: "StatChange", name: "trend", type: '"up" | "down" | "flat"', default: '"flat"', description: "화살표 방향" },
  { component: "StatChange", name: "tone", type: '"positive" | "negative" | "neutral"', default: "trend 를 따름", description: "좋고 나쁨 — 늘어난 지연처럼 늘어서 나쁜 것은 negative 로" },
  { component: "Stat", name: "...props", type: "div 속성", default: "", description: "StatLabel · StatValue · StatChange 도 div 속성 그대로" },
];

/** 대시보드 맨 위 — 숫자 셋. 지연은 늘어서 나쁜 것이라 tone="negative". */
export function Kpi() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 12, width: 560, maxWidth: "100%" }}>
      <Stat>
        <StatLabel>이번 주 완료</StatLabel>
        <StatValue>8 / 12</StatValue>
        <StatChange trend="up">지난주보다 3 늘었어요</StatChange>
      </Stat>
      <Stat>
        <StatLabel>이번 주 마감</StatLabel>
        <StatValue>5</StatValue>
        <StatChange>지난주와 같아요</StatChange>
      </Stat>
      <Stat>
        <StatLabel>지연</StatLabel>
        <StatValue>1</StatValue>
        <StatChange trend="up" tone="negative">
          지난주보다 1 늘었어요
        </StatChange>
      </Stat>
    </div>
  );
}
