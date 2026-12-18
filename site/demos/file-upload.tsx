import { FileUpload } from "@/components/ui/file-upload";

export const props = [
  { name: "accept · multiple · name", type: "input 속성", default: "", description: "브라우저 파일 칸 그대로 — 끌어 놓은 파일도 accept 로 거릅니다" },
  { name: "maxSize", type: "number (byte)", default: "", description: "한 파일의 최대 크기 — 넘으면 빼고 왜 뺐는지 알립니다" },
  { name: "description", type: "ReactNode", default: "", description: "고를 수 있는 것 안내 — 예: PNG · JPG, 5MB 까지" },
  { name: "onFilesChange", type: "(files: File[]) => void", default: "", description: "고른 목록이 바뀔 때 — 목록에서 뺀 것도" },
];

/** 그림 올리기 — 끌어 놓거나 눌러서 고릅니다. 고른 파일은 아래 목록에서 뺄 수 있습니다. */
export function Images() {
  return <FileUpload name="images" accept="image/png,image/jpeg" multiple maxSize={5 * 1024 * 1024} description="PNG · JPG, 한 장에 5MB 까지" />;
}
