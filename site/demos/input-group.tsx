import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText } from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";

export const props = [
  { component: "InputGroupAddon", name: "align", type: '"inline-start" | "inline-end"', default: '"inline-start"', description: "칸의 앞 · 뒤. 코드에 쓴 순서와 상관없습니다" },
  { component: "InputGroupInput", name: "...props", type: "input 속성", default: "", description: "aria-invalid 면 묶음 테두리가 빨개집니다" },
  { component: "InputGroupText", name: "children", type: "ReactNode", default: "", description: "단위 · 앞뒤 글 (원, https://)" },
  { component: "InputGroupButton", name: "...props", type: "button 속성", default: "", description: "칸 안의 작은 버튼 (복사 · 지우기)" },
];

/** 앞뒤에 붙이기 — 아이콘 · 단축키 · 단위 · 버튼. 붙인 글을 눌러도 칸으로 들어갑니다. */
export function Addons() {
  const command = "npx shadcn@latest add @lumen/field";
  return (
    <div style={{ display: "grid", gap: 12, width: 320 }}>
      <InputGroup>
        <InputGroupInput placeholder="작업 · 사람 검색" aria-label="검색" />
        <InputGroupAddon>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            <path d="M7 12.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11ZM11 11l3.5 3.5" />
          </svg>
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <Kbd>⌘K</Kbd>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput defaultValue="12,000" inputMode="numeric" aria-label="금액" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>원</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput defaultValue="lumen-ui" aria-label="주소" />
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InputGroupText>.dev</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput readOnly value={command} aria-label="추가 명령" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton onClick={() => navigator.clipboard.writeText(command)}>복사</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}
