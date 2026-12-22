import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  readonly items: Locator;
  readonly prices: Locator;
  readonly names: Locator;
  readonly sortDropdown: Locator;

  constructor(page: Page) {
    super(page);
    this.items        = page.getByTestId('inventory-item');
    this.prices       = page.getByTestId('inventory-item-price');
    this.names        = page.getByTestId('inventory-item-name');
    this.sortDropdown = page.getByTestId('product-sort-container');
  }

  // find one product card by its name, then use the button inside it
  private item(name: string) { return this.items.filter({ hasText: name }); }

  async goto() { await this.page.goto('/inventory.html'); }

  async addToCart(name: string)      { await this.item(name).getByRole('button', { name: 'Add to cart' }).click(); }
  async removeFromCart(name: string) { await this.item(name).getByRole('button', { name: 'Remove' }).click(); }
  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo') { await this.sortDropdown.selectOption(option); }

  async expectLoaded() {
    await this.expectTitle('Products as');
    await expect(this.items.first()).toBeVisible();
  }

  async expectPricesSortedLowToHigh() {
    const prices = (await this.prices.allTextContents()).map(p => Number(p.replace('$', '')));
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  }

  async expectNamesSortedZtoA() {
    const names = await this.names.allTextContents();
    expect(names).toEqual([...names].sort().reverse());
  }
}