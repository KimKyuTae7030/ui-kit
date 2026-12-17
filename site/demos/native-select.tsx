import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

export const props = [
  { name: "className", type: "string", default: "", description: "바깥 틀에 붙습니다 — 너비는 여기로" },
  { name: "...props", type: "select 속성", default: "", description: "value · onChange · disabled 등 그대로" },
];

/** 기본 — 고를 것이 다섯 개 안팎일 때. 브라우저 기본이라 키보드 · 모바일이 그대로 동작합니다. */
export function Basic() {
  return (
    <div style={{ display: "grid", gap: 6 }}>
      <Label htmlFor="role">역할</Label>
      <NativeSelect id="role" defaultValue="editor">
        <NativeSelectOption value="viewer">보기만</NativeSelectOption>
        <NativeSelectOption value="editor">편집</NativeSelectOption>
        <NativeSelectOption value="admin">관리</NativeSelectOption>
      </NativeSelect>
    </div>
  );
}
