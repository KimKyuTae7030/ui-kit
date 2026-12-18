import { BarChart, LineChart, SegmentedBar } from "@/components/ui/chart";

export const props = [
  { name: "data", type: "{ label: string; value: number }[]", default: "", description: "보일 값. 세그먼트 막대는 6몫까지 — 넘으면 ‘기타’로 묶습니다" },
  { name: "title · description", type: "string · ReactNode", default: "", description: "차트 이름(무엇을 그렸는지)과 한 줄 설명" },
  { name: "format", type: "(n: number) => string", default: "Intl 숫자", description: "축 · 값 · 표의 숫자 모양" },
  { name: "height", type: "number", default: "220", description: "막대 · 선의 높이(축 글자 포함)" },
];

/** 막대 — 크기를 견줄 때. 가장 큰 값에만 숫자를 달고, 가리키거나 차트에서 ← → 로 다른 값을 읽습니다. */
export function Bars() {
  return (
    <div style={{ width: 520, maxWidth: "100%" }}>
      <BarChart
        title="요일별 끝낸 작업"
        description="12월 셋째 주"
        data={[
          { label: "월", value: 4 },
          { label: "화", value: 7 },
          { label: "수", value: 5 },
          { label: "목", value: 9 },
          { label: "금", value: 6 },
        ]}
      />
    </div>
  );
}

/** 선 — 시간에 따른 변화. 끝 값을 적고, 가리키면 기준선이 가장 가까운 주에 붙습니다. */
export function Trend() {
  return (
    <div style={{ width: 520, maxWidth: "100%" }}>
      <LineChart
        title="주별 끝낸 작업"
        description="최근 8주"
        data={[
          { label: "10/27", value: 12 },
          { label: "11/3", value: 15 },
          { label: "11/10", value: 11 },
          { label: "11/17", value: 18 },
          { label: "11/24", value: 21 },
          { label: "12/1", value: 19 },
          { label: "12/8", value: 24 },
          { label: "12/15", value: 31 },
        ]}
      />
    </div>
  );
}

/** 세그먼트 막대 — 하나를 나눈 몫을 한눈에. 칸이 넓으면 비율을 안에 적고, 이름은 범례에. */
export function Share() {
  return (
    <div style={{ width: 520, maxWidth: "100%" }}>
      <SegmentedBar
        title="이번 달 작업 종류"
        description="모두 48건"
        data={[
          { label: "화면", value: 20 },
          { label: "부품", value: 13 },
          { label: "검사", value: 9 },
          { label: "문서", value: 4 },
          { label: "기타", value: 2 },
        ]}
      />
    </div>
  );
}
