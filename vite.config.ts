import { defineConfig } from "vite";

export default defineConfig({
  base: "./", // GitHub Pages 하위 경로(/<저장소>/)에서도 그대로 열린다
  resolve: { alias: { "@": new URL("./src", import.meta.url).pathname } },
  oxc: { jsx: { runtime: "automatic", importSource: "react" } },
});
