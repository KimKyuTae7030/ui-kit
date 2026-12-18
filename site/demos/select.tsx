import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from "@/components/ui/select";

export const props = [
  { component: "Select", name: "value · onValueChange", type: "string · (value: string) => void", default: "", description: "바깥에서 정할 때 — shadcn 과 같은 이름" },
  { component: "Select", name: "defaultValue", type: "string", default: "", description: "처음 값" },
  { component: "Select", name: "name", type: "string", default: "", description: "폼으로 보낼 때 — 숨은 input 이 값을 들고 갑니다" },
  { component: "Select", name: "disabled · inline", type: "boolean", default: "false", description: "inline 은 문서 · 안내용으로 목록을 펼쳐 둡니다" },
  { component: "SelectTrigger", name: "size", type: '"default" | "sm"', default: '"default"', description: "높이 36 · 30px" },
  { component: "SelectValue", name: "placeholder", type: "string", default: "", description: "아직 고르지 않았을 때 보이는 글" },
  { component: "SelectItem", name: "value", type: "string", default: "", description: "고르면 들어갈 값. 보이는 글은 children" },
];

/** 하나 고르기 — 열리면 고른 항목에 포커스가 가고, 고른 것에는 체크가 붙습니다. */
export function Role() {
  return (
    <Select defaultValue="edit" inline>
      <SelectTrigger aria-label="권한">
        <SelectValue placeholder="권한 고르기" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="view">보기만</SelectItem>
        <SelectItem value="comment">댓글 가능</SelectItem>
        <SelectItem value="edit">편집 가능</SelectItem>
        <SelectItem value="admin">관리자</SelectItem>
      </SelectContent>
    </Select>
  );
}

/** 묶어 보이기 — 항목이 많으면 SelectGroup 과 SelectLabel 로 나눕니다. 이름표는 htmlFor 로 잇습니다. */
export function Groups() {
  return (
    <div style={{ display: "grid", gap: 6 }}>
      <Label htmlFor="project">프로젝트</Label>
      <Select>
        <SelectTrigger id="project" style={{ width: 220 }}>
          <SelectValue placeholder="프로젝트 고르기" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>진행 중</SelectLabel>
            <SelectItem value="design">디자인 시스템</SelectItem>
            <SelectItem value="web">웹 앱</SelectItem>
            <SelectItem value="admin">관리 도구</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>보관함</SelectLabel>
            <SelectItem value="launch">첫 출시</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
