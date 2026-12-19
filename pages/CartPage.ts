import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly items: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    super(page);
    this.items                  = page.getByTestId('inventory-item');
    this.checkoutButton         = page.getByTestId('checkout');
    this.continueShoppingButton = page.getByTestId('continue-shopping');
  }

  async clickCheckout() { await this.checkoutButton.click(); }
  async removeItem(name: string) {
    await this.items.filter({ hasText: name }).getByRole('button', { name: 'Remove' }).click();
  }

  async expectItemInCart(name: string)    { await expect(this.items.filter({ hasText: name })).toBeVisible(); }
  async expectItemNotInCart(name: string) { await expect(this.items.filter({ hasText: name })).toHaveCount(0); }
}