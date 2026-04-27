import { Page, Locator } from '@playwright/test';

/**
 * Base Component class for reusable UI components
 */
export class BaseComponent {
  readonly page: Page;
  readonly rootLocator: Locator;

  constructor(page: Page, rootLocator: Locator) {
    this.page = page;
    this.rootLocator = rootLocator;
  }

  /**
   * Get child element within component
   */
  getElement(selector: string): Locator {
    return this.rootLocator.locator(selector);
  }

  /**
   * Click element within component
   */
  async click(selector: string) {
    await this.getElement(selector).click();
  }

  /**
   * Fill input within component
   */
  async fill(selector: string, text: string) {
    await this.getElement(selector).fill(text);
  }

  /**
   * Get text from element within component
   */
  async getText(selector: string): Promise<string> {
    return await this.getElement(selector).textContent() || '';
  }

  /**
   * Check if component is visible
   */
  async isVisible(): Promise<boolean> {
    return await this.rootLocator.isVisible();
  }

  /**
   * Wait for component to be visible
   */
  async waitForVisible(timeout: number = 5000) {
    await this.rootLocator.waitFor({ state: 'visible', timeout });
  }

  /**
   * Get count of elements
   */
  async getCount(selector: string): Promise<number> {
    return await this.getElement(selector).count();
  }

  /**
   * Get attribute value
   */
  async getAttribute(selector: string, attribute: string): Promise<string | null> {
    return await this.getElement(selector).getAttribute(attribute);
  }
}
