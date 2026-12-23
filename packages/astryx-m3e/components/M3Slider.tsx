"use client";

import { useId } from "react";
import type { ChangeEvent, CSSProperties, ReactNode, Ref } from "react";

import type { M3Size } from "./m3Size";

export interface M3SliderProps {
  /** The accessible name, shown above the slider unless `isLabelHidden`. */
  label: string;
  /** Hides the label visually. Screen readers still read it. @default false */
  isLabelHidden?: boolean;
  /** The current value. */
  value: number;
  /** Called with the new value on every change, during a drag as well. */
  onChange: (value: number) => void;
  /** @default 0 */
  min?: number;
  /** @default 100 */
  max?: number;
  /** @default 1 */
  step?: number;
  /** The track thickness, from 16px to 96px. @default 'xs' */
  size?: M3Size;
  /** Where the active track starts. @default 'start' */
  origin?: "start" | "center";
  /** Draws a dot at every step. Use it for a handful of steps. @default false */
  hasStops?: boolean;
  /** Shows the value above the handle during a press or keyboard focus. @default false */
  hasValueIndicator?: boolean;
  /** Turns a value into the text people see and screen readers read. */
  formatValue?: (value: number) => string;
  /** @default false */
  isDisabled?: boolean;
  /** The form field name. */
  name?: string;
  /** The ref of the native range input. */
  ref?: Ref<HTMLInputElement>;
  className?: string;
  style?: CSSProperties;
  "data-testid"?: string;
}

/** Clamps a value to the range and returns its place in it, from 0 to 1. */
const toFraction = (value: number, min: number, max: number): number =>
  max > min ? Math.min(Math.max((value - min) / (max - min), 0), 1) : 0;

/** The dots at each step, leaving out those the handle or its gap covers. */
const Stops = ({
  count,
  handle,
  isActive,
}: {
  count: number;
  handle: number;
  isActive: (fraction: number) => boolean;
}): ReactNode =>
  Array.from({ length: count + 1 }, (_, index) => index / count)
    .filter((fraction) => Math.abs(fraction - handle) > 1e-6)
    .map((fraction) => (
      <span
        className="astryx-m3-slider-stop"
        data-active={isActive(fraction) ? "active" : undefined}
        key={fraction}
        style={{ "--m3-slider-stop": fraction } as CSSProperties}
      />
    ));

/**
 * An M3 Expressive slider. A native range input takes the pointer, the keyboard
 * and the form value, and the track is drawn under it.
 */
export const M3Slider = ({
  label,
  isLabelHidden = false,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  size = "xs",
  origin = "start",
  hasStops = false,
  hasValueIndicator = false,
  formatValue,
  isDisabled = false,
  name,
  ref,
  className,
  style,
  "data-testid": testId,
}: M3SliderProps): ReactNode => {
  const id = useId();
  const handle = toFraction(value, min, max);
  const start = origin === "center" ? 0.5 : 0;
  const text = formatValue?.(value);
  const from = Math.min(start, handle);
  const to = Math.max(start, handle);
  const stopCount = Math.round((max - min) / step);

  return (
    <div
      className={["astryx-m3-slider", className].filter(Boolean).join(" ")}
      data-disabled={isDisabled ? "disabled" : undefined}
      data-origin={origin}
      data-side={handle < start ? "before" : "after"}
      data-size={size}
      data-testid={testId}
      style={{ ...style, "--m3-slider-value": handle } as CSSProperties}
    >
      <label
        className="astryx-m3-slider-label"
        data-hidden={isLabelHidden ? "hidden" : undefined}
        htmlFor={id}
      >
        {label}
      </label>
      <div className="astryx-m3-slider-control">
        <input
          aria-valuetext={text}
          disabled={isDisabled}
          id={id}
          max={max}
          min={min}
          name={name}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            onChange(event.target.valueAsNumber)
          }
          ref={ref}
          step={step}
          type="range"
          value={value}
        />
        <div aria-hidden="true" className="astryx-m3-slider-track">
          <span className="astryx-m3-slider-before" />
          <span className="astryx-m3-slider-active" />
          <span className="astryx-m3-slider-after" />
          {hasStops ? (
            <Stops
              count={stopCount}
              handle={handle}
              isActive={(fraction) => fraction >= from && fraction <= to}
            />
          ) : (
            handle < 1 && <span className="astryx-m3-slider-end" />
          )}
        </div>
        <span aria-hidden="true" className="astryx-m3-slider-handle" />
        {hasValueIndicator && (
          <output
            aria-hidden="true"
            className="astryx-m3-slider-indicator"
            htmlFor={id}
          >
            {text ?? value}
          </output>
        )}
      </div>
    </div>
  );
};
