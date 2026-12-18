import * as React from "react";

import { cn } from "@/lib/utils";

// 파일 올리기 — 브라우저 <input type="file"> 그대로(키보드 · 화면 읽기 · form 제출). 그 위에 끌어 놓는 자리와 고른 파일 목록을 얹는다.
// 끌어 놓은 파일은 accept · maxSize 로 거르고, 고른 목록은 input 에도 넣어 form 으로 그대로 보낸다
const size = (bytes: number) => {
  const [value, unit] = bytes < 1024 * 1024 ? [bytes / 1024, "KB"] : [bytes / 1024 / 1024, "MB"];
  return `${new Intl.NumberFormat("ko", { maximumFractionDigits: 1 }).format(value)} ${unit}`;
};

// accept="image/*,.pdf" 처럼 쓴 것과 파일을 견준다 — 끌어 놓을 때는 브라우저가 거르지 않는다
const accepts = (accept: string | undefined, file: File) =>
  !accept ||
  accept.split(",").some((rule) => {
    const r = rule.trim().toLowerCase();
    if (r.startsWith(".")) return file.name.toLowerCase().endsWith(r);
    if (r.endsWith("/*")) return file.type.startsWith(r.slice(0, -1));
    return file.type === r;
  });

export function FileUpload({
  accept,
  multiple,
  maxSize,
  description,
  onFilesChange,
  onChange,
  className,
  children = "파일을 끌어 놓거나 눌러서 고르세요",
  ...props
}: Omit<React.ComponentProps<"input">, "type" | "children"> & {
  /** 한 파일의 최대 크기(byte) */
  maxSize?: number;
  /** 고를 수 있는 것 안내 — 예: "PNG · JPG, 5MB 까지" */
  description?: React.ReactNode;
  onFilesChange?: (files: File[]) => void;
  children?: React.ReactNode;
}) {
  const input = React.useRef<HTMLInputElement>(null);
  const [files, setFiles] = React.useState<File[]>([]);
  const [dragging, setDragging] = React.useState(false);
  const [error, setError] = React.useState("");

  const update = (next: File[]) => {
    const transfer = new DataTransfer(); // input 에도 같은 목록을 — form 으로 보낼 때 그대로 간다
    next.forEach((file) => transfer.items.add(file));
    input.current!.files = transfer.files;
    setFiles(next);
    onFilesChange?.(next);
  };
  const add = (picked: File[]) => {
    const rejected = picked.filter((file) => !accepts(accept, file) || (maxSize !== undefined && file.size > maxSize));
    const ok = picked.filter((file) => !rejected.includes(file));
    setError(rejected.length ? `${rejected.map((file) => file.name).join(", ")} — 고를 수 없는 형식이거나 너무 커서 뺐어요` : "");
    update(multiple ? [...files, ...ok] : ok.slice(0, 1));
  };

  return (
    <div data-slot="file-upload" className={cn("lm-file-upload", className)}>
      <label
        className="lm-file-upload__zone"
        data-dragging={dragging || undefined}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          add([...e.dataTransfer.files]);
        }}
      >
        <input
          ref={input}
          type="file"
          accept={accept}
          multiple={multiple}
          className="lm-file-upload__input"
          onChange={(e) => {
            onChange?.(e);
            add([...(e.currentTarget.files ?? [])]);
          }}
          {...props}
        />
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
        </svg>
        <span className="lm-file-upload__title">{children}</span>
        {description && <span className="lm-file-upload__description">{description}</span>}
      </label>
      {error && (
        <p role="alert" className="lm-file-upload__error">
          {error}
        </p>
      )}
      {files.length > 0 && (
        <ul aria-label="고른 파일" className="lm-file-upload__list">
          {files.map((file, i) => (
            <li key={`${file.name}-${file.size}-${i}`}>
              <span className="lm-file-upload__name">{file.name}</span>
              <span className="lm-file-upload__size">{size(file.size)}</span>
              <button
                type="button"
                className="lm-btn lm-btn--ghost lm-btn--icon lm-file-upload__remove"
                aria-label={`${file.name} 빼기`}
                onClick={() => update(files.filter((_, j) => j !== i))}
              >
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                  <path d="m4 4 8 8M12 4l-8 8" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
