import * as React from "react";

import { cn } from "@/lib/utils";

// 브라우저 select 그대로 — 모바일에서도 기기 고르기 창이 뜬다. className 은 바깥 틀(너비)에
export function NativeSelect({ className, ...props }: React.ComponentProps<"select">) {
  return (
    <span data-slot="native-select-wrapper" className={cn("lm-select", className)}>
      <select data-slot="native-select" {...props} />
    </span>
  );
}

export function NativeSelectOption(props: React.ComponentProps<"option">) {
  return <option data-slot="native-select-option" {...props} />;
}
