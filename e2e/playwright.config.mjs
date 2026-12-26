import { defineConfig, devices } from '@playwright/test';

/* BASE_URL tests a deployed site. Without it both servers start locally with server/.env (dev database).
   The tests only read data, so they are safe on every environment. */
const baseURL = process.env.BASE_URL;
const channel = process.env.PW_CHANNEL ?? 'msedge';

export default defineConfig({
  testDir: '.', timeout: 45_000, expect: { timeout: 15_000 }, reporter: 'list', workers: 2,
  use: { baseURL: baseURL ?? 'http://localhost:3000', channel, locale: 'he-IL' },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1280, height: 800 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'], channel } },
  ],
  webServer: baseURL ? undefined : [
    { command: 'node --env-file=server/.env server/start.mjs', cwd: '..', url: 'http://localhost:3001/', env: { PORT: '3001' } },
    { command: 'node --env-file=server/.env server/web.mjs', cwd: '..', url: 'http://localhost:3000/health', env: { PORT: '3000' } },
  ],
});
