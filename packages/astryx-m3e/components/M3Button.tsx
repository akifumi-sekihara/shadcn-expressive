"use client";

import { Button } from "@astryxdesign/core/Button";
import type { ButtonProps, ButtonVariant } from "@astryxdesign/core/Button";
import { use } from "react";
import type { ReactNode } from "react";

import { ASTRYX_SIZE, M3SizeContext } from "./m3Size";
import type { M3Size } from "./m3Size";

declare module "@astryxdesign/core/Button" {
  // Astryx reads its variant names from this interface, so an app can add some.
  // oxlint-disable-next-line typescript/consistent-type-definitions
  interface ButtonVariantMap {
    outlined: true;
    elevated: true;
  }
}

const ASTRYX_VARIANT = {
  filled: "primary",
  tonal: "secondary",
  outlined: "outlined",
  elevated: "elevated",
  text: "ghost",
} as const satisfies Record<string, ButtonVariant>;

export type M3ButtonVariant = keyof typeof ASTRYX_VARIANT;

export interface M3ButtonProps extends Omit<
  ButtonProps,
  "elevation" | "size" | "variant"
> {
  /** The container style. @default 'filled' */
  variant?: M3ButtonVariant;
  /** The M3 Expressive size. Inside an M3ButtonGroup, the group's. @default 's' */
  size?: M3Size;
  /** The corners at rest. A press morphs either shape. @default 'round' */
  shape?: "round" | "square";
}

/** An M3 Expressive button, built on Astryx's Button. */
export const M3Button = ({
  variant = "filled",
  size: ownSize,
  shape = "round",
  ...props
}: M3ButtonProps): ReactNode => {
  const groupSize = use(M3SizeContext);
  const size = ownSize ?? groupSize;
  return (
    <Button
      {...props}
      data-m3-shape={shape}
      data-m3-size={size}
      size={ASTRYX_SIZE[size]}
      variant={ASTRYX_VARIANT[variant]}
    />
  );
};
