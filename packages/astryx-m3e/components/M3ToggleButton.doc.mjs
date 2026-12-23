/** @type {import('@astryxdesign/cli/authoring').ComponentDoc} */
export default {
  type: "component",
  name: "M3ToggleButton",
  displayName: "M3 Toggle Button",
  import: "astryx-m3e/components/M3ToggleButton",
  category: "Action",
  keywords: ["toggle", "button", "material", "m3", "expressive", "selected"],
  usage: {
    description:
      "An M3 Expressive toggle button. Selecting it swaps its color and its corners. It takes every other prop of Astryx's ToggleButton. Use it with the m3e theme. Import astryx-m3e/components.css once in the app.",
    bestPractices: [
      {
        guidance: true,
        description:
          "Put toggles for one setting in an M3ButtonGroup with the connected variant.",
      },
      {
        guidance: false,
        description:
          "Use a toggle for an action that happens once. Use M3Button for that.",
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
      name: "isPressed",
      type: "boolean",
      description:
        "Whether the button is selected. An M3ButtonGroup does not set it.",
    },
    {
      name: "onPressedChange",
      type: "(isPressed: boolean) => void",
      description: "Called with the new state.",
    },
    {
      name: "variant",
      type: "'filled' | 'tonal' | 'outlined' | 'elevated'",
      description: "The container style. M3 has no text toggle.",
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
      description: "The corners while unselected. Selecting swaps them.",
      default: "'round'",
    },
  ],
};
