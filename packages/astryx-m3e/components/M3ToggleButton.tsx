"use client";

import { ToggleButton } from "@astryxdesign/core/ToggleButton";
import type { ToggleButtonProps } from "@astryxdesign/core/ToggleButton";
import { use } from "react";
import type { ReactNode } from "react";

import { ASTRYX_SIZE, M3SizeContext } from "./m3Size";
import type { M3Size } from "./m3Size";

export interface M3ToggleButtonProps extends Omit<
  ToggleButtonProps,
  "elevation" | "size"
> {
  /** The container style. M3 has no text toggle. @default 'filled' */
  variant?: "filled" | "tonal" | "outlined" | "elevated";
  /** The M3 Expressive size. Inside an M3ButtonGroup, the group's. @default 's' */
  size?: M3Size;
  /** The corners while unselected. Selecting swaps them. @default 'round' */
  shape?: "round" | "square";
}

/** An M3 Expressive toggle button, built on Astryx's ToggleButton. */
export const M3ToggleButton = ({
  variant = "filled",
  size: ownSize,
  shape = "round",
  ...props
}: M3ToggleButtonProps): ReactNode => {
  const groupSize = use(M3SizeContext);
  const size = ownSize ?? groupSize;
  return (
    <ToggleButton
      {...props}
      data-m3-shape={shape}
      data-m3-size={size}
      data-m3-variant={variant}
      size={ASTRYX_SIZE[size]}
    />
  );
};
