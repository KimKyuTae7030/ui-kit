import { expect, type Page, test } from "@playwright/test";

// 업무 화면 부품의 키보드 · 포커스 · form — 그림으로는 못 보는 동작을 확인한다
const stage = (page: Page, example: string) => page.locator(`[data-example="${example}"]`);
const focusedText = (page: Page) => page.evaluate(() => (document.activeElement?.querySelector(".lm-tree__label") ?? document.activeElement)?.textContent ?? "");

test("트리 · ↑ ↓ 로 다니고 → 로 펴고 ← 로 부모로, 탭 자리는 하나", async ({ page }) => {
  await page.goto("/#/c/tree");
  const tree = stage(page, "files").getByRole("tree");
  await expect(tree.locator('[tabindex="0"]')).toHaveCount(1);
  await tree.getByRole("treeitem", { name: /tree\.tsx/ }).focus();
  await page.keyboard.press("ArrowDown");
  expect(await focusedText(page)).toBe("styles");
  await page.keyboard.press("ArrowRight"); // 펴기
  await expect(tree.getByRole("treeitem", { name: /styles/ })).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("ArrowRight"); // 첫 자식으로
  expect(await focusedText(page)).toBe("lumen.css");
  await page.keyboard.press("ArrowLeft"); // 부모로
  expect(await focusedText(page)).toBe("styles");
  await page.keyboard.press("Enter");
  await expect(tree.locator('[aria-selected="true"]')).toHaveAttribute("data-value", "styles");
});

test("날짜 선택 · 열면 고른 날에 포커스, 키로 옮겨 Enter 로 고르면 닫히고 form 에 값", async ({ page }) => {
  await page.goto("/#/c/date-picker");
  const example = stage(page, "picker");
  const trigger = example.locator(".lm-date-picker"); // 고른 날에 따라 이름이 바뀌니 자리로 찾는다
  await trigger.click();
  const calendar = page.locator(".lm-date-picker__content:popover-open"); // 같은 날짜 버튼이 아래 ‘달력만’ 예시에도 있다
  await expect(calendar.getByRole("button", { name: "2026년 12월 24일 목요일" })).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("PageDown");
  await expect(calendar.getByRole("button", { name: "2027년 2월 1일 월요일" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(trigger).toBeFocused();
  await expect(trigger).toContainText("2027");
  await expect(example.locator('input[name="due"]')).toHaveValue("2027-02-01");
});

test("파일 올리기 · 맞지 않는 형식은 빼고 알리고, 목록에서 빼면 form 에서도 빠진다", async ({ page }) => {
  await page.goto("/#/c/file-upload");
  const upload = stage(page, "images");
  const input = upload.locator('input[type="file"]');
  await input.setInputFiles([
    { name: "화면.png", mimeType: "image/png", buffer: Buffer.alloc(2048) },
    { name: "메모.txt", mimeType: "text/plain", buffer: Buffer.alloc(10) },
  ]);
  await expect(upload.getByRole("listitem")).toHaveCount(1);
  await expect(upload.getByRole("alert")).toContainText("메모.txt");
  expect(await input.evaluate((el: HTMLInputElement) => el.files?.length)).toBe(1);
  await upload.getByRole("button", { name: "화면.png 빼기" }).click();
  await expect(upload.getByRole("listitem")).toHaveCount(0);
  expect(await input.evaluate((el: HTMLInputElement) => el.files?.length)).toBe(0);
});

test("차트 · 포커스를 두고 ← → 로 값을 읽고, 모든 값은 표로도 있다", async ({ page }) => {
  await page.goto("/#/c/chart");
  const bars = stage(page, "bars");
  await bars.locator("svg").focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await expect(bars.getByRole("status")).toContainText("7");
  await expect(bars.getByRole("status")).toContainText("화");
  await bars.getByText("표로 보기").click();
  await expect(bars.getByRole("row")).toHaveCount(5);
});

test("사이드바 · 접으면 아이콘만 남지만 링크 이름은 그대로", async ({ page }) => {
  await page.goto("/#/c/sidebar");
  const menu = stage(page, "basic");
  await menu.getByRole("button", { name: "메뉴 접기" }).click();
  await expect(menu.getByRole("navigation")).toHaveAttribute("data-collapsed", "true");
  await expect(menu.getByRole("link", { name: /받은 작업/ })).toHaveAttribute("aria-current", "page");
  await expect(menu.getByRole("button", { name: "메뉴 펴기" })).toHaveAttribute("aria-expanded", "false");
});
