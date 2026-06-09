import { defineConfig, devices } from '@playwright/test';

declare module '@playwright/test' {
  interface PlaywrightTestOptions {
    testUser?: {
      username?: string;
      password?: string;
    };
  }
}

export default defineConfig({
  testDir: './tests',
  reporter: 'html',
  use: {
    testUser: {
      username: 'standard_user',
      password: 'secret_sauce'
    }
  }
});