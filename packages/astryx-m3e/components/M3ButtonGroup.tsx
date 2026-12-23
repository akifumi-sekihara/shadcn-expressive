"use client";

import { ButtonGroup } from "@astryxdesign/core/ButtonGroup";
import type { ButtonGroupProps } from "@astryxdesign/core/ButtonGroup";
import { useEffect, useImperativeHandle, useRef } from "react";
import type { ReactNode } from "react";

import { ASTRYX_SIZE, M3SizeContext } from "./m3Size";
import type { M3Size } from "./m3Size";

/** How much of its width a pressed button gains (pressed-item-width-multiplier). */
const PRESSED_GROWTH = 0.15;

const PROPERTIES = [
  "--m3-item-width",
  "--m3-item-grow",
  "--m3-item-give-previous",
  "--m3-item-give-next",
];

/**
 * Writes each button's resting width, and the room it gains or gives, as
 * properties the theme's press rules read. The press itself stays in CSS.
 */
const measure = (group: HTMLElement) => {
  const items = [...group.children].filter(
    (child): child is HTMLElement => child instanceof HTMLElement
  );
  for (const item of items) {
    for (const property of PROPERTIES) {
      item.style.removeProperty(property);
    }
    item.style.transition = "none";
  }
  const widths = items.map((item) => item.getBoundingClientRect().width);
  // What the button at `index` takes from each of its neighbors.
  const taken = (index: number) => {
    const growth = (widths[index] ?? 0) * PRESSED_GROWTH;
    const isMiddle = index > 0 && index < items.length - 1;
    return isMiddle ? growth / 2 : growth;
  };
  for (const [index, item] of items.entries()) {
    const width = widths[index] ?? 0;
    item.style.setProperty("--m3-item-width", `${width}px`);
    if (items.length > 1) {
      item.style.setProperty("--m3-item-grow", `${width * PRESSED_GROWTH}px`);
      item.style.setProperty(
        "--m3-item-give-previous",
        `${taken(index - 1)}px`
      );
      item.style.setProperty("--m3-item-give-next", `${taken(index + 1)}px`);
    }
  }
  // Settle the new width before transitions come back.
  group.getBoundingClientRect();
  for (const item of items) {
    item.style.removeProperty("transition");
  }
};

export interface M3ButtonGroupProps extends Omit<
  ButtonGroupProps,
  "elevation" | "orientation" | "size"
> {
  /**
   * `standard` spaces the buttons out, and a pressed one pushes its neighbors.
   * `connected` joins them with small inner corners.
   * @default 'standard'
   */
  variant?: "standard" | "connected";
  /** The size of every button in the group. @default 's' */
  size?: M3Size;
}

/** An M3 Expressive button group, built on Astryx's ButtonGroup. */
export const M3ButtonGroup = ({
  variant = "standard",
  size = "s",
  children,
  ref,
  ...props
}: M3ButtonGroupProps): ReactNode => {
  const groupRef = useRef<HTMLDivElement>(null);
  useImperativeHandle<HTMLDivElement | null, HTMLDivElement | null>(
    ref,
    () => groupRef.current
  );

  useEffect(() => {
    const group = groupRef.current;
    if (variant !== "standard" || !group) {
      return;
    }
    let isMounted = true;
    const update = () => {
      if (isMounted) {
        measure(group);
      }
    };
    update();
    // A label, an icon, a size or a late web font changes the resting widths.
    const observer = new MutationObserver(update);
    observer.observe(group, {
      attributeFilter: ["data-m3-size"],
      characterData: true,
      childList: true,
      subtree: true,
    });
    const updateWithFonts = async () => {
      await document.fonts.ready;
      update();
    };
    void updateWithFonts();
    return () => {
      isMounted = false;
      observer.disconnect();
      for (const item of group.children) {
        if (item instanceof HTMLElement) {
          for (const property of PROPERTIES) {
            item.style.removeProperty(property);
          }
        }
      }
    };
  }, [variant]);

  return (
    <M3SizeContext value={size}>
      <ButtonGroup
        {...props}
        data-m3-group={variant}
        data-m3-size={size}
        ref={groupRef}
        size={ASTRYX_SIZE[size]}
      >
        {children}
      </ButtonGroup>
    </M3SizeContext>
  );
};
