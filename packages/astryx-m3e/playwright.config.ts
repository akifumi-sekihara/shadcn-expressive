import { existsSync } from "node:fs";

import { defineConfig, devices } from "@playwright/test";

const SYSTEM_CHROME = "/usr/bin/google-chrome";
const url = "http://127.0.0.1:5180/gallery/";

export default defineConfig({
  testDir: "tests/browser",
  fullyParallel: true,
  use: {
    ...devices["Desktop Chrome"],
    baseURL: url,
    launchOptions: {
      executablePath:
        process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ??
        (existsSync(SYSTEM_CHROME) ? SYSTEM_CHROME : undefined),
    },
    trace: "retain-on-failure",
  },
  webServer: { command: "pnpm dev", url, reuseExistingServer: !process.env.CI },
});
