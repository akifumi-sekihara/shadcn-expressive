import type { ButtonSize } from "@astryxdesign/core/Button";
import { createContext } from "react";

/** The five sizes of M3 Expressive buttons and button groups. */
export type M3Size = "xs" | "s" | "m" | "l" | "xl";

/**
 * The Astryx size each M3 size builds on. Astryx has three, so the theme takes
 * `l` and `xl` from the `data-m3-size` attribute.
 */
export const ASTRYX_SIZE: Record<M3Size, ButtonSize> = {
  xs: "sm",
  s: "md",
  m: "lg",
  l: "lg",
  xl: "lg",
};

/** A group's size, for the buttons in it. */
export const M3SizeContext = createContext<M3Size>("s");
