import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export const props = [
  { component: "AvatarImage", name: "src · alt", type: "string", default: "", description: "그림. 못 불러오면 숨고 AvatarFallback 이 보입니다" },
  { component: "AvatarFallback", name: "children", type: "ReactNode", default: "", description: "머리글자" },
  { component: "Avatar", name: "className", type: "string", default: "", description: "크기를 바꿀 때 (기본 32px)" },
];

const photo =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' fill='%2394a3b8'/><circle cx='16' cy='13' r='6' fill='%23e2e8f0'/><rect x='6' y='22' width='20' height='14' rx='7' fill='%23e2e8f0'/></svg>";

/** 그림 · 머리글자 — 그림이 없거나 못 불러오면 머리글자가 보입니다. 세 번째는 불러올 수 없는 그림입니다. */
export function Basic() {
  return (
    <>
      <Avatar>
        <AvatarImage src={photo} alt="김하늘" />
        <AvatarFallback>하늘</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>민준</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="data:image/png;base64," alt="이서연" />
        <AvatarFallback>서연</AvatarFallback>
      </Avatar>
    </>
  );
}
