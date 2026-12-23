import react from "@vitejs/plugin-react";
import ultraciteFmt from "ultracite/oxfmt";
import ultraciteCore from "ultracite/oxlint/core";
import ultraciteReact from "ultracite/oxlint/react";
import { defineConfig } from "vite-plus";

const generated = [
  "themes/m3e/m3e.*",
  "themes/m3e/tokens.generated.ts",
  "dist/**",
  "test-results/**",
];

export default defineConfig({
  plugins: [react()],
  server: { host: "127.0.0.1", port: 5180, strictPort: true },
  fmt: { ...ultraciteFmt, ignorePatterns: [...generated, "pnpm-lock.yaml"] },
  lint: {
    extends: [ultraciteCore, ultraciteReact],
    ignorePatterns: generated,
    options: { typeAware: false, typeCheck: false },
    // Theme rules and token lists read in cascade or spec order.
    // Astryx finds a component or a theme by its file's name, in its own case.
    rules: { "sort-keys": "off", "unicorn/filename-case": "off" },
    overrides: [
      {
        files: ["tests/**"],
        rules: {
          "no-await-in-loop": "off",
          "unicorn/prefer-number-coercion": "off",
        },
      },
    ],
  },
});
