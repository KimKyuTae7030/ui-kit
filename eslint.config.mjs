// 이 저장소도 키트와 같은 lint 규칙으로 검사한다 — 사이트 · 예시 코드가 토큰만 쓰는지
import tseslint from "typescript-eslint";

import lumen from "./lint/eslint.lumen.mjs";

export default [
  { ignores: ["dist", "node_modules"] },
  { files: ["**/*.{ts,tsx}"], languageOptions: { parser: tseslint.parser } },
  ...lumen,
];
