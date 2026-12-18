import * as React from "react";

import { cn } from "@/lib/utils";

// 접고 펴는 계층 목록 — 폴더 · 파일, 조직. role=tree 와 화살표 키(WAI-ARIA tree view).
// ↑ ↓ 보이는 항목 사이, → 펴기 · 첫 자식으로, ← 접기 · 부모로, Home · End, Enter · Space 로 고르기. 탭 자리는 하나(roving tabindex)
const TreeContext = React.createContext<{ selected?: string; select: (value: string) => void; tabStop?: string; setFocused: (value: string) => void } | null>(null);
const LevelContext = React.createContext(1);

const ITEM = '[role="treeitem"]';

export function Tree({
  value,
  defaultValue,
  onValueChange,
  className,
  onKeyDown,
  ...props
}: Omit<React.ComponentProps<"ul">, "defaultValue"> & { value?: string; defaultValue?: string; onValueChange?: (value: string) => void }) {
  const [own, setOwn] = React.useState(defaultValue);
  const selected = value ?? own;
  const [focused, setFocused] = React.useState<string>();
  const [first, setFirst] = React.useState<string>();
  const root = React.useRef<HTMLUListElement>(null);
  React.useEffect(() => setFirst(root.current?.querySelector<HTMLElement>(ITEM)?.dataset.value), []);
  const select = (next: string) => {
    if (value === undefined) setOwn(next);
    onValueChange?.(next);
  };

  return (
    <TreeContext.Provider value={{ selected, select, tabStop: focused ?? selected ?? first, setFocused }}>
      <ul
        ref={root}
        role="tree"
        data-slot="tree"
        className={cn("lm-tree", className)}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          // 접힌 가지의 자식은 그리지 않으니, 문서 순서가 곧 보이는 순서
          const items = [...e.currentTarget.querySelectorAll<HTMLElement>(ITEM)];
          const at = items.indexOf(e.target as HTMLElement);
          const to = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: items.length - 1 }[e.key];
          if (to === undefined || at < 0) return;
          e.preventDefault();
          items[Math.max(0, Math.min(items.length - 1, to))].focus();
        }}
        {...props}
      />
    </TreeContext.Provider>
  );
}

export function TreeItem({
  value,
  label,
  icon,
  defaultOpen = false,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"li">, "value"> & { value: string; label: React.ReactNode; icon?: React.ReactNode; defaultOpen?: boolean }) {
  const tree = React.useContext(TreeContext);
  if (!tree) throw new Error("TreeItem 은 Tree 안에서 씁니다");
  const level = React.useContext(LevelContext);
  const [open, setOpen] = React.useState(defaultOpen);
  const branch = React.Children.count(children) > 0;

  return (
    <li
      role="treeitem"
      aria-expanded={branch ? open : undefined}
      aria-selected={tree.selected === value}
      tabIndex={tree.tabStop === value ? 0 : -1}
      data-value={value}
      data-slot="tree-item"
      className={cn("lm-tree__item", className)}
      onFocus={(e) => e.target === e.currentTarget && tree.setFocused(value)}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return; // 자식 항목에서 올라온 키는 그 자식 것
        const el = e.currentTarget;
        if (e.key === "ArrowRight" && branch) {
          if (open) el.querySelector<HTMLElement>(ITEM)?.focus();
          else setOpen(true);
        } else if (e.key === "ArrowLeft") {
          if (branch && open) setOpen(false);
          else el.parentElement?.closest<HTMLElement>(ITEM)?.focus();
        } else if (e.key === "Enter" || e.key === " ") {
          tree.select(value);
        } else return;
        e.preventDefault();
        e.stopPropagation();
      }}
      {...props}
    >
      <div
        className="lm-tree__row"
        style={{ "--lm-tree-level": level - 1 } as React.CSSProperties}
        onClick={() => {
          tree.select(value);
          if (branch) setOpen(!open);
        }}
      >
        {branch ? (
          <svg className="lm-tree__chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m6 4 4 4-4 4" />
          </svg>
        ) : (
          <span className="lm-tree__chevron" />
        )}
        {icon}
        <span className="lm-tree__label">{label}</span>
      </div>
      {branch && open && (
        <LevelContext.Provider value={level + 1}>
          <ul role="group" className="lm-tree__group">
            {children}
          </ul>
        </LevelContext.Provider>
      )}
    </li>
  );
}
