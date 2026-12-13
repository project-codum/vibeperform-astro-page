import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4397';
export default defineConfig({
  testDir: './tests/browser',
  workers: 2,
  forbidOnly: !!process.env.CI,
  use: {
    baseURL,
    browserName: 'chromium',
    contextOptions: { reducedMotion: 'reduce' },
    timezoneId: 'Europe/Berlin',
    actionTimeout: 7000,
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    {
      name: 'mobile',
      use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
    },
  ],
  webServer: {
    command: 'npm run preview -- --ignore-lock --host 127.0.0.1 --port 4397',
    url: baseURL + '/de/',
    reuseExistingServer: false,
  },
});
