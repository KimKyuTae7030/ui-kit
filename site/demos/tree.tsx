import { Tree, TreeItem } from "@/components/ui/tree";

export const props = [
  { component: "Tree", name: "value · defaultValue", type: "string", default: "", description: "고른 항목의 value" },
  { component: "Tree", name: "onValueChange", type: "(value: string) => void", default: "", description: "누르거나 Enter · Space 로 고를 때" },
  { component: "TreeItem", name: "value · label", type: "string · ReactNode", default: "", description: "자식 TreeItem 이 있으면 접고 펴는 가지" },
  { component: "TreeItem", name: "icon · defaultOpen", type: "ReactNode · boolean", default: "false", description: "앞에 붙는 그림, 처음부터 펼쳐 둘지" },
];

const File = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 1.5h5l3 3v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1ZM9 1.5v3h3" />
  </svg>
);

/** 파일 — ↑ ↓ 로 다니고 → 로 펴고 ← 로 접습니다. Enter 로 고릅니다. */
export function Files() {
  return (
    <Tree aria-label="키트 파일" defaultValue="button" style={{ width: 300 }}>
      <TreeItem value="src" label="src" defaultOpen>
        <TreeItem value="components" label="components" defaultOpen>
          <TreeItem value="button" label="button.tsx" icon={<File />} />
          <TreeItem value="switch" label="switch.tsx" icon={<File />} />
          <TreeItem value="tree" label="tree.tsx" icon={<File />} />
        </TreeItem>
        <TreeItem value="styles" label="styles">
          <TreeItem value="lumen-css" label="lumen.css" icon={<File />} />
        </TreeItem>
      </TreeItem>
      <TreeItem value="ai" label="ai">
        <TreeItem value="skill" label="SKILL.md" icon={<File />} />
        <TreeItem value="rules" label="rules.md" icon={<File />} />
      </TreeItem>
    </Tree>
  );
}
