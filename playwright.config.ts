import { defineConfig } from "@playwright/test";

// 기준 그림은 리눅스(CI 와 같은 Playwright 도커 이미지)에서 만든다 — pnpm test:visual:update
export default defineConfig({
  testDir: "tests",
  reporter: process.env.CI ? [["html", { open: "never" }], ["list"]] : "list",
  use: { baseURL: "http://localhost:4173" },
  webServer: { command: "pnpm preview", url: "http://localhost:4173", reuseExistingServer: !process.env.CI },
});
