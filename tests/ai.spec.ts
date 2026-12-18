import { expect, test } from "@playwright/test";

// AI 화면 부품의 키보드 · 읽기 · 복사 — 그림으로는 못 보는 동작을 확인한다
const stage = (page: import("@playwright/test").Page, example: string) => page.locator(`[data-example="${example}"]`);

test("프롬프트 입력 · Shift+Enter 는 줄바꿈, Enter 는 보내고 칸을 비운다", async ({ page }) => {
  await page.goto("/#/c/prompt-input");
  const send = stage(page, "send");
  const field = send.getByRole("textbox", { name: "AI에게 부탁하기" });
  await field.click();
  await page.keyboard.type("첫 줄");
  await page.keyboard.press("Shift+Enter");
  await page.keyboard.type("둘째 줄");
  await expect(field).toHaveValue("첫 줄\n둘째 줄");
  await page.keyboard.press("Enter");
  await expect(field).toHaveValue("");
  await expect(send.getByRole("log")).toContainText("첫 줄");
});

test("프롬프트 입력 · @ 를 치면 목록이 뜨고, 거른 뒤 Enter 로 넣는다", async ({ page }) => {
  await page.goto("/#/c/prompt-input");
  const field = stage(page, "mention").getByRole("textbox");
  await field.click();
  await page.keyboard.press("End");
  await page.keyboard.type("@");
  const list = page.locator('[role="listbox"]:popover-open');
  await expect(list.getByRole("option")).toHaveCount(4);
  await page.keyboard.type("지");
  await expect(list.getByRole("option")).toHaveCount(1);
  await page.keyboard.press("Enter");
  await expect(field).toHaveValue("이 화면 검토를 @지우 ");
  await expect(list).toHaveCount(0);
  // ↓ 로 옮기면 칸이 고를 항목을 알리고, Esc 로 닫는다
  await page.keyboard.type("@");
  await page.keyboard.press("ArrowDown");
  await expect(field).toHaveAttribute("aria-activedescendant", /-1$/);
  await page.keyboard.press("Escape");
  await expect(list).toHaveCount(0);
});

test("출처 · 번호 칩은 ‘출처 1: 이름’으로 읽히고 그 출처로 간다", async ({ page }) => {
  await page.goto("/#/c/citation");
  const chip = stage(page, "answer").getByRole("link", { name: "출처 1: 스위치 — 언제 쓰나" });
  await expect(chip).toHaveText("1");
  await expect(chip).toHaveAttribute("href", "#/c/switch");
});

test("코드 블록 · 복사를 누르면 코드 전체가 복사되고 버튼이 알려 준다", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/#/c/code-block");
  const block = stage(page, "command");
  await block.getByRole("button", { name: "복사" }).click();
  await expect(block.getByRole("button")).toHaveText("복사했어요");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("npx shadcn@latest add @lumen/code-block");
});
