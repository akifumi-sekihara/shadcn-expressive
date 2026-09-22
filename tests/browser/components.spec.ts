import { AxeBuilder } from "@axe-core/playwright";
import { test, expect } from "@playwright/test";

for (const baseline of ["m3e", "nova"]) {
  test.describe(baseline, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(`/fixtures?baseline=${baseline}`);
    });
    test("Nova dimensions, explicit submit and reset", async ({ page }) => {
      for (const [size, height] of Object.entries({
        xs: 24,
        sm: 28,
        default: 32,
        lg: 36,
        "icon-xs": 24,
        "icon-sm": 28,
        icon: 32,
        "icon-lg": 36,
      })) {
        await expect(page.getByTestId(`size-${size}`)).toHaveCSS(
          "height",
          `${height}px`
        );
      }
      await page
        .getByRole("button", { name: "Ordinary button", exact: true })
        .click();
      await expect(page.getByTestId("submits")).toHaveText("0");
      await page.getByRole("button", { name: "Submit form" }).click();
      await expect(page.getByTestId("submits")).toHaveText("1");
      await expect(page.getByTestId("submitted")).toContainText(
        '"name":"Alice"'
      );
      await expect(page.getByTestId("submitted")).toContainText(
        '"agree":"yes"'
      );
      await page.getByLabel("Name", { exact: true }).fill("Bob");
      await page.getByLabel("Controlled input").fill("日本語変換");
      await page.getByRole("button", { name: "Reset form" }).click();
      await expect(page.getByLabel("Name", { exact: true })).toHaveValue(
        "Alice"
      );
      await expect(page.getByLabel("Controlled input")).toHaveValue("初期値");
      await page.getByLabel("Name", { exact: true }).press("Enter");
      await expect(page.getByTestId("submits")).toHaveText("2");
    });
    test("render, ref, link and class overrides", async ({ page }) => {
      await page.getByRole("button", { name: "Ref button" }).click();
      await expect(page.getByTestId("ref-result")).toHaveText("BUTTON");
      await expect(
        page.getByRole("button", { name: "Render function" })
      ).toHaveAttribute("data-render-disabled", "false");
      await expect(
        page.getByRole("link", { name: "Native link" })
      ).toHaveAttribute("href", "#destination");
      await expect(page.getByTestId("override")).toHaveCSS("height", "36px");
      await expect(page.getByTestId("override")).toHaveCSS(
        "border-radius",
        "10px"
      );
    });
    test("dialog Escape, focus return and cancellation", async ({ page }) => {
      const trigger = page.getByRole("button", { name: "Open fixture dialog" });
      await trigger.click();
      await expect(
        page.getByRole("dialog", { name: "Fixture dialog" })
      ).toBeVisible();
      await page.getByLabel("Dialog input").fill("hello");
      await page.keyboard.press("Escape");
      await expect(page.getByRole("dialog")).toHaveCount(0);
      await expect(trigger).toBeFocused();
      await page.getByRole("button", { name: "Cancelled dialog" }).click();
      await expect(page.getByRole("dialog")).toHaveCount(0);
    });
    test("select and combobox keyboard selection", async ({ page }) => {
      await page
        .getByRole("combobox", { name: "Fixture select", exact: true })
        .click();
      await page.getByRole("option", { name: "Beta", exact: true }).click();
      await expect(
        page.getByRole("combobox", { name: "Fixture select", exact: true })
      ).toContainText("Beta");
      await page
        .getByRole("combobox", { name: "Fixture combobox", exact: true })
        .fill("Gam");
      await page
        .getByRole("combobox", { name: "Fixture combobox", exact: true })
        .press("ArrowDown");
      await page.keyboard.press("Enter");
      await expect(
        page.getByRole("combobox", { name: "Fixture combobox", exact: true })
      ).toHaveValue("Gamma");
    });
    test("progress values and indeterminate semantics", async ({ page }) => {
      for (const value of [0, 40, 100]) {
        await expect(
          page.getByRole("progressbar", {
            name: `progress-${value}`,
            exact: true,
          })
        ).toHaveAttribute("aria-valuenow", String(value));
      }
      await expect(
        page.getByRole("progressbar", { name: "progress-null" })
      ).not.toHaveAttribute("aria-valuenow");
      await expect(
        page.getByRole("progressbar", { name: "Custom max" })
      ).toHaveAttribute("aria-valuemax", "200");
      await expect(
        page.getByRole("progressbar", { name: "Custom max" })
      ).toHaveAttribute("aria-valuenow", "50");
    });
    test("toast add update action stack and close", async ({ page }) => {
      await page.getByRole("button", { name: "Add managed toast" }).click();
      await expect(
        page.getByText("Managed notification", { exact: true })
      ).toBeVisible();
      await page
        .getByRole("button", { name: "Update toast", exact: true })
        .click();
      await expect(
        page.getByText("Updated notification", { exact: true })
      ).toBeVisible();
      await page.getByRole("button", { name: "Undo", exact: true }).click();
      await expect(page.getByTestId("event")).toHaveText("undo");
      await page.getByRole("button", { name: "Stack toast" }).click();
      await expect(
        page.getByText("Stack notification", { exact: true })
      ).toBeVisible();
      await page.getByRole("button", { name: "Close managed toast" }).click();
      await expect(
        page.getByText("Updated notification", { exact: true })
      ).toHaveCount(0);
    });
  });
}

test("scalar slider correction, range and eventDetails", async ({ page }) => {
  await page.goto("/fixtures");
  await expect(
    page.getByTestId("slider-scalar").getByRole("slider")
  ).toHaveCount(1);
  await expect(
    page.getByTestId("slider-single").getByRole("slider")
  ).toHaveCount(1);
  await expect(
    page.getByTestId("slider-range").getByRole("slider")
  ).toHaveCount(2);
  await page.getByTestId("slider-scalar").getByRole("slider").focus();
  await page.keyboard.press("ArrowRight");
  await expect(
    page.getByTestId("slider-scalar").getByRole("slider")
  ).toHaveAttribute("aria-valuenow", "41");
  await expect(page.getByTestId("event")).toContainText("number:");
  await page.getByRole("button", { name: "B", exact: true }).click();
  await expect(page.getByTestId("event")).toContainText('["b"]:');
});
test("state className and local/nested portal themes", async ({ page }) => {
  await page.goto("/fixtures");
  await expect(
    page.getByRole("button", { name: "Focusable disabled" })
  ).toHaveCSS("height", "36px");
  await page.getByRole("button", { name: "Focusable disabled" }).focus();
  await expect(
    page.getByRole("button", { name: "Focusable disabled" })
  ).toBeFocused();
  await expect(page.getByTestId("local-brand")).toHaveCSS(
    "background-color",
    "rgb(0, 90, 60)"
  );
  await page.getByRole("button", { name: "Branded dialog" }).click();
  await expect(page.getByRole("dialog", { name: "Branded popup" })).toHaveCSS(
    "background-color",
    "rgb(225, 245, 235)"
  );
  await page.getByRole("combobox", { name: "Nested brand select" }).click();
  expect(
    await page
      .locator('[data-slot="select-content"]')
      .evaluate((el) => getComputedStyle(el).getPropertyValue("--popover"))
  ).toBe("rgb(225, 245, 235)");
});
test("gallery renders, chips remove and overlays operate", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Familiar API"
  );
  await page.getByRole("button", { name: "ダイアログ", exact: true }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "シート", exact: true }).click();
  await expect(
    page.getByRole("dialog", { name: "ワークスペース設定" })
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await page
    .getByRole("button", { name: "ポップオーバー", exact: true })
    .click();
  await expect(page.getByText("ちょっとしたヒント")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByRole("combobox", { name: "トピック" }).fill("開発");
  await page.getByRole("option", { name: "開発", exact: true }).click();
  await expect(page.locator('[data-slot="combobox-chip"]')).toHaveCount(2);
  await page.locator('[data-slot="combobox-chip-remove"]').first().click();
  await expect(page.locator('[data-slot="combobox-chip"]')).toHaveCount(1);
  expect(errors).toEqual([]);
});
for (const mode of ["light", "dark"] as const) {
  test(`gallery accessibility and responsive layout ${mode}`, async ({
    page,
  }) => {
    await page.goto("/");
    if (mode === "dark") {
      await page.getByRole("button", { name: "ダークモード" }).click();
    }
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(results.violations).toEqual([]);
    await page.setViewportSize({ width: 390, height: 844 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth
      )
    ).toBe(true);
    await page.screenshot({
      path: `test-results/gallery-${mode}-mobile.png`,
      fullPage: true,
    });
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.screenshot({
      path: `test-results/gallery-${mode}.png`,
      fullPage: true,
    });
  });
}
test("reduced motion preserves toast placement and stops spinner", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/fixtures");
  await expect(page.getByTestId("spinner")).toHaveCSS("animation-name", "none");
  await page.getByRole("button", { name: "Stack toast" }).click();
  await page.getByRole("button", { name: "Stack toast" }).click();
  await expect(page.locator('[data-slot="toast"]')).toHaveCount(2);
  for (const item of await page.locator('[data-slot="toast"]').all()) {
    await expect(item).toHaveCSS("transition-duration", "0s");
    expect(
      await item.evaluate((el) => getComputedStyle(el).transform)
    ).not.toBe("none");
  }
});
test("standard Calendar Carousel Sidebar mixed with migrated primitives", async ({
  page,
}) => {
  await page.goto("/fixtures");
  await expect(page.getByRole("grid")).toBeVisible();
  await page.getByRole("button", { name: "Next month" }).click();
  await expect(page.getByText("October 2026", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Next slide" }).click();
  await expect(
    page.getByRole("button", { name: "Previous slide" })
  ).toBeEnabled();
  await expect(
    page.getByRole("button", { name: "Dashboard", exact: true })
  ).toBeVisible();
});

test("orientation selectors show tracks, separators and horizontal tabs", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator('[data-slot="slider-track"]').first()).toHaveCSS(
    "height",
    "4px"
  );
  await expect(page.locator('[data-slot="slider-range"]').first()).toHaveCSS(
    "height",
    "4px"
  );
  await expect(page.locator('[data-slot="tabs"]')).toHaveCSS(
    "flex-direction",
    "column"
  );
  await expect(page.locator('[data-slot="tabs-list"]')).toHaveCSS(
    "height",
    "32px"
  );
  await expect(page.locator('[data-slot="separator"]').first()).toHaveCSS(
    "height",
    "1px"
  );
});

test("combobox callback styles stay on the outer group and ref stays on input", async ({
  page,
}) => {
  await page.goto("/fixtures");
  const input = page.getByRole("combobox", {
    name: "Fixture combobox",
    exact: true,
  });
  await input.fill("Al");
  await expect(input.locator("..")).toHaveClass(/ring-2/u);
  await expect(input).not.toHaveClass(/ring-2/u);
  await expect(input).toBeFocused();
  await expect(input).not.toHaveAttribute("data-open");
  await expect(input).toHaveAttribute("data-popup-open", "");
});

test("composition events preserve controlled input and combobox text", async ({
  page,
}) => {
  await page.goto("/fixtures");
  for (const name of ["Controlled input", "Fixture combobox"]) {
    const input = page
      .getByRole("combobox", { name, exact: true })
      .or(page.getByRole("textbox", { name, exact: true }));
    await input.focus();
    await input.dispatchEvent("compositionstart", { data: "" });
    await input.fill("にほんご");
    await input.dispatchEvent("compositionupdate", { data: "にほんご" });
    await expect(input).toHaveValue("にほんご");
    await input.dispatchEvent("compositionend", { data: "日本語" });
    await input.fill("日本語");
    await expect(input).toHaveValue("日本語");
  }
});

test("form submission retains submitter, required validation and checkbox reset", async ({
  page,
}) => {
  await page.goto("/fixtures");
  await page.getByLabel("Name", { exact: true }).fill("");
  await page.getByRole("button", { name: "Submit form" }).click();
  await expect(page.getByTestId("submits")).toHaveText("0");
  await page.getByLabel("Name", { exact: true }).fill("Alice");
  await page.getByRole("checkbox", { name: "Agree", exact: true }).uncheck();
  await page.getByRole("button", { name: "Submit form" }).click();
  await expect(page.getByTestId("submitted")).toContainText('"intent":"save"');
  await expect(page.getByTestId("submitted")).not.toContainText('"agree"');
  await page.getByRole("button", { name: "Reset form" }).click();
  await expect(
    page.getByRole("checkbox", { name: "Agree", exact: true })
  ).toBeChecked();
});

test("popup function className, focus trap, repeated open and outside dismiss", async ({
  page,
}) => {
  await page.goto("/fixtures");
  const trigger = page.getByRole("button", {
    name: "Function composition dialog",
  });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Composed dialog" });
  await expect(dialog).toHaveClass(/bg-secondary/u);
  for (let index = 0; index < 6; index += 1) {
    await page.keyboard.press("Tab");
    await expect
      .poll(() => dialog.evaluate((el) => el.contains(document.activeElement)))
      .toBe(true);
  }
  await page.keyboard.press("Escape");
  await trigger.click();
  await expect(dialog).toBeVisible();
  await page
    .locator('[data-slot="dialog-overlay"]')
    .click({ position: { x: 5, y: 5 } });
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test("vertical ToggleGroup keyboard navigation and Slider geometry", async ({
  page,
}) => {
  await page.goto("/fixtures");
  const group = page.getByRole("group", { name: "Vertical toggles" });
  await expect(group).toHaveCSS("flex-direction", "column");
  await expect(group).toHaveCSS("gap", "8px");
  await expect(group).toHaveCSS("color", "rgb(0, 90, 60)");
  await page.getByRole("button", { name: "Top", exact: true }).focus();
  await page.keyboard.press("ArrowDown");
  await expect(
    page.getByRole("button", { name: "Bottom", exact: true })
  ).toBeFocused();
  const track = page
    .getByRole("slider", { name: "vertical slider", exact: true })
    .locator("../..")
    .locator('[data-slot="slider-track"]');
  await expect(track).toHaveCSS("width", "4px");
});

test("menu checked state, alert cancel and tooltip keyboard dismissal", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "メニュー", exact: true }).click();
  const check = page.getByRole("menuitemcheckbox", { name: "通知を受け取る" });
  await expect(check).toBeChecked();
  await check.click();
  await expect(check).not.toBeChecked();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "確認", exact: true }).click();
  await expect(page.getByRole("alertdialog")).toBeVisible();
  await page.getByRole("button", { name: "キャンセル", exact: true }).click();
  await expect(page.getByRole("alertdialog")).toHaveCount(0);
  const tooltipTrigger = page.getByRole("button", {
    name: "ソースコードの説明",
  });
  await tooltipTrigger.focus();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Shift+Tab");
  await expect(page.getByRole("tooltip")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("tooltip")).toHaveCount(0);
});

test("toast pointer swipe dismisses while preserving stack", async ({
  page,
}) => {
  await page.goto("/fixtures");
  await page.getByRole("button", { name: "Stack toast" }).click();
  const toast = page.locator('[data-slot="toast"]');
  await toast.hover();
  const box = await toast.boundingBox();
  expect(box).not.toBeNull();
  if (!box) {
    throw new Error("Toast missing");
  }
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width + 120, box.y + box.height / 2, {
    steps: 12,
  });
  await page.mouse.up();
  await expect(toast).toHaveCount(0);
});

test("forced colors and 200 percent text retain controls and focus", async ({
  page,
}) => {
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/");
  await page.setViewportSize({ width: 640, height: 900 });
  await page.addStyleTag({ content: "html { font-size: 200%; }" });
  await expect(
    page.getByRole("button", { name: "作成する", exact: true })
  ).toBeVisible();
  await page.getByRole("button", { name: "ダイアログ", exact: true }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "ダイアログ", exact: true })
  ).toBeFocused();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  ).toBe(true);
});
