/** @type {import('@astryxdesign/cli/authoring').ComponentDoc} */
export default {
  type: "component",
  name: "M3Slider",
  displayName: "M3 Slider",
  import: "astryx-m3e/components/M3Slider",
  category: "Form Controls",
  keywords: ["slider", "range", "volume", "material", "m3", "expressive"],
  usage: {
    description:
      "An M3 Expressive slider in five thicknesses. A native range input handles the pointer, the keyboard and the form value. Use it with the m3e theme. Import astryx-m3e/components.css once in the app.",
    bestPractices: [
      {
        guidance: true,
        description:
          "Use origin center for values that go both ways from a neutral middle, such as balance.",
      },
      {
        guidance: false,
        description:
          "Turn on hasStops for more than about ten steps. The dots run together.",
      },
    ],
  },
  props: [
    {
      name: "label",
      type: "string",
      description:
        "The accessible name, shown above the slider unless isLabelHidden.",
      required: true,
    },
    {
      name: "value",
      type: "number",
      description: "The current value.",
      required: true,
    },
    {
      name: "onChange",
      type: "(value: number) => void",
      description:
        "Called with the new value on every change, during a drag as well.",
      required: true,
    },
    {
      name: "isLabelHidden",
      type: "boolean",
      description: "Hides the label visually. Screen readers still read it.",
      default: "false",
    },
    {
      name: "min",
      type: "number",
      description: "The lowest value.",
      default: "0",
    },
    {
      name: "max",
      type: "number",
      description: "The highest value.",
      default: "100",
    },
    {
      name: "step",
      type: "number",
      description: "The distance between two values.",
      default: "1",
    },
    {
      name: "size",
      type: "'xs' | 's' | 'm' | 'l' | 'xl'",
      description: "The track thickness, from 16px to 96px.",
      default: "'xs'",
    },
    {
      name: "origin",
      type: "'start' | 'center'",
      description: "Where the active track starts.",
      default: "'start'",
    },
    {
      name: "hasStops",
      type: "boolean",
      description: "Draws a dot at every step.",
      default: "false",
    },
    {
      name: "hasValueIndicator",
      type: "boolean",
      description:
        "Shows the value above the handle during a press or keyboard focus.",
      default: "false",
    },
    {
      name: "formatValue",
      type: "(value: number) => string",
      description:
        "Turns a value into the text people see and screen readers read.",
    },
    {
      name: "isDisabled",
      type: "boolean",
      description: "Turns the slider off.",
      default: "false",
    },
    {
      name: "name",
      type: "string",
      description: "The form field name.",
    },
    {
      name: "ref",
      type: "Ref<HTMLInputElement>",
      description: "The ref of the native range input.",
    },
    {
      name: "className",
      type: "string",
      description: "A class for the outer element.",
    },
    {
      name: "style",
      type: "CSSProperties",
      description: "Styles for the outer element.",
    },
    {
      name: "data-testid",
      type: "string",
      description: "A test id for the outer element.",
    },
  ],
};
