import type { PlaywrightTestConfig } from '@playwright/test';

const PORT = 4321;

const config: PlaywrightTestConfig = {
  testDir: 'tests/e2e',
  timeout: 30_000,
  retries: 0,
  use: {
    baseURL: `http://localhost:${PORT}`,
    headless: true,
    trace: 'on-first-retry',
    channel: 'chrome',
  },
  webServer: [
    {
      command: 'npm run dev',
      url: `http://localhost:${PORT}`,
      reuseExistingServer: !process.env.CI,
      stdout: 'pipe',
      stderr: 'pipe',
      env: { PORT: String(PORT) },
    },
  ],
};

export default config;


