import { Page, Locator, expect } from '@playwright/test';

export class BasePage {
  readonly page: Page;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;
  readonly menuButton: Locator;
  readonly logoutLink: Locator;
  readonly title: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartLink   = page.getByTestId('shopping-cart-link');
    this.cartBadge  = page.getByTestId('shopping-cart-badge');
    this.menuButton = page.getByRole('button', { name: 'Open Menu' });
    this.logoutLink = page.getByTestId('logout-sidebar-link');
    this.title      = page.getByTestId('title');
  }

  async openCart()  { await this.cartLink.click(); }
  async openMenu()  { await this.menuButton.click(); }
  async clickLogout() { await this.logoutLink.click(); }
  async logout() { await this.openMenu(); await this.clickLogout(); }

  async expectTitle(text: string)      { await expect(this.title).toHaveText(text); }
  async expectCartCount(count: number) {
    if (count === 0) await expect(this.cartBadge).toBeHidden();
    else await expect(this.cartBadge).toHaveText(String(count));
  }
}