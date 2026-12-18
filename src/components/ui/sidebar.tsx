import * as React from "react";

import { cn } from "@/lib/utils";

// 앱 왼쪽 메뉴 — nav 안의 링크 목록. 지금 페이지는 aria-current="page".
// 접으면 아이콘만 남고 이름은 화면 읽기 프로그램에 그대로 읽힌다. shortcut 을 켜면 ⌘/Ctrl+B 로 접고 펴는데,
// 입력 칸 · 편집기 안에서는 그 칸의 단축키(굵게)를 빼앗지 않는다
const SidebarContext = React.createContext<{ collapsed: boolean; setCollapsed: (collapsed: boolean) => void } | null>(null);

function useSidebar() {
  const sidebar = React.useContext(SidebarContext);
  if (!sidebar) throw new Error("Sidebar 부품은 Sidebar 안에서 씁니다");
  return sidebar;
}

export function Sidebar({
  collapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  shortcut = false,
  className,
  ...props
}: React.ComponentProps<"nav"> & {
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  /** ⌘/Ctrl+B 로 접고 펴기 — 앱에 사이드바가 하나일 때 켠다 */
  shortcut?: boolean;
}) {
  const [own, setOwn] = React.useState(defaultCollapsed);
  const current = collapsed ?? own;
  const setCollapsed = (next: boolean) => {
    if (collapsed === undefined) setOwn(next);
    onCollapsedChange?.(next);
  };
  const latest = React.useRef(() => setCollapsed(!current));
  latest.current = () => setCollapsed(!current);

  React.useEffect(() => {
    if (!shortcut) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "b" || !(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey) return;
      if ((e.target as HTMLElement).closest?.('input, textarea, select, [contenteditable]:not([contenteditable="false"])')) return;
      e.preventDefault();
      latest.current();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [shortcut]);

  return (
    <SidebarContext.Provider value={{ collapsed: current, setCollapsed }}>
      <nav data-collapsed={current || undefined} data-slot="sidebar" className={cn("lm-sidebar", className)} {...props} />
    </SidebarContext.Provider>
  );
}

export function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-header" className={cn("lm-sidebar__header", className)} {...props} />;
}

export function SidebarContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-content" className={cn("lm-sidebar__content", className)} {...props} />;
}

export function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-footer" className={cn("lm-sidebar__footer", className)} {...props} />;
}

export function SidebarGroup({ label, className, children, ...props }: React.ComponentProps<"div"> & { label?: React.ReactNode }) {
  const id = React.useId();
  return (
    <div role="group" aria-labelledby={label ? id : undefined} data-slot="sidebar-group" className={cn("lm-sidebar__group", className)} {...props}>
      {label && (
        <div id={id} className="lm-sidebar__group-label">
          {label}
        </div>
      )}
      <ul className="lm-sidebar__menu">{children}</ul>
    </div>
  );
}

export function SidebarItem({
  icon,
  badge,
  active,
  className,
  children,
  ...props
}: React.ComponentProps<"a"> & { icon?: React.ReactNode; badge?: React.ReactNode; active?: boolean }) {
  return (
    <li>
      <a aria-current={active ? "page" : undefined} data-slot="sidebar-item" className={cn("lm-sidebar__link", className)} {...props}>
        {icon}
        <span className="lm-sidebar__label">{children}</span>
        {badge !== undefined && <span className="lm-sidebar__badge">{badge}</span>}
      </a>
    </li>
  );
}

export function SidebarTrigger({ className, ...props }: React.ComponentProps<"button">) {
  const { collapsed, setCollapsed } = useSidebar();
  return (
    <button
      type="button"
      aria-expanded={!collapsed}
      aria-label={collapsed ? "메뉴 펴기" : "메뉴 접기"}
      data-slot="sidebar-trigger"
      className={cn("lm-btn lm-btn--ghost lm-btn--icon lm-sidebar__trigger", className)}
      onClick={() => setCollapsed(!collapsed)}
      {...props}
    >
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2.5" width="12" height="11" rx="2" />
        <path d="M6 2.5v11" />
      </svg>
    </button>
  );
}
