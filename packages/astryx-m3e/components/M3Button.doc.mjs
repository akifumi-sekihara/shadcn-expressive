/** @type {import('@astryxdesign/cli/authoring').ComponentDoc} */
export default {
  type: "component",
  name: "M3Button",
  displayName: "M3 Button",
  import: "astryx-m3e/components/M3Button",
  category: "Action",
  keywords: [
    "button",
    "material",
    "m3",
    "expressive",
    "filled",
    "tonal",
    "outlined",
    "elevated",
  ],
  usage: {
    description:
      "An M3 Expressive button in five sizes. Its corners tighten while it is pressed. It takes every other prop of Astryx's Button. Use it with the m3e theme. Import astryx-m3e/components.css once in the app.",
    bestPractices: [
      {
        guidance: true,
        description:
          "Use filled for the main action of a view, and tonal, outlined or text for the others.",
      },
      {
        guidance: false,
        description:
          "Use a button to show a choice that stays on. Use M3ToggleButton for that.",
      },
    ],
  },
  props: [
    {
      name: "label",
      type: "string",
      description:
        "The visible text, or the accessible name when isIconOnly is true.",
      required: true,
    },
    {
      name: "variant",
      type: "'filled' | 'tonal' | 'outlined' | 'elevated' | 'text'",
      description: "The container style.",
      default: "'filled'",
    },
    {
      name: "size",
      type: "'xs' | 's' | 'm' | 'l' | 'xl'",
      description:
        "The M3 Expressive size. Inside an M3ButtonGroup, the group's size.",
      default: "'s'",
    },
    {
      name: "shape",
      type: "'round' | 'square'",
      description: "The corners at rest. A press changes either shape.",
      default: "'round'",
    },
  ],
};
