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
      await page.addStyleTag({ content: ".home > :not(.use) { display: none; }" });
      await expect(page.locator(".app")).toHaveScreenshot(`showcase-${design}-${theme}.png`);
    });
  }
}

// 첫 화면 — 같은 요청 세 번: 규칙 없이는 값이 제각각, 규칙으로 바꾸면 세 장 모두 실제 키트 부품
test("첫 화면 · 같은 요청 세 번은 규칙으로 바꾸면 키트 부품으로 같아진다", async ({ page }) => {
  await page.goto("/#/");
  const tries = page.locator(".tries");
  await expect(tries.locator(".try-card--1, .try-card--2, .try-card--3")).toHaveCount(3);
  await expect(tries.locator("figcaption")).toContainText("다른 화면");
  await tries.getByRole("radio", { name: "Lumen 규칙으로" }).click();
  await expect(tries.locator('[data-slot="card"]')).toHaveCount(3);
  await expect(tries.locator('[role="switch"]')).toHaveCount(6);
  await expect(tries.locator("figcaption")).toContainText("같은 화면");
});

// 컴포넌트 페이지의 ‘언제 쓰나’는 AI 고르기 표(ai/SKILL.md)에서 — 쓸 때와, 대신 다른 것을 쓸 때
test("컴포넌트 페이지 · 언제 쓰나는 AI 고르기 표에서 나온다", async ({ page }) => {
  await page.goto("/#/c/switch");
  const when = page.locator("#when").locator("..");
  await expect(when).toContainText("켜면 바로 반영되는 설정");
  await expect(when).toContainText("저장해야 반영되는 선택");
  await when.getByRole("link", { name: "체크박스" }).click();
  await expect(page).toHaveURL(/#\/c\/checkbox$/);
});

// AI 규칙 — 고르기 표는 ai/SKILL.md 그대로. 모든 줄의 ‘쓸 것’이 컴포넌트 문서로 이어지고(표를 고쳐도 이름이 맞는지), 찾으면 줄어든다
test("AI 규칙 · 고르기 표의 쓸 것은 모두 컴포넌트 문서로 이어진다", async ({ page }) => {
  await page.goto("/#/ai");
  const rows = page.locator(".pick-full tbody tr");
  const count = await rows.count();
  expect(count).toBeGreaterThan(20);
  await expect(page.locator(".pick-full tbody td:nth-child(2) a")).toHaveCount(count);
  await page.getByRole("searchbox", { name: "고르기 표에서 찾기" }).fill("확인");
  await expect(rows).toHaveCount(1);
  await rows.getByRole("link", { name: "AlertDialog" }).click();
  await expect(page).toHaveURL(/#\/c\/alert-dialog$/);
});
