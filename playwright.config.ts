import { defineConfig, devices } from "@playwright/test";

const PREVIEW_HOST = "127.0.0.1";
const PREVIEW_PORT = 4173;
const PREVIEW_BASE_URL = `http://${PREVIEW_HOST}:${PREVIEW_PORT}`;
const DESKTOP_VIEWPORT = { width: 1440, height: 900 } as const;
const SERVER_STARTUP_TIMEOUT_MS = 60_000;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  use: {
    baseURL: PREVIEW_BASE_URL,
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"], viewport: DESKTOP_VIEWPORT },
    },
  ],
  webServer: {
    command: `pnpm --filter @helle/web preview --host ${PREVIEW_HOST} --port ${PREVIEW_PORT}`,
    url: PREVIEW_BASE_URL,
    reuseExistingServer: !process.env.CI,
    timeout: SERVER_STARTUP_TIMEOUT_MS,
  },
});
