/**
 * src/fixtures/fixtures.ts
 * Playwright fixtures for test setup and teardown
 * Provides reusable test context with page and utilities
 */

import { test as base, Page } from '@playwright/test';
import { Logger } from '../utils/logger';

interface TestFixtures {
  authenticatedPage: Page;
  testData: {
    baseUrl: string;
    defaultTimeout: number;
    testUsers: {
      admin: { username: string; password: string };
      user: { username: string; password: string };
    };
  };
}

/**
 * Create custom test fixture extending base test
 */
export const test = base.extend<TestFixtures>({
  authenticatedPage: async ({ page }, use) => {
    Logger.info('Setting up authenticated page fixture');

    // Initialize page with default settings
    await page.setViewportSize({ width: 1280, height: 720 });

    // Add any global page setup here
    page.on('console', (msg) => Logger.debug('Browser console:', msg.text()));
    page.on('pageerror', (error) => Logger.error('Page error:', error.message));

    await use(page);

    Logger.info('Tearing down authenticated page fixture');
  },

  testData: async ({}, use) => {
    const data = {
      baseUrl: process.env.BASE_URL || 'https://example.com',
      defaultTimeout: 5000,
      testUsers: {
        admin: {
          username: process.env.ADMIN_USER || 'admin@example.com',
          password: process.env.ADMIN_PASSWORD || 'AdminPassword123!',
        },
        user: {
          username: process.env.TEST_USER || 'user@example.com',
          password: process.env.TEST_PASSWORD || 'UserPassword123!',
        },
      },
    };

    Logger.info('Test data loaded', { baseUrl: data.baseUrl });

    await use(data);
  },
});

export { expect } from '@playwright/test';
