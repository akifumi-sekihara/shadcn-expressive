import { defineTheme } from "@astryxdesign/core/theme";

import {
  buttonGroupTokens,
  buttonTokens,
  colorTokens,
  motionTokens,
} from "./tokens.generated";

type M3Size = keyof typeof buttonTokens;

const color = (role: string): string => `var(--md-sys-color-${role})`;

const spring = (name: string) => ({
  transitionDuration: `var(--md-sys-motion-spring-${name}-duration)`,
  transitionTimingFunction: `var(--md-sys-motion-spring-${name})`,
});

/** A hover or press tint in the color of the content, as M3 state layers are. */
const stateLayer = (role: string) => ({
  "--color-overlay-hover": `color-mix(in srgb, ${color(role)} 8%, transparent)`,
  "--color-overlay-pressed": `color-mix(in srgb, ${color(role)} 10%, transparent)`,
});

const DISABLED = ':is(:disabled, [aria-disabled="true"])';
const PRESSED = `:active:not(:disabled, [aria-disabled="true"])`;

const ELEVATION_1 =
  "0 1px 2px rgb(0 0 0 / 0.3), 0 1px 3px 1px rgb(0 0 0 / 0.15)";
const ELEVATION_2 =
  "0 1px 2px rgb(0 0 0 / 0.3), 0 2px 6px 2px rgb(0 0 0 / 0.15)";

/** A button's measurements at one size. The rules in `base` read them. */
const buttonSize = (size: M3Size) => {
  const token = buttonTokens[size];
  const group = buttonGroupTokens[size];
  return {
    ...token.label,
    // Astryx sets a selected toggle's label in semibold. M3 keeps the weight.
    "--font-weight-semibold": token.label.fontWeight,
    height: token.height,
    gap: token.gap,
    "--m3-button-space": token.space,
    "--m3-button-round": `calc(${token.height} / 2)`,
    "--m3-button-square": token.square,
    "--m3-button-pressed": token.pressed,
    "--m3-button-selected": token.selected,
    "--m3-button-outline": token.outline,
    "--m3-button-icon": token.iconSize,
    "--m3-button-inner": group.inner,
    "--m3-button-inner-pressed": group.innerPressed,
  };
};

const onSurface = (percent: number): string =>
  `color-mix(in srgb, ${color("on-surface")} ${percent}%, transparent)`;

/** Repeated in every container style, so that it wins over the style's fill. */
const disabled = (backgroundColor: string) => ({
  [DISABLED]: {
    opacity: "1",
    boxShadow: "none",
    backgroundColor,
    color: onSurface(38),
  },
});

const filled = {
  backgroundColor: color("primary"),
  color: color("on-primary"),
  ...disabled(onSurface(10)),
  ...stateLayer("on-primary"),
};

const tonal = {
  backgroundColor: color("secondary-container"),
  color: color("on-secondary-container"),
  ...disabled(onSurface(10)),
  ...stateLayer("on-secondary-container"),
};

const outlined = {
  backgroundColor: "transparent",
  color: color("on-surface-variant"),
  "--m3-button-border": "var(--m3-button-outline)",
  borderColor: color("outline-variant"),
  ...disabled("transparent"),
  ...stateLayer("on-surface-variant"),
};

const elevated = {
  backgroundColor: color("surface-container-low"),
  color: color("primary"),
  boxShadow: ELEVATION_1,
  ...disabled(onSurface(10)),
  ...stateLayer("primary"),
};

/** The 40px circle around a switch's handle, drawn as a ring outside of it. */
const handleHalo = (handle: number, role: string, percent: number): string =>
  `0 0 0 ${(40 - handle) / 2}px color-mix(in srgb, ${color(role)} ${percent}%, transparent)`;

const SWITCH_PRESSED = ":where(.astryx-switch-field:active *)";
const SWITCH_DISABLED = ':where(.astryx-switch[data-disabled="disabled"] *)';

/** A button group of the given kind, as the parent of the styled button. */
const inGroup = (kind: "connected" | "standard") => {
  const groups = ":is(.astryx-button-group, .astryx-toggle-button-group)";
  return kind === "standard"
    ? `:where(${groups}[data-m3-group="standard"] > *)`
    : `:where(${groups}:not([data-m3-group="standard"]) > *)`;
};

const CONNECTED = inGroup("connected");
const STANDARD = inGroup("standard");
const ITEM_WIDTH = "var(--m3-item-width, auto)";

/** Takes `give` from an item's width, and the same amount from its padding. */
const giveWay = (give: string) => ({
  inlineSize: `calc(var(--m3-item-width) - var(${give}, 0px))`,
  paddingInline: `calc(var(--m3-button-space) - var(--m3-button-border) - var(${give}, 0px) / 2)`,
});

const SIZE_KEYS = {
  "size:sm": buttonSize("xs"),
  "size:md": buttonSize("s"),
  "size:lg": buttonSize("m"),
  // Astryx stops at three sizes. M3Button marks M3's two larger ones.
  "m3Size:l": buttonSize("l"),
  "m3Size:xl": buttonSize("xl"),
};

export const m3eTheme = defineTheme({
  name: "m3e",
  typography: {
    scale: { base: 14, ratio: 1.2 },
    body: {
      family: "Roboto Flex",
      fallbacks: "Roboto, system-ui, sans-serif",
    },
  },
  localTokens: { ...colorTokens, ...motionTokens },
  tokens: {
    "--size-element-sm": buttonTokens.xs.height,
    "--size-element-md": buttonTokens.s.height,
    "--size-element-lg": buttonTokens.m.height,

    "--color-accent": color("primary"),
    "--color-on-accent": color("on-primary"),
    "--color-accent-muted": color("primary-container"),
    "--color-neutral": color("secondary-container"),
    "--color-text-primary": color("on-surface"),
    "--color-text-secondary": color("on-surface-variant"),
    "--color-text-accent": color("primary"),
    "--color-icon-primary": color("on-surface"),
    "--color-icon-secondary": color("on-surface-variant"),
    "--color-icon-accent": color("primary"),
    "--color-background-body": color("surface"),
    "--color-background-surface": color("surface"),
    "--color-background-card": color("surface-container-low"),
    "--color-background-popover": color("surface-container"),
    "--color-background-muted": color("surface-container-highest"),
    "--color-background-inverted": color("inverse-surface"),
    "--color-border": color("outline-variant"),
    "--color-border-emphasized": color("outline"),
    "--color-border-control": color("outline"),
    "--color-track": color("secondary-container"),
    "--color-error": color("error"),
    "--color-on-error": color("on-error"),
    "--color-error-muted": color("error-container"),
    "--color-on-error-muted": color("on-error-container"),
    "--color-text-error": color("error"),
    "--color-text-disabled": onSurface(38),
    "--color-icon-disabled": onSurface(38),
    "--color-overlay-hover": onSurface(8),
    "--color-overlay-pressed": onSurface(10),

    "--radius-element": "12px",
    "--radius-container": "28px",

    "--focus-outline-width": "3px",
    "--focus-outline-offset": "2px",
    "--focus-outline-color": color("secondary"),
  },
  components: {
    button: {
      base: {
        "--m3-button-radius": "var(--m3-button-round)",
        borderRadius: "var(--m3-button-radius)",
        // Forced colors drop the fill and the shadow. This edge shows there only.
        "--m3-button-border": "1px",
        borderStyle: "solid",
        borderWidth: "var(--m3-button-border)",
        borderColor: "transparent",
        paddingBlock: "0",
        paddingInline: "calc(var(--m3-button-space) - var(--m3-button-border))",
        transitionProperty:
          "border-radius, inline-size, padding-inline, box-shadow, background-color, background-image, color",
        ...spring("fast-spatial"),
        [PRESSED]: {
          "--m3-button-radius": "var(--m3-button-pressed)",
          // Astryx shrinks a pressed button. M3 changes its corners instead.
          transform: "none",
        },

        // Connected groups keep small inner corners and full outer ones.
        [CONNECTED]: { borderRadius: "var(--m3-button-inner)" },
        [`${CONNECTED}:active`]: {
          borderRadius: "var(--m3-button-inner-pressed)",
        },
        [`${CONNECTED}:first-child`]: {
          borderStartStartRadius: "var(--m3-button-round)",
          borderEndStartRadius: "var(--m3-button-round)",
        },
        [`${CONNECTED}:last-child`]: {
          borderStartEndRadius: "var(--m3-button-round)",
          borderEndEndRadius: "var(--m3-button-round)",
        },

        // Standard groups: the pressed button grows by 15% and its neighbors
        // give way. M3ButtonGroup measures the widths and writes the amounts.
        [STANDARD]: { inlineSize: ITEM_WIDTH, flexShrink: "0" },
        [`${STANDARD}:active`]: {
          inlineSize: "calc(var(--m3-item-width) + var(--m3-item-grow, 0px))",
        },
        [`${STANDARD}:has(+ :active)`]: giveWay("--m3-item-give-next"),
        [`:active + ${STANDARD}`]: giveWay("--m3-item-give-previous"),
      },
      "variant:primary": filled,
      "variant:secondary": tonal,
      "variant:ghost": {
        backgroundColor: "transparent",
        color: color("primary"),
        ...disabled("transparent"),
        ...stateLayer("primary"),
      },
      "variant:destructive": {
        backgroundColor: color("error"),
        color: color("on-error"),
        ...disabled(onSurface(10)),
        ...stateLayer("on-error"),
      },
      "variant:outlined": outlined,
      "variant:elevated": {
        ...elevated,
        ":hover:not(:active)": { boxShadow: ELEVATION_2 },
      },
      ...SIZE_KEYS,
      "m3Shape:square": {
        "--m3-button-radius": "var(--m3-button-square)",
        [PRESSED]: { "--m3-button-radius": "var(--m3-button-pressed)" },
      },
    },

    "toggle-button": {
      "isPressed:true": {
        "--m3-button-radius": "var(--m3-button-selected)",
        ...filled,
        [PRESSED]: { "--m3-button-radius": "var(--m3-button-pressed)" },
        [CONNECTED]: { borderRadius: "var(--m3-button-round)" },
      },
      "isPressed:false": {
        backgroundColor: color("surface-container"),
        color: color("on-surface-variant"),
        ...disabled(onSurface(10)),
        ...stateLayer("on-surface-variant"),
      },
      "m3Shape:square+isPressed:true": {
        "--m3-button-radius": "var(--m3-button-round)",
        [PRESSED]: { "--m3-button-radius": "var(--m3-button-pressed)" },
      },
      "m3Variant:tonal+isPressed:true": {
        backgroundColor: color("secondary"),
        color: color("on-secondary"),
        ...disabled(onSurface(10)),
        ...stateLayer("on-secondary"),
      },
      "m3Variant:tonal+isPressed:false": tonal,
      "m3Variant:outlined+isPressed:true": {
        backgroundColor: color("inverse-surface"),
        color: color("inverse-on-surface"),
        ...disabled(onSurface(10)),
        ...stateLayer("inverse-on-surface"),
      },
      "m3Variant:outlined+isPressed:false": outlined,
      "m3Variant:elevated+isPressed:true": { boxShadow: ELEVATION_1 },
      "m3Variant:elevated+isPressed:false": elevated,
    },

    "button-group": {
      base: { gap: "2px", overflow: "visible" },
      "m3Group:standard+size:sm": { gap: buttonGroupTokens.xs.standardGap },
      "m3Group:standard+size:md": { gap: buttonGroupTokens.s.standardGap },
      "m3Group:standard+size:lg": { gap: buttonGroupTokens.m.standardGap },
    },
    "toggle-button-group": { base: { gap: "2px" } },

    // Fills go through Astryx's color tokens. Core swaps those for system
    // colors under forced colors, and a direct fill would undo that.
    switch: {
      base: {
        width: "52px",
        height: "32px",
        padding: "4px",
        boxSizing: "border-box",
        borderWidth: "2px",
        borderStyle: "solid",
        borderColor: color("outline"),
        "--color-background-gray": color("surface-container-highest"),
        // M3 leaves the track alone on hover and press. The handle answers.
        "--color-tint-hover": color("surface-container-highest"),
        "--color-overlay-pressed": "transparent",
        ...spring("fast-effects"),
      },
      "checked:checked": {
        borderColor: color("primary"),
        "--color-tint-hover": color("primary"),
      },
      "disabled:disabled": {
        opacity: "1",
        borderColor: onSurface(12),
        "--color-background-gray": `color-mix(in srgb, ${color("surface-container-highest")} 12%, transparent)`,
      },
      "checked:checked+disabled:disabled": {
        borderColor: "transparent",
        "--color-accent": onSurface(12),
      },
    },
    "switch-thumb": {
      base: {
        width: "16px",
        height: "16px",
        "--color-background-surface": color("outline"),
        boxShadow: "none",
        ...spring("fast-spatial"),
        [SWITCH_PRESSED]: {
          width: "28px",
          height: "28px",
          "--color-background-surface": color("on-surface-variant"),
          boxShadow: handleHalo(28, "on-surface", 10),
        },
        [SWITCH_DISABLED]: {
          width: "16px",
          height: "16px",
          "--color-background-surface": onSurface(38),
          boxShadow: "none",
        },
      },
      "checked:checked": {
        width: "24px",
        height: "24px",
        "--color-background-surface": color("on-primary"),
        [SWITCH_PRESSED]: {
          width: "28px",
          height: "28px",
          "--color-background-surface": color("primary-container"),
          boxShadow: handleHalo(28, "primary", 10),
        },
        [SWITCH_DISABLED]: {
          width: "24px",
          height: "24px",
          "--color-background-surface": color("surface"),
          boxShadow: "none",
        },
      },
    },
  },
});
