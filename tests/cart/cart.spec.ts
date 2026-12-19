import { test } from '../../fixtures/test';
import { products } from '../../data/products';

test.describe('Cart', () => {
  test('adding two products updates the cart badge to 2 @smoke', async ({ inventoryPage }) => {
    await inventoryPage.addToCart(products.backpack);
    await inventoryPage.addToCart(products.bikeLight);
    await inventoryPage.expectCartCount(2);
  });

  test('added product appears in the cart', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(products.backpack);
    await inventoryPage.openCart();
    await cartPage.expectItemInCart(products.backpack);
  });

  test('removing a product from the cart clears it', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(products.backpack);
    await inventoryPage.openCart();
    await cartPage.removeItem(products.backpack);
    await cartPage.expectItemNotInCart(products.backpack);
    await cartPage.expectCartCount(0);
  });
});