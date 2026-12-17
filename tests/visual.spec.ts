import { expect, test } from "@playwright/test";

import registry from "../registry.json" with { type: "json" };

// 컴포넌트 페이지의 예시 무대 전부 + 첫 화면 쇼케이스를 디자인 3종 × 라이트/다크로 찍는다.
// 컴포넌트 · 예시를 더하면 여기도 저절로 늘어난다.
const components = registry.items.filter((item) => item.type === "registry:ui").map((item) => item.name);

for (const design of ["lumen", "warm", "mono"]) {
  for (const theme of ["light", "dark"]) {
    for (const name of components) {
      test(`${name} · ${design} · ${theme}`, async ({ page }) => {
        await page.goto(`/?design=${design}&theme=${theme}#/c/${name}`);
        const stages = page.locator("[data-example]");
        await expect(stages.first()).toBeVisible();
        for (const stage of await stages.all()) {
          const id = await stage.getAttribute("data-example");
          await expect.soft(stage).toHaveScreenshot(`${name}-${id}-${design}-${theme}.png`);
        }
      });
    }

    test(`쇼케이스 · ${design} · ${theme}`, async ({ page }) => {
      await page.goto(`/?design=${design}&theme=${theme}#/`);
      // 쇼케이스만 남기고 찍는다 — 위쪽 내용의 높이가 소수점으로 바뀌면 쇼케이스가 반 픽셀 어긋나 글자 가장자리가 달라진다
      await page.addStyleTag({ content: ".home > :not(.showcase-stage) { display: none; }" });
      await expect(page.locator(".app")).toHaveScreenshot(`showcase-${design}-${theme}.png`);
    });
  }
}
