import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, SidebarItem, SidebarTrigger } from "@/components/ui/sidebar";

export const props = [
  { component: "Sidebar", name: "collapsed · defaultCollapsed", type: "boolean", default: "false", description: "접으면 아이콘만 — 이름은 화면 읽기 프로그램에 남습니다" },
  { component: "Sidebar", name: "onCollapsedChange", type: "(collapsed: boolean) => void", default: "", description: "접고 펼 때" },
  { component: "Sidebar", name: "shortcut", type: "boolean", default: "false", description: "⌘/Ctrl+B 로 접고 펴기. 입력 칸 · 편집기 안에서는 그 칸의 단축키를 빼앗지 않습니다" },
  { component: "SidebarItem", name: "icon · badge · active", type: "ReactNode · ReactNode · boolean", default: "", description: "active 면 aria-current=\"page\"" },
  { component: "SidebarGroup", name: "label", type: "ReactNode", default: "", description: "묶음 이름 — 접으면 숨습니다" },
];

const ICON = {
  inbox: "M2.5 9.5h3l1 2h3l1-2h3M3.5 3.5h9l1.5 6v3a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-3l1.5-6Z",
  folder: "M2 4.5a1 1 0 0 1 1-1h3l1.5 1.5H13a1 1 0 0 1 1 1V12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4.5Z",
  calendar: "M2.5 6.5h11M5.5 2v3M10.5 2v3M3.5 3.5h9a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Z",
  team: "M6 7.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM1.5 13.5a4.5 4.5 0 0 1 9 0M11 7a2 2 0 1 0 0-4M12.5 13.5a4 4 0 0 0-2-3.5",
};
const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

function Menu({ collapsed }: { collapsed?: boolean }) {
  return (
    <div style={{ height: 380, display: "flex", border: "1px solid var(--lm-border)", borderRadius: 12, overflow: "hidden" }}>
      <Sidebar aria-label="앱 메뉴" defaultCollapsed={collapsed}>
        <SidebarHeader>
          <span>Lumen Tasks</span>
          <SidebarTrigger />
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem href="#/c/sidebar" icon={<Icon d={ICON.inbox} />} badge={3} active>
              받은 작업
            </SidebarItem>
            <SidebarItem href="#/c/sidebar" icon={<Icon d={ICON.folder} />}>
              프로젝트
            </SidebarItem>
            <SidebarItem href="#/c/sidebar" icon={<Icon d={ICON.calendar} />}>
              캘린더
            </SidebarItem>
          </SidebarGroup>
          <SidebarGroup label="팀">
            <SidebarItem href="#/c/sidebar" icon={<Icon d={ICON.team} />}>
              디자인 시스템
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <Avatar>
            <AvatarFallback>도윤</AvatarFallback>
          </Avatar>
          <span>도윤</span>
        </SidebarFooter>
      </Sidebar>
      <div style={{ flex: 1, padding: 20, color: "var(--lm-muted)" }}>본문</div>
    </div>
  );
}

/** 앱 메뉴 — 묶음 · 지금 페이지 · 개수 표시, 아래에 나. 왼쪽 위 버튼으로 접습니다. */
export function Basic() {
  return (
    <div style={{ width: 520, maxWidth: "100%" }}>
      <Menu />
    </div>
  );
}

/** 접힌 메뉴 — 아이콘만 남습니다. 이름은 화면 읽기 프로그램이 그대로 읽습니다. */
export function Collapsed() {
  return (
    <div style={{ width: 360, maxWidth: "100%" }}>
      <Menu collapsed />
    </div>
  );
}
