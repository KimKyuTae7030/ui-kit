import { Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

export const props = [
  { component: "Field", name: "orientation", type: '"vertical" | "horizontal"', default: '"vertical"', description: "가로면 이름표 · 설명 옆에 스위치 같은 칸이 붙습니다" },
  { component: "Field", name: "data-invalid", type: "boolean", default: "", description: "오류가 있을 때 — 이름표도 빨개집니다. 칸에는 aria-invalid" },
  { component: "FieldLabel", name: "htmlFor", type: "string", default: "", description: "칸의 id — 누르면 칸으로 갑니다" },
  { component: "FieldDescription · FieldError", name: "id", type: "string", default: "", description: "칸의 aria-describedby 로 이어 읽히게 합니다. FieldError 는 role=alert" },
  { component: "FieldSet · FieldLegend", name: "children", type: "ReactNode", default: "", description: "여러 칸을 제목 하나로 묶을 때" },
];

/** 이름표 · 설명 · 오류 — 오류는 무엇이 잘못됐고 어떻게 고치는지 칸 바로 아래에 적습니다. */
export function Form() {
  return (
    <FieldGroup style={{ maxWidth: 360 }}>
      <Field>
        <FieldLabel htmlFor="field-name">이름</FieldLabel>
        <Input id="field-name" defaultValue="박도윤" />
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="field-email">이메일</FieldLabel>
        <Input id="field-email" defaultValue="doyun@" aria-invalid aria-describedby="field-email-error" />
        <FieldError id="field-email-error">@ 뒤에 도메인까지 적어 주세요. 예: name@example.com</FieldError>
      </Field>
      <Field>
        <FieldLabel htmlFor="field-bio">소개</FieldLabel>
        <Textarea id="field-bio" aria-describedby="field-bio-description" />
        <FieldDescription id="field-bio-description">팀원 목록에서 이름 아래에 보입니다.</FieldDescription>
      </Field>
    </FieldGroup>
  );
}

/** 가로 · 묶음 — 설정 화면은 설명 옆에 스위치를 두고, 관련된 줄은 FieldSet 으로 묶습니다. */
export function Settings() {
  return (
    <FieldSet style={{ width: 380 }}>
      <FieldLegend>알림</FieldLegend>
      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel htmlFor="notify-assign">새 작업이 배정되면</FieldLabel>
          <FieldDescription>나에게 배정된 작업만 알립니다.</FieldDescription>
        </FieldContent>
        <Switch id="notify-assign" defaultChecked />
      </Field>
      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel htmlFor="notify-weekly">주간 요약 메일</FieldLabel>
          <FieldDescription>월요일 아침에 지난주 일을 보냅니다.</FieldDescription>
        </FieldContent>
        <Switch id="notify-weekly" />
      </Field>
    </FieldSet>
  );
}
