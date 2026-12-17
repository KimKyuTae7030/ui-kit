import { Kbd } from "@/components/ui/kbd";

export const props = [{ name: "...props", type: "kbd 속성", default: "", description: "그대로" }];

/** 단축키 — 글 안에서 단축키를 보일 때 키마다 하나씩 감쌉니다. */
export function Shortcuts() {
  return (
    <>
      <span style={{ display: "inline-flex", gap: 4 }}>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </span>
      <span style={{ display: "inline-flex", gap: 4 }}>
        <Kbd>Ctrl</Kbd>
        <Kbd>Enter</Kbd>
      </span>
      <Kbd>Esc</Kbd>
    </>
  );
}
