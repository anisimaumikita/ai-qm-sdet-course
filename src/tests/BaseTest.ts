/**
 * src/tests/BaseTest.ts
 * Base test class with common test setup and utilities
 * Provides common assertion methods and test helpers
 */

import { Page, expect } from '@playwright/test';
import { Logger } from '../utils/logger';

export class BaseTest {
  protected page!: Page;
  protected baseUrl: string;

  constructor(page: Page, baseUrl: string = 'https://example.com') {
    this.page = page;
    this.baseUrl = baseUrl;
  }

  /**
   * Navigate to URL
   * @param path - URL path
   */
  async navigateToPage(path: string = ''): Promise<void> {
    const url = `${this.baseUrl}${path}`;
    Logger.info(`Navigating to: ${url}`);
    await this.page.goto(url);
  }

  /**
   * Assert page has title
   * @param title - Expected title
   */
  async assertPageTitle(title: string): Promise<void> {
    Logger.info(`Asserting page title: ${title}`);
    await expect(this.page).toHaveTitle(title);
  }

  /**
   * Assert page URL contains path
   * @param path - Expected URL path
   */
  async assertPageUrlContains(path: string): Promise<void> {
    Logger.info(`Asserting URL contains: ${path}`);
    await expect(this.page).toHaveURL(new RegExp(path));
  }

  /**
   * Assert element is visible
   * @param selector - CSS selector
   */
  async assertElementIsVisible(selector: string): Promise<void> {
    Logger.info(`Asserting element is visible: ${selector}`);
    await expect(this.page.locator(selector)).toBeVisible();
  }

  /**
   * Assert element is hidden
   * @param selector - CSS selector
   */
  async assertElementIsHidden(selector: string): Promise<void> {
    Logger.info(`Asserting element is hidden: ${selector}`);
    await expect(this.page.locator(selector)).toBeHidden();
  }

  /**
   * Assert element has text
   * @param selector - CSS selector
   * @param text - Expected text
   */
  async assertElementHasText(selector: string, text: string): Promise<void> {
    Logger.info(`Asserting element has text: ${text}`);
    await expect(this.page.locator(selector)).toContainText(text);
  }

  /**
   * Assert element has exact text
   * @param selector - CSS selector
   * @param text - Expected exact text
   */
  async assertElementHasExactText(selector: string, text: string): Promise<void> {
    Logger.info(`Asserting element has exact text: ${text}`);
    await expect(this.page.locator(selector)).toHaveText(text);
  }

  /**
   * Assert element is enabled
   * @param selector - CSS selector
   */
  async assertElementIsEnabled(selector: string): Promise<void> {
    Logger.info(`Asserting element is enabled: ${selector}`);
    await expect(this.page.locator(selector)).toBeEnabled();
  }

  /**
   * Assert element is disabled
   * @param selector - CSS selector
   */
  async assertElementIsDisabled(selector: string): Promise<void> {
    Logger.info(`Asserting element is disabled: ${selector}`);
    await expect(this.page.locator(selector)).toBeDisabled();
  }

  /**
   * Assert element has attribute
   * @param selector - CSS selector
   * @param attribute - Attribute name
   * @param value - Expected attribute value
   */
  async assertElementHasAttribute(
    selector: string,
    attribute: string,
    value: string
  ): Promise<void> {
    Logger.info(`Asserting element has attribute ${attribute}=${value}`);
    await expect(this.page.locator(selector)).toHaveAttribute(attribute, value);
  }

  /**
   * Get page instance
   * @returns Page object
   */
  getPage(): Page {
    return this.page;
  }
}
