import { test, expect } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import Logger from '@utils/logger';
import { generateRandomEmail, delay } from '@utils/helpers';

test.describe('Example Test Suite', () => {
  let basePage: BasePage;

  test.beforeEach(async ({ page }) => {
    basePage = new BasePage(page);
    Logger.testStart('Example Test');
  });

  test.afterEach(async () => {
    Logger.testEnd('Example Test');
  });

  test('should navigate to base URL', async ({ page }) => {
    // Navigate to the application
    await basePage.goto('https://example.com');
    
    // Verify navigation
    const url = await basePage.getCurrentUrl();
    expect(url).toContain('example.com');
    
    Logger.info('Successfully navigated to base URL');
  });

  test('should demonstrate element interactions', async ({ page }) => {
    await basePage.goto('https://example.com');

    // Get page title
    const title = page.title();
    Logger.info('Page title retrieved', { title });

    // Wait for page to load
    await basePage.waitForPageLoad();
    expect(title).toBeTruthy();
  });

  test('should generate test data', async () => {
    const testEmail = generateRandomEmail();
    Logger.info('Generated test email', { email: testEmail });

    expect(testEmail).toContain('@example.com');
    expect(testEmail).toMatch(/^test_[a-z0-9]+@example\.com$/);
  });

  test('should demonstrate delay and wait', async () => {
    const startTime = Date.now();
    await delay(100);
    const elapsed = Date.now() - startTime;

    Logger.info('Delay executed', { elapsedMs: elapsed });
    expect(elapsed).toBeGreaterThanOrEqual(100);
  });
});

test.describe('Page Object Model Example', () => {
  let basePage: BasePage;

  test.beforeEach(async ({ page }) => {
    basePage = new BasePage(page);
  });

  test('should work with multiple pages', async ({ page }) => {
    // Create instances for multiple pages
    const page1 = new BasePage(page);
    
    await page1.goto('https://example.com');
    const url = await page1.getCurrentUrl();
    
    expect(url).toBeTruthy();
    Logger.info('Page object model test completed');
  });
});
