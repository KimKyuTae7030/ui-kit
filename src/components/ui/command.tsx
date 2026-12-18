import * as React from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

// 찾아서 실행하기 — 입력으로 거르고 ↑ ↓ 로 옮기고 Enter 로 고른다. props 는 shadcn Command 와 같다.
// 포커스는 입력 칸에 두고, 고를 항목은 aria-activedescendant 로 알린다. 맞는 것이 없는 묶음은 CSS(:has)가 숨긴다
const OPTION = '[role="option"]:not([aria-disabled="true"])';

const CommandContext = React.createContext<{
  search: string;
  setSearch: (search: string) => void;
  active: string | null;
  setActive: (id: string | null) => void;
  listId: string;
} | null>(null);

function useCommand() {
  const command = React.useContext(CommandContext);
  if (!command) throw new Error("Command 부품은 Command 안에서 씁니다");
  return command;
}

// 항목에서 찾을 글 — children 안의 글자를 모은다
function textOf(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join(" ");
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

export function Command({ className, onKeyDown, children, ...props }: React.ComponentProps<"div">) {
  const [search, setSearch] = React.useState("");
  const [active, setActive] = React.useState<string | null>(null);
  const listId = `lm-command-${React.useId().replace(/[^\w-]/g, "")}`;
  const root = React.useRef<HTMLDivElement>(null);

  // 찾는 글이 바뀌면 첫 항목부터
  React.useLayoutEffect(() => setActive(root.current!.querySelector(OPTION)?.id ?? null), [search]);

  return (
    <CommandContext.Provider value={{ search, setSearch, active, setActive, listId }}>
      <div
        ref={root}
        data-slot="command"
        className={cn("lm-command", className)}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          const options = [...e.currentTarget.querySelectorAll<HTMLElement>(OPTION)];
          const at = options.findIndex((option) => option.id === active);
          const to = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: options.length - 1 }[e.key];
          if (e.key === "Enter" && options[at]) {
            e.preventDefault();
            options[at].click();
          } else if (to !== undefined && options.length) {
            e.preventDefault();
            const next = options[(to + options.length) % options.length];
            setActive(next.id);
            next.scrollIntoView({ block: "nearest" });
          }
        }}
        {...props}
      >
        {children}
      </div>
    </CommandContext.Provider>
  );
}

export function CommandInput({ className, ...props }: Omit<React.ComponentProps<"input">, "value" | "onChange">) {
  const command = useCommand();
  return (
    <div data-slot="command-input-wrapper" className="lm-command__input">
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
        <path d="M7 12.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11ZM11 11l3.5 3.5" />
      </svg>
      <input
        role="combobox"
        aria-expanded="true"
        aria-controls={command.listId}
        aria-activedescendant={command.active ?? undefined}
        aria-autocomplete="list"
        autoComplete="off"
        data-slot="command-input"
        className={className}
        value={command.search}
        onChange={(e) => command.setSearch(e.target.value)}
        {...props}
      />
    </div>
  );
}

export function CommandList({ className, ...props }: React.ComponentProps<"div">) {
  const command = useCommand();
  return <div role="listbox" id={command.listId} data-slot="command-list" className={cn("lm-command__list", className)} {...props} />;
}

// 맞는 항목이 하나도 없을 때만 보인다 (CSS)
export function CommandEmpty({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="command-empty" className={cn("lm-command__empty", className)} {...props} />;
}

export function CommandGroup({ className, heading, children, ...props }: React.ComponentProps<"div"> & { heading?: React.ReactNode }) {
  const id = React.useId();
  return (
    <div role="group" aria-labelledby={heading ? id : undefined} data-slot="command-group" className={cn("lm-command__group", className)} {...props}>
      {heading && (
        <div id={id} className="lm-command__heading">
          {heading}
        </div>
      )}
      {children}
    </div>
  );
}

export function CommandItem({
  className,
  value,
  keywords = [],
  disabled,
  onSelect,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "onSelect"> & {
  /** 찾을 글 — 없으면 children 의 글자 */
  value?: string;
  keywords?: string[];
  disabled?: boolean;
  onSelect?: (value: string) => void;
}) {
  const command = useCommand();
  const id = `${command.listId}-${React.useId().replace(/[^\w-]/g, "")}`;
  const text = value ?? textOf(children);
  const haystack = [text, ...keywords].join(" ").toLowerCase();
  const words = command.search.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.every((w) => haystack.includes(w))) return null;
  return (
    <div
      id={id}
      role="option"
      aria-selected={command.active === id}
      aria-disabled={disabled || undefined}
      data-slot="command-item"
      className={cn("lm-menu__item", className)}
      onMouseMove={() => !disabled && command.active !== id && command.setActive(id)}
      onClick={() => !disabled && onSelect?.(text)}
      {...props}
    >
      {children}
    </div>
  );
}

export function CommandSeparator({ className, ...props }: React.ComponentProps<"div">) {
  return <div role="separator" data-slot="command-separator" className={cn("lm-menu__separator", className)} {...props} />;
}

export function CommandShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="command-shortcut" className={cn("lm-menu__shortcut", className)} {...props} />;
}

// ⌘K 로 여는 명령 팔레트 — 키트 대화상자 안에 Command 를 둔다. 제목은 화면 읽기 프로그램에만 읽힌다
export function CommandDialog({
  open,
  onOpenChange,
  title = "명령 팔레트",
  description = "찾을 것을 입력하고 Enter 로 고릅니다.",
  className,
  children,
}: {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: string;
  description?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="lm-command-dialog">
        <DialogTitle className="lm-sr-only">{title}</DialogTitle>
        <DialogDescription className="lm-sr-only">{description}</DialogDescription>
        {/* 열릴 때마다 새로 — 지난번에 찾던 글이 남지 않게 */}
        {open && <Command className={className}>{children}</Command>}
      </DialogContent>
    </Dialog>
  );
}
