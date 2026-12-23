import type { Locator } from "@playwright/test";
import { expect, test } from "@playwright/test";

import { materialToken } from "../../scripts/material-tokens.mjs";
import { measure, press, px, settle, sizes } from "./helpers";

const boxes = (group: Locator) =>
  group.getByRole("button").evaluateAll((buttons) =>
    buttons.map((button) => {
      const { left, right, width } = button.getBoundingClientRect();
      return { left, right, width };
    })
  );

type Box = Awaited<ReturnType<typeof boxes>>[number];

const at = (list: Box[], index: number): Box => {
  const box = list[index];
  if (!box) {
    throw new Error(`No button at ${index}`);
  }
  return box;
};

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1800, height: 900 });
  await page.goto("./");
  await page.evaluate(() => document.fonts.ready);
});

for (const [size, name] of sizes) {
  test(`standard group ${size}: a press takes room from its neighbors`, async ({
    page,
  }) => {
    const file = `md-comp-button-group-standard-${name}`;
    const group = page.getByTestId(`group-standard-${size}`);
    const growth =
      px(materialToken(file, "pressed-item-width-multiplier")) / 100;
    const rest = await boxes(group);
    expect(at(rest, 1).left - at(rest, 0).right).toBeCloseTo(
      px(materialToken(file, "between-space")),
      1
    );

    for (const index of [0, 1]) {
      const button = group.getByRole("button").nth(index);
      await press(page, button);
      const pressed = await boxes(group);
      const gained = at(rest, index).width * growth;
      expect(at(pressed, index).width - at(rest, index).width).toBeCloseTo(
        gained,
        1
      );
      const neighbors = index === 0 ? [1] : [0, 2];
      for (const neighbor of neighbors) {
        expect(
          at(rest, neighbor).width - at(pressed, neighbor).width
        ).toBeCloseTo(gained / neighbors.length, 1);
      }
      // The group itself keeps its width.
      expect(at(pressed, 2).right).toBeCloseTo(at(rest, 2).right, 1);
      const cut = await group
        .getByRole("button")
        .evaluateAll((buttons) =>
          buttons.some((item) =>
            [item, ...item.querySelectorAll("*")].some(
              (node) =>
                getComputedStyle(node).overflowX !== "visible" &&
                node.scrollWidth > node.clientWidth + 1
            )
          )
        );
      expect(cut).toBe(false);
      await page.mouse.up();
      await settle(button);
    }
  });

  test(`connected group ${size} has the official corners`, async ({ page }) => {
    const file = `md-comp-button-group-connected-${name}`;
    const group = page.getByTestId(`group-connected-${size}`);
    const [left, center, right] = [0, 1, 2].map((index) =>
      group.getByRole("button").nth(index)
    ) as [Locator, Locator, Locator];
    const inner = px(materialToken(file, "inner-corner-corner-size"));
    const outer = px(materialToken(file, "container-height")) / 2;
    const rest = await boxes(group);
    expect(at(rest, 1).left - at(rest, 0).right).toBeCloseTo(
      px(materialToken(file, "between-space")),
      1
    );
    // Selected, so round on both sides, in the same weight as the others.
    const { fontWeight } = await measure(center);
    expect(await measure(left)).toMatchObject({
      fontWeight,
      endRadius: outer,
      startRadius: outer,
    });
    expect(await measure(center)).toMatchObject({
      endRadius: inner,
      startRadius: inner,
    });
    expect(await measure(right)).toMatchObject({
      endRadius: outer,
      startRadius: inner,
    });
    await press(page, right);
    expect(await measure(right)).toMatchObject({
      endRadius: outer,
      startRadius: px(materialToken(file, "pressed-inner-corner-corner-size")),
    });
    await page.mouse.up();
  });
}

test("a group follows a label that changes", async ({ page }) => {
  const group = page.getByTestId("group-standard-s");
  const before = at(await boxes(group), 0).width;
  await group
    .getByRole("button")
    .first()
    .evaluate((button) => {
      const walker = document.createTreeWalker(button, NodeFilter.SHOW_TEXT);
      const text = walker.nextNode();
      if (text) {
        text.nodeValue = "Copy everything";
      }
    });
  await expect
    .poll(async () => at(await boxes(group), 0).width)
    .toBeGreaterThan(before + 20);
});
