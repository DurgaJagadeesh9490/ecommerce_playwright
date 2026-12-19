import { test } from '../../fixtures/test';
import { InventoryPage } from '../../pages';
import { users } from '../../data/users';

test.describe('Login', () => {
  test('standard user can log in and sees the Products page @smoke', async ({ loginPage, page }) => {
    await loginPage.login(users.standard.username, users.standard.password);
    await new InventoryPage(page).expectLoaded();
  });

  test('locked-out user is blocked with an error', async ({ loginPage }) => {
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);
    await loginPage.expectError('Sorry, this user has been locked out.');
  });

  test('wrong credentials show an error', async ({ loginPage }) => {
    await loginPage.login(users.invalid.username, users.invalid.password);
    await loginPage.expectError('Username and password do not match');
  });

  test('empty username shows "Username is required"', async ({ loginPage }) => {
    await loginPage.clickLogin();
    await loginPage.expectError('Username is required');
  });

  test('user can log out and returns to login page', async ({ inventoryPage, loginPage }) => {
    await inventoryPage.logout();
    await loginPage.expectOnLoginPage();
  });
});