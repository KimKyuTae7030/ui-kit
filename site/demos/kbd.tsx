import { Kbd } from "@/components/ui/kbd";

export const props = [{ name: "...props", type: "kbd 속성", default: "", description: "그대로" }];

/** 단축키 */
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
