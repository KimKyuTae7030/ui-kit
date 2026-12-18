import { Calendar, DatePicker } from "@/components/ui/date-picker";
import { Label } from "@/components/ui/label";

export const props = [
  { component: "DatePicker", name: "value · defaultValue", type: "Date", default: "", description: "고른 날" },
  { component: "DatePicker", name: "onValueChange", type: "(date: Date) => void", default: "", description: "고르면 달력이 닫히고 포커스는 버튼으로" },
  { component: "DatePicker", name: "name", type: "string", default: "", description: "주면 form 에 YYYY-MM-DD 로 갑니다" },
  { component: "DatePicker", name: "placeholder · locale", type: "string", default: '"날짜 고르기" · "ko"', description: "고르기 전 글, 날짜 · 요일 이름의 언어(Intl)" },
  { component: "Calendar", name: "today", type: "Date", default: "오늘", description: "오늘 표시 — 문서 · 테스트에서 날짜를 고정할 때" },
];

const TODAY = new Date(2026, 11, 18);

/** 마감일 — 버튼을 누르면 달력이 뜨고, 고르면 닫힙니다. 이름표는 Label 의 htmlFor 와 id 로 잇습니다. */
export function Picker() {
  return (
    <div style={{ display: "grid", gap: 6 }}>
      <Label htmlFor="due">마감일</Label>
      <DatePicker id="due" name="due" today={TODAY} defaultValue={new Date(2026, 11, 24)} />
    </div>
  );
}

/** 달력만 — 화면에 펼쳐 두고 고를 때. ← → 하루, ↑ ↓ 한 주, PageUp · PageDown 한 달. */
export function Month() {
  return <Calendar today={TODAY} defaultValue={new Date(2026, 11, 24)} />;
}
