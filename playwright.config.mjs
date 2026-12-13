import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/browser",
  workers: 2,
  reporter: "list",
  webServer: { command: "node scripts/preview.mjs", port: 4287, env: { PORT: "4287" } },
  use: {
    baseURL: "http://localhost:4287",
    channel: process.env.CI ? undefined : "chrome",
    trace: "retain-on-failure"
  },
  projects: [390, 1366].map(width => ({
    name: String(width),
    use: { viewport: { width, height: 844 }, hasTouch: width === 390 }
  }))
});
