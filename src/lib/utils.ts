import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// shadcn 기본 utils 와 같다 — 받는 프로젝트는 자기 것을 쓴다(registryDependencies "utils")
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
