import { defineConfig, devices } from '@playwright/test';

// Tests run against the built site, served the way Cloudflare serves it, so
// they cover `_headers`, redirects and 404 pages too. Run `pnpm build` first.
const port = 8788;

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL: `http://localhost:${port}`, trace: 'retain-on-failure' },
  projects: [{ name: 'chromium', use: devices['Desktop Chrome'] }],
  webServer: {
    command: `pnpm preview --port ${port}`,
    url: `http://localhost:${port}/`,
  },
});
