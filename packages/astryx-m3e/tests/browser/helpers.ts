import type { Locator, Page } from "@playwright/test";

import {
  materialColorRole,
  materialToken,
} from "../../scripts/material-tokens.mjs";

export const SIZES = {
  xs: "xsmall",
  s: "small",
  m: "medium",
  l: "large",
  xl: "xlarge",
} as const;

export const sizes = Object.entries(SIZES) as [
  keyof typeof SIZES,
  (typeof SIZES)[keyof typeof SIZES],
][];

export const px = (value: string): number => Number.parseFloat(value);

/** `#6750a4` as the `rgb()` text a browser computes. */
const toRgb = (value: string): string => {
  const hex =
    value.length === 4 ? value.replaceAll(/[\da-f]/giu, "$&$&") : value;
  const channel = (start: number) =>
    Number.parseInt(hex.slice(start, start + 2), 16);
  return `rgb(${channel(1)}, ${channel(3)}, ${channel(5)})`;
};

/** The computed color a component's color token stands for. */
export const officialColor = (
  file: string,
  name: string,
  mode: "light" | "dark" = "light"
): string =>
  toRgb(
    materialToken(
      mode === "dark" ? "md-sys-color__dark" : "md-sys-color",
      materialColorRole(file, name)
    )
  );

/** Waits until no transition runs on the element or inside it. */
export const settle = async (locator: Locator): Promise<void> => {
  await locator.evaluate(async (element) => {
    // Reading the layout starts the transitions the last change set off.
    element.getBoundingClientRect();
    const root = element.parentElement ?? element;
    await Promise.allSettled(
      root.getAnimations({ subtree: true }).map(({ finished }) => finished)
    );
  });
};

/** Presses the middle of the element and keeps the button down. */
export const press = async (page: Page, locator: Locator): Promise<void> => {
  await locator.hover();
  await page.mouse.down();
  await settle(locator);
};

/** `color-mix()` computes to `color(srgb …)`, even for a plain color. */
const toRgbText = (value: string): string => {
  const mixed = /^color\(srgb (?<channels>[\d. ]+)\)$/u.exec(value)?.groups
    ?.channels;
  return mixed
    ? `rgb(${mixed
        .split(" ")
        .map((part) => Math.round(Number(part) * 255))
        .join(", ")})`
    : value;
};

/** The element's style values, with the drawn corner radius clamped as CSS does. */
export const measure = async (locator: Locator) => {
  const values = await locator.evaluate((element) => {
    const style = getComputedStyle(element);
    const { width, height } = element.getBoundingClientRect();
    const edge = Number.parseFloat(style.borderInlineStartWidth);
    const corner = (value: string) =>
      Math.min(Number.parseFloat(value), height / 2);
    return {
      width,
      height,
      space: Number.parseFloat(style.paddingInlineStart) + edge,
      radius: corner(style.borderStartStartRadius),
      startRadius: corner(style.borderStartStartRadius),
      endRadius: corner(style.borderStartEndRadius),
      transform: style.transform,
      background: style.backgroundColor,
      color: style.color,
      borderColor: style.borderInlineStartColor,
      borderWidth: edge,
      fontSize: style.fontSize,
      lineHeight: style.lineHeight,
      fontWeight: style.fontWeight,
    };
  });
  return { ...values, background: toRgbText(values.background) };
};
