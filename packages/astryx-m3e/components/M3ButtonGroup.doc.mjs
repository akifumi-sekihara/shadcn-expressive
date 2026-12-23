/** @type {import('@astryxdesign/cli/authoring').ComponentDoc} */
export default {
  type: "component",
  name: "M3ButtonGroup",
  displayName: "M3 Button Group",
  import: "astryx-m3e/components/M3ButtonGroup",
  category: "Action",
  keywords: [
    "button group",
    "segmented",
    "material",
    "m3",
    "expressive",
    "connected",
  ],
  usage: {
    description:
      "An M3 Expressive button group. In the standard variant, a pressed button grows by 15% and its neighbors give way. In the connected variant, the buttons join with small inner corners. Use it with the m3e theme. Import astryx-m3e/components.css once in the app.",
    bestPractices: [
      {
        guidance: true,
        description: "Set size on the group. The buttons in it follow.",
      },
      {
        guidance: false,
        description:
          "Wrap the buttons in other elements. The group measures and shapes its direct children.",
      },
    ],
  },
  props: [
    {
      name: "label",
      type: "string",
      description: "The accessible name of the group.",
      required: true,
    },
    {
      name: "children",
      type: "ReactNode",
      description: "M3Button or M3ToggleButton elements, as direct children.",
      required: true,
    },
    {
      name: "variant",
      type: "'standard' | 'connected'",
      description: "Spaced buttons that push each other, or joined ones.",
      default: "'standard'",
    },
    {
      name: "size",
      type: "'xs' | 's' | 'm' | 'l' | 'xl'",
      description: "The size of every button in the group.",
      default: "'s'",
    },
  ],
};
