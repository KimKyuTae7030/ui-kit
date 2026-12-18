import { expect, type Page, test } from "@playwright/test";

// 위에 뜨는 부품의 키보드 · 포커스 · 자리 — 그림으로는 못 보는 동작을 확인한다
const stage = (page: Page, example: string) => page.locator(`[data-example="${example}"]`);
const isOpen = (page: Page, selector: string) => page.locator(selector).evaluate((el) => el.matches(":popover-open"));

test("드롭다운 메뉴 · 첫 항목에 포커스, 화살표로 옮기고 Esc 면 버튼으로 돌아간다", async ({ page }) => {
  await page.goto("/#/c/dropdown-menu");
  const trigger = stage(page, "more").getByRole("button", { name: "작업 더 보기" });
  // 아래 자리가 모자라면 위로 뒤집히니 가운데에 두고 잰다 — 글꼴이 늦게 와 줄 높이가 바뀌면 버튼이 밀리니 글꼴을 기다린 다음에
  await page.evaluate(() => document.fonts.ready);
  await trigger.evaluate((el) => el.scrollIntoView({ block: "center" }));
  await trigger.click();
  const menu = page.locator('[role="menu"]:popover-open');
  await expect(menu).toBeVisible();
  await expect(menu.getByRole("menuitem", { name: "이름 바꾸기" })).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(menu.getByRole("menuitem", { name: "복제" })).toBeFocused();
  await page.keyboard.press("End");
  await expect(menu.getByRole("menuitem", { name: "삭제" })).toBeFocused();
  // 버튼 바로 아래, 오른쪽 끝을 맞춰 뜬다 (align="end")
  const [t, m] = [await trigger.boundingBox(), await menu.boundingBox()];
  expect(m!.y).toBeGreaterThanOrEqual(t!.y + t!.height);
  expect(Math.abs(m!.x + m!.width - (t!.x + t!.width))).toBeLessThan(2);
  await page.keyboard.press("Escape");
  await expect(menu).toHaveCount(0);
  await expect(trigger).toBeFocused();
  // 버튼에서 ↓ 로도 연다
  await page.keyboard.press("ArrowDown");
  await expect(page.locator('[role="menu"]:popover-open').getByRole("menuitem", { name: "이름 바꾸기" })).toBeFocused();
});

test("선택 · ↓ 와 Enter 로 고르면 닫히고 버튼에 고른 이름이 보인다", async ({ page }) => {
  await page.goto("/#/c/select");
  const trigger = stage(page, "groups").getByRole("combobox");
  await expect(trigger).toHaveText("프로젝트 고르기");
  await trigger.focus();
  await page.keyboard.press("ArrowDown"); // 버튼에서 ↓ — 열고 첫 항목으로
  await expect(page.getByRole("option", { name: "디자인 시스템" }).last()).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(trigger).toHaveText("웹 앱");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(trigger).toBeFocused();
  // 다시 열면 고른 항목에 포커스
  await trigger.click();
  await expect(page.getByRole("option", { name: "웹 앱" }).last()).toBeFocused();
});

test("콤보박스 · 입력으로 거르고 Enter 로 고른다", async ({ page }) => {
  await page.goto("/#/c/combobox");
  const input = stage(page, "assignee").getByRole("combobox");
  await input.click();
  await input.fill("백엔드");
  const list = page.locator(`#${await input.getAttribute("aria-controls")}`);
  await expect(list.getByRole("option")).toHaveCount(1);
  await page.keyboard.press("Enter");
  await expect(input).toHaveValue("박서연");
  expect(await isOpen(page, `#${await input.getAttribute("aria-controls")}`)).toBe(false);
  // 고른 뒤 다시 눌러 입력하면 고른 이름에 이어 붙지 않고 새로 찾는다
  await input.click();
  await page.keyboard.type("기획");
  await expect(input).toHaveValue("기획");
  await expect(list.getByRole("option")).toHaveCount(1);
});

test("명령 팔레트 · 거르면 맞는 것이 없는 묶음은 숨고, 첫 항목이 고를 자리다", async ({ page }) => {
  await page.goto("/#/c/command");
  const palette = stage(page, "palette");
  const input = palette.getByRole("combobox");
  await input.fill("링크");
  await expect(palette.getByRole("option")).toHaveCount(1);
  await expect(palette.getByText("컴포넌트", { exact: true })).toBeHidden();
  const option = palette.getByRole("option", { name: /링크 복사/ });
  await expect(input).toHaveAttribute("aria-activedescendant", (await option.getAttribute("id"))!);
  await input.fill("없는 것");
  await expect(palette.getByText("맞는 것이 없습니다")).toBeVisible();
});

test("토스트 · 띄우면 보이고 닫기를 누르면 사라진다", async ({ page }) => {
  await page.goto("/#/c/toast");
  await stage(page, "trigger").getByRole("button", { name: "링크 복사" }).click();
  const toaster = page.locator('[data-slot="toaster"]');
  await expect(toaster.getByRole("status")).toContainText("링크를 복사했어요");
  await toaster.getByRole("button", { name: "닫기" }).click();
  await expect(toaster.getByRole("status")).toHaveCount(0);
});

test("확인 대화상자 · 처음 포커스는 취소, 배경을 눌러도 닫히지 않는다", async ({ page }) => {
  await page.goto("/#/c/alert-dialog");
  await stage(page, "confirm").getByRole("button", { name: "프로젝트 삭제" }).click();
  const dialog = page.getByRole("alertdialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("button", { name: "취소" })).toBeFocused();
  await page.mouse.click(5, 5); // 배경
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("시트 · 오른쪽 끝에 붙어 열린다", async ({ page }) => {
  await page.goto("/#/c/sheet");
  await stage(page, "detail").getByRole("button", { name: "작업 상세" }).click();
  const panel = page.locator('[data-slot="sheet-content"][open] .lm-dialog__panel');
  await expect(panel).toBeVisible();
  const box = (await panel.boundingBox())!;
  expect(Math.abs(box.x + box.width - page.viewportSize()!.width)).toBeLessThan(2);
});

test("도구 막대 · 탭 자리는 하나, 안에서는 화살표로 옮긴다", async ({ page }) => {
  await page.goto("/#/c/toolbar");
  const toolbar = stage(page, "format").getByRole("toolbar");
  await expect(toolbar.locator('button[tabindex="0"]')).toHaveCount(1);
  await toolbar.getByRole("button", { name: "굵게" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(toolbar.getByRole("button", { name: "기울임" })).toBeFocused();
  await expect(toolbar.locator('button[tabindex="0"]')).toHaveText("I");
});

test("사이트 검색 · ⌘K 는 키트의 명령 팔레트로 열리고 Enter 로 그 페이지에 간다", async ({ page }) => {
  await page.goto("/#/components");
  const input = page.getByRole("combobox", { name: "검색" });
  // 카드 52개를 그리는 동안 단축키가 아직 걸리지 않았을 수 있다 — 열릴 때까지 다시 누른다(열려 있으면 누르지 않는다)
  await expect(async () => {
    if (!(await input.isVisible())) await page.keyboard.press("ControlOrMeta+k");
    await expect(input).toBeFocused({ timeout: 1000 });
  }).toPass();
  await input.fill("스위치");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#\/c\/switch$/);
});
