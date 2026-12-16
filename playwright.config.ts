import { defineConfig, devices } from '@playwright/test';

/**
 * Smoke and accessibility tests run against the built site (npm run build first).
 * In CI Playwright uses its own Chromium. Locally, set PW_CHANNEL to use an installed
 * browser instead, e.g. PW_CHANNEL=msedge on Windows or PW_CHANNEL=chrome.
 */
const channel = process.env.PW_CHANNEL;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: 'http://localhost:4321',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'mobile',
      use: { ...devices['Pixel 7'], ...(channel ? { channel } : {}) },
    },
    {
      name: 'desktop',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1440, height: 900 },
        ...(channel ? { channel } : {}),
      },
    },
  ],
  webServer: {
    command: 'npm run preview -- --port 4321',
    url: 'http://localhost:4321',
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
