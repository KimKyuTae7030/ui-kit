import * as React from "react";

import { cn } from "@/lib/utils";

// 브라우저 <details> 그대로. type="single" 이면 같은 name 을 줘서 하나를 열면 나머지가 닫힌다
const AccordionName = React.createContext<string | undefined>(undefined);

export function Accordion({
  className,
  type = "single",
  ...props
}: React.ComponentProps<"div"> & { type?: "single" | "multiple" }) {
  const name = React.useId();
  return (
    <AccordionName.Provider value={type === "single" ? name : undefined}>
      <div data-slot="accordion" className={cn("lm-accordion", className)} {...props} />
    </AccordionName.Provider>
  );
}

export function AccordionItem({ className, ...props }: React.ComponentProps<"details">) {
  const name = React.useContext(AccordionName);
  return <details name={name} data-slot="accordion-item" className={cn("lm-accordion__item", className)} {...props} />;
}

export function AccordionTrigger({ className, ...props }: React.ComponentProps<"summary">) {
  return <summary data-slot="accordion-trigger" className={cn("lm-accordion__trigger", className)} {...props} />;
}

export function AccordionContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="accordion-content" className={cn("lm-accordion__content", className)} {...props} />;
}
