import { CodeBlock } from "@/components/ui/code-block";

export const props = [
  { name: "code", type: "string", default: "", description: "보일 코드 — 복사 버튼이 이 글을 그대로 복사합니다" },
  { name: "title", type: "ReactNode", default: "", description: "제목 줄 — 파일 이름이나 ‘터미널’" },
  { name: "...props", type: "figure 속성", default: "", description: "그대로" },
];

/** 파일 — 제목에 파일 이름을 적습니다. 복사 버튼은 코드 전체를 복사합니다. */
export function Snippet() {
  return (
    <CodeBlock
      style={{ width: 460, maxWidth: "100%" }}
      title="settings.tsx"
      code={`<Card>
  <CardHeader>
    <CardTitle>알림</CardTitle>
  </CardHeader>
  <CardContent>
    <Label>
      새 작업 배정 <Switch defaultChecked />
    </Label>
  </CardContent>
</Card>`}
    />
  );
}

/** 명령 한 줄 — 터미널에 붙여 넣을 명령입니다. */
export function Command() {
  return <CodeBlock style={{ width: 460, maxWidth: "100%" }} title="터미널" code="npx shadcn@latest add @lumen/code-block" />;
}
