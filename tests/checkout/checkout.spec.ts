import { test } from '../../fixtures/test';
import { products } from '../../data/products';
import { customer } from '../../data/checkout';

test.describe('Checkout', () => {
  test.beforeEach(async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(products.backpack);
    await inventoryPage.addToCart(products.bikeLight);
    await inventoryPage.openCart();
    await cartPage.clickCheckout();
  });

  test('missing first name shows an error', async ({ checkoutPage }) => {
    await checkoutPage.fillInfo({ ...customer, firstName: '' });
    await checkoutPage.clickContinue();
    await checkoutPage.expectError('First Name is required');
  });

  test('overview total equals item total plus tax', async ({ checkoutPage }) => {
    await checkoutPage.fillInfo(customer);
    await checkoutPage.clickContinue();
    await checkoutPage.expectTotalIsSubtotalPlusTax();
  });

  test('user can complete an order end to end @smoke', async ({ checkoutPage }) => {
    await checkoutPage.fillInfo(customer);
    await checkoutPage.clickContinue();
    await checkoutPage.clickFinish();
    await checkoutPage.expectOrderComplete();
  });
});