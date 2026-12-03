import { defineConfig, devices } from '@playwright/test';
import base from './playwright.config';
export default defineConfig({ ...base, reuseExistingServer: true, projects: [{ name: 'chromium-local', use: { ...devices['Desktop Chrome'], launchOptions: { executablePath: process.env.CHROME_PATH } } }] });
