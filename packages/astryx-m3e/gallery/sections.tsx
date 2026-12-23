import { Switch } from "@astryxdesign/core/Switch";
import { useState } from "react";
import type { ReactNode } from "react";

import { M3Button } from "../components/M3Button";
import { M3ButtonGroup } from "../components/M3ButtonGroup";
import type { M3Size } from "../components/m3Size";
import { M3Slider } from "../components/M3Slider";
import { M3ToggleButton } from "../components/M3ToggleButton";

const SIZES: M3Size[] = ["xs", "s", "m", "l", "xl"];
const VARIANTS = ["filled", "tonal", "outlined", "elevated", "text"] as const;
const TOGGLES = ["filled", "tonal", "outlined", "elevated"] as const;
const ALIGNMENTS = ["Left", "Center", "Right"];

const Toggle = ({
  isInitiallyPressed = false,
  ...props
}: Omit<Parameters<typeof M3ToggleButton>[0], "isPressed"> & {
  isInitiallyPressed?: boolean;
}): ReactNode => {
  const [isPressed, setIsPressed] = useState(isInitiallyPressed);
  return (
    <M3ToggleButton
      {...props}
      isPressed={isPressed}
      onPressedChange={setIsPressed}
    />
  );
};

export const Buttons = (): ReactNode => (
  <>
    <div className="row">
      {SIZES.map((size) => (
        <M3Button
          data-testid={`button-${size}`}
          key={size}
          label={`Size ${size}`}
          size={size}
        />
      ))}
    </div>
    <div className="row">
      {VARIANTS.map((variant) => (
        <M3Button
          data-testid={`button-${variant}`}
          key={variant}
          label={variant}
          variant={variant}
        />
      ))}
      {VARIANTS.map((variant) => (
        <M3Button
          data-testid={`disabled-${variant}`}
          isDisabled
          key={variant}
          label={variant}
          variant={variant}
        />
      ))}
      <M3Button data-testid="button-square" label="square" shape="square" />
    </div>
  </>
);

export const Toggles = (): ReactNode => (
  <div className="row">
    {TOGGLES.map((variant) => (
      <Toggle
        data-testid={`toggle-${variant}`}
        isInitiallyPressed
        key={variant}
        label={variant}
        variant={variant}
      />
    ))}
    {TOGGLES.map((variant) => (
      <Toggle
        data-testid={`unselected-${variant}`}
        key={variant}
        label={variant}
        variant={variant}
      />
    ))}
    <Toggle
      data-testid="toggle-square"
      isInitiallyPressed
      label="square"
      shape="square"
    />
  </div>
);

const Alignment = ({ size }: { size: M3Size }): ReactNode => {
  const [selected, setSelected] = useState("Left");
  return (
    <M3ButtonGroup
      data-testid={`group-connected-${size}`}
      label={`Alignment ${size}`}
      size={size}
      variant="connected"
    >
      {ALIGNMENTS.map((label) => (
        <M3ToggleButton
          isPressed={selected === label}
          key={label}
          label={label}
          onPressedChange={() => setSelected(label)}
          variant="tonal"
        />
      ))}
    </M3ButtonGroup>
  );
};

export const Groups = (): ReactNode => (
  <>
    {SIZES.map((size) => (
      <div className="row" key={size}>
        <M3ButtonGroup
          data-testid={`group-standard-${size}`}
          label={`Edit ${size}`}
          size={size}
        >
          <M3Button label="Copy" variant="tonal" />
          <M3Button label="Duplicate" variant="tonal" />
          <M3Button label="Move" variant="tonal" />
        </M3ButtonGroup>
        <Alignment size={size} />
      </div>
    ))}
  </>
);

export const Switches = (): ReactNode => {
  const [isOn, setIsOn] = useState(false);
  return (
    <div className="row">
      <Switch label="Wi-Fi" onChange={setIsOn} value={isOn} />
      <Switch isDisabled label="Disabled off" value={false} />
      <Switch isDisabled label="Disabled on" value />
    </div>
  );
};

export const Sliders = (): ReactNode => {
  const [value, setValue] = useState(40);
  const [balance, setBalance] = useState(20);
  const [rating, setRating] = useState(2);
  return (
    <div className="stack">
      {SIZES.map((size) => (
        <M3Slider
          data-testid={`slider-${size}`}
          hasValueIndicator
          key={size}
          label={`Volume ${size}`}
          onChange={setValue}
          size={size}
          value={value}
        />
      ))}
      <M3Slider
        data-testid="slider-center"
        label="Balance"
        max={50}
        min={-50}
        onChange={setBalance}
        origin="center"
        value={balance}
      />
      <M3Slider
        data-testid="slider-stops"
        hasStops
        label="Rating"
        max={5}
        onChange={setRating}
        value={rating}
      />
      <M3Slider
        data-testid="slider-disabled"
        isDisabled
        label="Disabled"
        onChange={setValue}
        value={60}
      />
      <div dir="rtl">
        <M3Slider
          data-testid="slider-rtl"
          label="RTL"
          onChange={setValue}
          value={value}
        />
      </div>
    </div>
  );
};
