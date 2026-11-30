import { defineConfig, devices } from '@playwright/test'

// Runs against the production build (with SAMPLE drafts visible so every module renders).
export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  reporter: process.env.CI ? 'github' : 'list',
  // Reduced motion keeps the boot sequence out of the way; tests/e2e/terminal.spec.ts covers it.
  use: { baseURL: 'http://localhost:4173', reducedMotion: 'reduce' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: 'pnpm build:samples && pnpm preview',
    url: 'http://localhost:4173',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
})
