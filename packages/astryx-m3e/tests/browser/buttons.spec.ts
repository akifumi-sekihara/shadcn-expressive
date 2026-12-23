import { expect, test } from "@playwright/test";

import { materialToken } from "../../scripts/material-tokens.mjs";
import { measure, officialColor, press, px, settle, sizes } from "./helpers";

const VARIANTS = ["filled", "tonal", "outlined", "elevated", "text"] as const;
const TOGGLES = ["filled", "tonal", "outlined", "elevated"] as const;
const CLEAR = "rgba(0, 0, 0, 0)";

test.beforeEach(async ({ page }) => {
  await page.goto("./");
  await page.evaluate(() => document.fonts.ready);
});

for (const [size, name] of sizes) {
  const file = `md-comp-button-${name}`;

  test(`button ${size} has the official size and press shape`, async ({
    page,
  }) => {
    const button = page.getByTestId(`button-${size}`);
    const height = px(materialToken(file, "container-height"));
    expect(await measure(button)).toMatchObject({
      height,
      radius: height / 2,
      space: px(materialToken(file, "leading-space")),
    });
    await press(page, button);
    expect(await measure(button)).toMatchObject({
      height,
      radius: px(materialToken(file, "pressed-container-shape")),
      transform: "none",
    });
    await page.mouse.up();
    await settle(button);
    const released = await measure(button);
    expect(released.radius).toBe(height / 2);
  });
}

for (const variant of VARIANTS) {
  test(`${variant} button has the official colors`, async ({ page }) => {
    const file = `md-comp-button-${variant}`;
    const hasFill = variant !== "outlined" && variant !== "text";
    for (const mode of ["light", "dark"] as const) {
      await page.getByLabel("Dark").setChecked(mode === "dark");
      const button = page.getByTestId(`button-${variant}`);
      await settle(button);
      const style = await measure(button);
      expect(style.color).toBe(officialColor(file, "label-text-color", mode));
      expect(style.background).toBe(
        hasFill ? officialColor(file, "container-color", mode) : CLEAR
      );
      if (variant === "outlined") {
        expect(style.borderColor).toBe(
          officialColor(file, "outline-color", mode)
        );
      }
    }
  });
}

test("disabled buttons fade the label to 38%", async ({ page }) => {
  for (const variant of VARIANTS) {
    const style = await measure(page.getByTestId(`disabled-${variant}`));
    expect(style.color, variant).toMatch(/ \/ 0\.38\)$/u);
    if (variant !== "outlined" && variant !== "text") {
      expect(style.background, variant).toMatch(/ \/ 0\.1\)$/u);
    }
  }
});

test("square button starts at the official corner", async ({ page }) => {
  const style = await measure(page.getByTestId("button-square"));
  expect(style.radius).toBe(
    px(materialToken("md-comp-button-small", "container-shape-square"))
  );
});

for (const variant of TOGGLES) {
  test(`${variant} toggle changes shape and color`, async ({ page }) => {
    const file = `md-comp-button-${variant}`;
    const toggle = page.getByTestId(`unselected-${variant}`);
    const before = await measure(toggle);
    expect(before.radius).toBe(20);
    expect(before.color).toBe(
      officialColor(file, "unselected-label-text-color")
    );
    expect(before.background).toBe(
      variant === "outlined"
        ? CLEAR
        : officialColor(file, "unselected-container-color")
    );

    await toggle.click();
    await page.mouse.move(0, 0);
    await settle(toggle);
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    const after = await measure(toggle);
    expect(after.radius).toBe(
      px(
        materialToken("md-comp-button-small", "selected-container-shape-round")
      )
    );
    expect(after.color).toBe(officialColor(file, "selected-label-text-color"));
    expect(after.background).toBe(
      officialColor(file, "selected-container-color")
    );
    expect(after.fontWeight).toBe(before.fontWeight);
    expect(after.width).toBeCloseTo(before.width, 1);
  });
}

test("forced colors keep button edges and the selected state", async ({
  page,
}) => {
  await page.emulateMedia({ forcedColors: "active" });
  const filled = await measure(page.getByTestId("button-filled"));
  expect(filled.borderWidth).toBe(1);
  expect(filled.borderColor).not.toBe(filled.background);
  const selected = await measure(page.getByTestId("toggle-filled"));
  const unselected = await measure(page.getByTestId("unselected-filled"));
  expect(selected.background).not.toBe(unselected.background);
  expect(selected.background).not.toBe(
    officialColor("md-comp-button-filled", "container-color")
  );
});
