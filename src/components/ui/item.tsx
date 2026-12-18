import * as React from "react";

import { cn } from "@/lib/utils";

// 목록의 한 줄 — 그림 · 제목 · 설명 · 동작. 설정 줄(이름과 스위치), 사람 · 파일 목록에 쓴다. props 는 shadcn Item 과 같다.
// ItemGroup 안에 두면 목록(role=list)과 항목(listitem)으로 읽힌다
const InGroup = React.createContext(false);

export function ItemGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <InGroup.Provider value>
      <div role="list" data-slot="item-group" className={cn("lm-item-group", className)} {...props} />
    </InGroup.Provider>
  );
}

export function Item({
  variant = "default",
  size = "default",
  className,
  ...props
}: React.ComponentProps<"div"> & { variant?: "default" | "outline" | "muted"; size?: "default" | "sm" }) {
  const inGroup = React.useContext(InGroup);
  return <div role={inGroup ? "listitem" : undefined} data-variant={variant} data-size={size} data-slot="item" className={cn("lm-item", className)} {...props} />;
}

export function ItemMedia({ variant = "default", className, ...props }: React.ComponentProps<"div"> & { variant?: "default" | "icon" }) {
  return <div data-variant={variant} data-slot="item-media" className={cn("lm-item__media", className)} {...props} />;
}

export function ItemContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="item-content" className={cn("lm-item__content", className)} {...props} />;
}

export function ItemTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="item-title" className={cn("lm-item__title", className)} {...props} />;
}

export function ItemDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="item-description" className={cn("lm-item__description", className)} {...props} />;
}

export function ItemActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="item-actions" className={cn("lm-item__actions", className)} {...props} />;
}
