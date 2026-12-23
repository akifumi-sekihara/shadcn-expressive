import { fileURLToPath, URL } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import ultraciteFmt from "ultracite/oxfmt";
import ultraciteCore from "ultracite/oxlint/core";
import ultraciteReact from "ultracite/oxlint/react";
import { defineConfig } from "vite-plus";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 5173, strictPort: true },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "react",
              test: /node_modules\/(?:react|react-dom|scheduler)(?:\/|@)/u,
            },
          ],
        },
      },
    },
  },
  resolve: { alias: { "@": fileURLToPath(new URL("./", import.meta.url)) } },
  fmt: {
    ...ultraciteFmt,
    ignorePatterns: [
      // Has its own tools and checks.
      "packages/**",
      "vendor/**",
      "fixtures/nova/**",
      "public/r/**",
      "registry.json",
      "docs/specification.md",
      "pnpm-lock.yaml",
      "dist/**",
      "test-results/**",
    ],
  },
  lint: {
    extends: [ultraciteCore, ultraciteReact],
    ignorePatterns: [
      "packages/**",
      "vendor/**",
      "fixtures/nova/**",
      "dist/**",
      "public/r/**",
    ],
    options: { typeAware: false, typeCheck: false },
    // Preserve upstream declaration order and component structure for reviewable diffs.
    rules: {
      "func-style": "off",
      "react/function-component-definition": "off",
      "sort-keys": "off",
    },
    overrides: [
      { files: ["tests/**"], rules: { "no-await-in-loop": "off" } },
      {
        files: ["registry/ui/**", "fixtures/shared/**"],
        rules: {
          "jsx-a11y/prefer-tag-over-role": "off",
          "jsx-a11y/click-events-have-key-events": "off",
          "jsx-a11y/no-noninteractive-element-interactions": "off",
          "no-use-before-define": "off",
          "no-nested-ternary": "off",
          "react/no-object-type-as-default-prop": "off",
          "react/todo": "off",
          "react/jsx-no-constructed-context-values": "off",
          "react/set-state-in-effect": "off",
        },
      },
      {
        files: ["src/**"],
        rules: {
          "jsx-a11y/label-has-associated-control": [
            "error",
            {
              labelComponents: [],
              controlComponents: [
                "Input",
                "Textarea",
                "Checkbox",
                "RadioGroupItem",
                "Switch",
              ],
              depth: 3,
            },
          ],
        },
      },
    ],
  },
  test: { include: ["tests/**/*.test.ts"], environment: "node" },
});
