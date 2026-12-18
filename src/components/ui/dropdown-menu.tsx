import * as React from "react";

import { moveFocus, Popover, PopoverContent, PopoverTrigger, usePopover } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

// 동작 몇 개를 버튼 하나에 모은다. 팝오버 위에 지었고, 열리면 첫 항목에 포커스 · 화살표로 옮기고 · 고르면 닫힌다
const ITEM = '[role="menuitem"]:not(:disabled)';

export const DropdownMenu = Popover;

export function DropdownMenuTrigger(props: React.ComponentProps<typeof PopoverTrigger>) {
  return <PopoverTrigger aria-haspopup="menu" data-slot="dropdown-menu-trigger" {...props} />;
}

export function DropdownMenuContent({ className, onKeyDown, ...props }: React.ComponentProps<typeof PopoverContent>) {
  return (
    <PopoverContent
      role="menu"
      data-slot="dropdown-menu-content"
      className={cn("lm-menu", className)}
      onOpenAutoFocus={(content) => content.querySelector<HTMLElement>(ITEM)?.focus()}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        moveFocus(e, ITEM);
      }}
      {...props}
    />
  );
}

export function DropdownMenuItem({
  className,
  variant = "default",
  onSelect,
  onClick,
  ...props
}: React.ComponentProps<"button"> & {
  variant?: "default" | "destructive";
  /** 고를 때 — event.preventDefault() 하면 메뉴가 닫히지 않는다 */
  onSelect?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  const menu = usePopover();
  return (
    <button
      type="button"
      role="menuitem"
      tabIndex={-1}
      onPointerMove={(e) => document.activeElement !== e.currentTarget && e.currentTarget.focus()} // 올린 항목이 곧 포커스 — 강조가 둘 생기지 않게
      data-variant={variant}
      data-slot="dropdown-menu-item"
      className={cn("lm-menu__item", className)}
      onClick={(e) => {
        onClick?.(e);
        onSelect?.(e);
        if (!e.defaultPrevented && !menu.inline) menu.setOpen(false);
      }}
      {...props}
    />
  );
}

export function DropdownMenuLabel({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="dropdown-menu-label" className={cn("lm-menu__label", className)} {...props} />;
}

export function DropdownMenuGroup(props: React.ComponentProps<"div">) {
  return <div role="group" data-slot="dropdown-menu-group" {...props} />;
}

export function DropdownMenuSeparator({ className, ...props }: React.ComponentProps<"div">) {
  return <div role="separator" data-slot="dropdown-menu-separator" className={cn("lm-menu__separator", className)} {...props} />;
}

export function DropdownMenuShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="dropdown-menu-shortcut" className={cn("lm-menu__shortcut", className)} {...props} />;
}
