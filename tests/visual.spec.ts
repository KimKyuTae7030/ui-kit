import { expect, test } from "@playwright/test";

import registry from "../registry.json" with { type: "json" };

// 모든 컴포넌트 × 디자인 3종 × 라이트/다크. 컴포넌트를 레지스트리에 더하면 여기도 자동으로 늘어난다.
const components = registry.items.filter((item) => item.type === "registry:ui").map((item) => item.name);

for (const design of ["lumen", "warm", "mono"]) {
  for (const theme of ["light", "dark"]) {
    for (const name of components) {
      test(`${name} · ${design} · ${theme}`, async ({ page }) => {
        await page.goto(`/?design=${design}&theme=${theme}#/${name}`);
        await expect(page.getByTestId("preview")).toHaveScreenshot(`${name}-${design}-${theme}.png`);
      });
    }
  }
}
