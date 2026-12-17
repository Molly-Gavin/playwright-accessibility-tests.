// @ts-check
// Pull in Playwright's config helper and its list of browser settings
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Where Playwright looks for test files
  testDir: './tests',

  // Retry failed tests up to 2 times on GitHub, none on your laptop
  retries: process.env.CI ? 2 : 0,

  // Creates a readable HTML report after each run
  reporter: 'html',

  // Run tests in Chrome only. Accessibility rules are about the page's
  // code, so scanning in one browser is enough.
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});