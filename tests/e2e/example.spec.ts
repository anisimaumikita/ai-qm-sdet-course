/**
 * tests/e2e/example.spec.ts
 * Example E2E test demonstrating framework usage
 */

import { test, expect } from '../../src/fixtures/fixtures';
import { BasePage } from '../../src/pages/BasePage';
import { BaseTest } from '../../src/tests/BaseTest';

test.describe('Example Test Suite', () => {
  let basePage: BasePage;
  let baseTest: BaseTest;

  test.beforeEach(async ({ page, testData }) => {
    basePage = new BasePage(page);
    baseTest = new BaseTest(page, testData.baseUrl);

    // Navigate to base URL before each test
    await baseTest.navigateToPage();
  });

  test('Should load page successfully', async ({ page, testData }) => {
    // Arrange
    const expectedUrl = testData.baseUrl;

    // Act
    await basePage.navigateTo(expectedUrl);

    // Assert
    const currentUrl = basePage.getPageUrl();
    expect(currentUrl).toContain(expectedUrl);
  });

  test('Should verify page title', async ({ page }) => {
    // Arrange
    const titleText = await page.title();

    // Assert
    expect(titleText).toBeTruthy();
  });

  test('Should wait for element to be visible', async ({ page }) => {
    // Arrange
    const selector = 'body';

    // Act
    const locator = await basePage.waitForElement(selector);

    // Assert
    expect(locator).toBeTruthy();
  });
});

test.describe('Component Testing Example', () => {
  test('Should interact with page elements', async ({ page }) => {
    const basePage = new BasePage(page);

    // Navigate to page
    await basePage.navigateTo('https://example.com');

    // Get element count
    const elementCount = await basePage.getElementCount('*');
    expect(elementCount).toBeGreaterThan(0);
  });
});

test.describe('Multiple Browser Testing', () => {
  test.use({ viewport: { width: 1280, height: 720 } });

  test('Should work on different viewports', async ({ page }) => {
    const basePage = new BasePage(page);

    await basePage.navigateTo('https://example.com');
    const url = basePage.getPageUrl();

    expect(url).toContain('example.com');
  });
});
