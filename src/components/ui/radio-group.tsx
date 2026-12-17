import * as React from "react";

import { cn } from "@/lib/utils";

// 브라우저 라디오 그대로 — 같은 name 이라 ↑ ↓ ← → 로 옮기며 고른다
const RadioContext = React.createContext<{ name: string; value?: string; select: (value: string) => void } | null>(null);

export function RadioGroup({
  className,
  name,
  value,
  defaultValue,
  onValueChange,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  name?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}) {
  const auto = React.useId();
  const [own, setOwn] = React.useState(defaultValue);
  const select = (next: string) => {
    if (value === undefined) setOwn(next);
    onValueChange?.(next);
  };
  return (
    <RadioContext.Provider value={{ name: name ?? auto, value: value ?? own, select }}>
      <div role="radiogroup" data-slot="radio-group" className={cn("lm-radio-group", className)} {...props} />
    </RadioContext.Provider>
  );
}

export function RadioGroupItem({
  className,
  value,
  ...props
}: Omit<React.ComponentProps<"input">, "type" | "value" | "name"> & { value: string }) {
  const group = React.useContext(RadioContext);
  if (!group) throw new Error("RadioGroupItem 은 RadioGroup 안에서 씁니다");
  return (
    <input
      type="radio"
      name={group.name}
      value={value}
      checked={group.value === value}
      onChange={() => group.select(value)}
      data-slot="radio-group-item"
      className={cn("lm-radio", className)}
      {...props}
    />
  );
}
