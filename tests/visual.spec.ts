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
      // 쇼케이스가 든 구역만 남기고 찍는다 — 위쪽 내용의 높이가 소수점으로 바뀌면 쇼케이스가 반 픽셀 어긋나 글자 가장자리가 달라진다
      // 무대는 붙이지 않고 찍는다 — 붙은(sticky) 요소는 따로 그려져서, 소수점 위치의 글자와 표 줄이 찍을 때마다 1픽셀씩 갈렸다
      // 부품 이름(점선)은 잰 값으로 그리니 빼고 앱만 찍는다
      await page.addStyleTag({ content: ".home > :not(.scenes) { display: none; } .scene-sticky { position: static; } .part-tag { display: none; }" });
      await expect(page.locator(".app")).toHaveScreenshot(`showcase-${design}-${theme}.png`);
    });
  }
}

// 첫 화면의 앱 화면은 붙어 있고, 지나가는 장에 따라 장면이 바뀐다 — 첫 문장(0)에서는 부품 이름이 달려 있다
test("첫 화면 · 내리면 장면이 바뀐다", async ({ page }) => {
  await page.goto("/#/");
  const stage = page.locator(".scene-stage");
  const center = (n: number) => page.locator(".chapter").nth(n).evaluate((el) => el.scrollIntoView({ block: "center" }));
  await expect(stage).toHaveAttribute("data-scene", "0");
  await expect(page.locator(".part-tag").first()).toBeVisible(); // 첫 문장 — 부품 이름
  await center(1);
  await expect(stage).toHaveAttribute("data-scene", "1");
  await expect(page.locator(".part-tag")).toHaveCount(0); // 01 토큰 — 이름을 걷고 색만
  await center(2);
  await expect(stage).toHaveAttribute("data-scene", "2");
  await expect(page.locator(".part-tag").first()).toBeVisible(); // 02 부품
  await center(4);
  await expect(stage).toHaveAttribute("data-scene", "4");
  await expect(page.locator(".shots img")).toHaveCount(24); // 04 검사 — 기준 그림
});
