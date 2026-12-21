import { defineConfig, devices } from '@playwright/test';
import { env } from './config/env';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['list'], ['html', { open: 'never' }]],

  // Runs once before all tests: logs in and saves the session to env.authFile
  globalSetup: './global-setup.ts',

  use: {
    baseURL: env.baseUrl,
    storageState: env.authFile,        // every test starts logged in with the saved session
    testIdAttribute: 'data-test',      // Sauce Demo marks elements with data-test="..."
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
    headless: !!process.env.CI //That means headless on GitHub, with a visible browser on your PC.
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    // add later: { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  ],
});