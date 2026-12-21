import { test as base } from '@playwright/test';
import { LoginPage, InventoryPage, CartPage, CheckoutPage } from '../pages';

type Pages = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;   // on the Products page (already logged in via auth.setup.ts)
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await use(loginPage);
  },

  inventoryPage: async ({ page }, use) => {
    const inventory = new InventoryPage(page);
    await inventory.goto();          // no login form: the saved session is reused
    await inventory.expectLoaded();
    await use(inventory);
  },

  cartPage:     async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
});

export { expect } from '@playwright/test';