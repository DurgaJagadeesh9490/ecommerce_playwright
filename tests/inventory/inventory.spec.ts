import { test } from '../../fixtures/test';

test.describe('Products page', () => {
  test('sorting by price low to high orders prices correctly', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    await inventoryPage.expectPricesSortedLowToHigh();
  });

  test('sorting by name Z to A orders names correctly', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('za');
    await inventoryPage.expectNamesSortedZtoA();
  });
});