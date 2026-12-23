import { AxeBuilder } from "@axe-core/playwright";
import type { Locator } from "@playwright/test";
import { expect, test } from "@playwright/test";

import { materialToken } from "../../scripts/material-tokens.mjs";
import { measure, officialColor, px, settle, sizes } from "./helpers";

const SWITCH = "md-comp-switch";
const SLIDER = "md-comp-slider";

const box = async (locator: Locator) => {
  const value = await locator.boundingBox();
  if (!value) {
    throw new Error("The element is not visible");
  }
  return value;
};

test.beforeEach(async ({ page }) => {
  await page.goto("./");
  await page.evaluate(() => document.fonts.ready);
});

test("switch has the official sizes and colors in each state", async ({
  page,
}) => {
  const track = page.locator(".astryx-switch").first();
  const thumb = page.locator(".astryx-switch-thumb").first();
  const expectThumb = async (state: string) => {
    await settle(track);
    const { background, height, width } = await measure(thumb);
    const size = px(
      materialToken(
        SWITCH,
        state.includes("pressed")
          ? "pressed-handle-width"
          : `${state.replace("-hover", "")}-handle-width`
      )
    );
    expect({ background, height, width }).toEqual({
      background: officialColor(SWITCH, `${state}-handle-color`),
      height: size,
      width: size,
    });
  };
  expect(await measure(track)).toMatchObject({
    background: officialColor(SWITCH, "unselected-track-color"),
    borderColor: officialColor(SWITCH, "unselected-track-outline-color"),
    borderWidth: px(materialToken(SWITCH, "track-outline-width")),
    height: px(materialToken(SWITCH, "track-height")),
    width: px(materialToken(SWITCH, "track-width")),
  });
  await expectThumb("unselected");
  await page.getByRole("switch", { name: "Wi-Fi" }).hover();
  await expectThumb("unselected-hover");
  await page.mouse.down();
  await expectThumb("unselected-pressed");
  await page.mouse.up();
  await expect(page.getByRole("switch", { name: "Wi-Fi" })).toBeChecked();
  await expectThumb("selected-hover");
  const selected = await measure(track);
  expect(selected.background).toBe(
    officialColor(SWITCH, "selected-track-color")
  );
  await page.mouse.down();
  await expectThumb("selected-pressed");
  await page.mouse.up();
  await expectThumb("unselected-hover");
  await page.getByRole("switch", { name: "Wi-Fi" }).press("Space");
  await page.mouse.move(0, 0);
  await expectThumb("selected");
});

for (const [size, name] of sizes) {
  test(`slider ${size} has the official track and handle`, async ({ page }) => {
    const file = `md-comp-slider-${name}`;
    const slider = page.getByTestId(`slider-${size}`);
    const track = slider.locator(".astryx-m3-slider-track");
    const active = slider.locator(".astryx-m3-slider-active");
    const handle = slider.locator(".astryx-m3-slider-handle");
    const [trackStyle, handleStyle, activeStyle] = await Promise.all([
      measure(track),
      measure(handle),
      measure(active),
    ]);
    expect(trackStyle).toMatchObject({
      height: px(materialToken(file, "active-track-height")),
      radius: px(materialToken(file, "active-track-shape-leading")),
    });
    expect(handleStyle).toMatchObject({
      background: officialColor(SLIDER, "handle-color"),
      height: px(materialToken(file, "active-handle-height")),
      width: px(materialToken(SLIDER, "handle-width")),
    });
    expect(activeStyle.background).toBe(
      officialColor(SLIDER, "active-track-color")
    );
    const [activeBox, handleBox, afterBox] = await Promise.all([
      box(active),
      box(handle),
      box(slider.locator(".astryx-m3-slider-after")),
    ]);
    const gap = px(materialToken(SLIDER, "active-handle-leading-space"));
    expect(handleBox.x - (activeBox.x + activeBox.width)).toBeCloseTo(gap, 1);
    expect(afterBox.x - (handleBox.x + handleBox.width)).toBeCloseTo(gap, 1);
  });
}

test("slider follows the pointer and the keyboard", async ({ page }) => {
  const slider = page.getByTestId("slider-xs");
  const input = slider.getByRole("slider");
  const handle = slider.locator(".astryx-m3-slider-handle");
  await slider.scrollIntoViewIfNeeded();
  const area = await box(slider.locator(".astryx-m3-slider-control"));
  const middle = area.y + area.height / 2;
  await page.mouse.move(area.x + area.width * 0.25, middle);
  await page.mouse.down();
  await page.mouse.move(area.x + area.width * 0.75, middle, { steps: 5 });
  await expect(input).toHaveValue("75");
  await settle(handle);
  const pressed = await box(handle);
  expect(pressed.width).toBeCloseTo(
    px(materialToken(SLIDER, "pressed-handle-width")),
    1
  );
  expect(
    Math.abs(pressed.x + pressed.width / 2 - (area.x + area.width * 0.75))
  ).toBeLessThan(3);
  await page.mouse.up();
  for (const [key, value] of [
    ["ArrowRight", "76"],
    ["ArrowDown", "75"],
    ["Home", "0"],
    ["End", "100"],
  ] as const) {
    await input.press(key);
    await expect(input).toHaveValue(value);
  }
});

test("slider mirrors in right-to-left pages", async ({ page }) => {
  const slider = page.getByTestId("slider-rtl");
  await slider.scrollIntoViewIfNeeded();
  const area = await box(slider.locator(".astryx-m3-slider-control"));
  const active = await box(slider.locator(".astryx-m3-slider-active"));
  expect(active.x + active.width).toBeCloseTo(area.x + area.width, 1);
  await page.mouse.click(area.x + area.width * 0.9, area.y + area.height / 2);
  await expect(slider.getByRole("slider")).toHaveValue("10");
  await slider.getByRole("slider").press("ArrowLeft");
  await expect(slider.getByRole("slider")).toHaveValue("11");
});

test("centered slider fills from the middle either way", async ({ page }) => {
  const slider = page.getByTestId("slider-center");
  const input = slider.getByRole("slider");
  const active = slider.locator(".astryx-m3-slider-active");
  const area = await box(slider.locator(".astryx-m3-slider-control"));
  const center = area.x + area.width / 2;
  const right = await box(active);
  expect(right.x).toBeGreaterThanOrEqual(center);
  await input.press("Home");
  const left = await box(active);
  expect(left.x + left.width).toBeLessThanOrEqual(center);
});

test("forced colors keep the slider visible", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active" });
  const slider = page.getByTestId("slider-xs");
  const { background } = await measure(
    slider.locator(".astryx-m3-slider-active")
  );
  const after = await measure(slider.locator(".astryx-m3-slider-after"));
  expect(background).not.toBe(after.background);
  expect(after.borderWidth).toBe(1);
});

for (const mode of ["light", "dark"] as const) {
  test(`gallery has no axe violations in ${mode} mode`, async ({ page }) => {
    await page.getByLabel("Dark").setChecked(mode === "dark");
    await settle(page.locator("main"));
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(
      violations.map(({ id, nodes }) => [id, nodes.map(({ html }) => html)])
    ).toEqual([]);
  });
}
