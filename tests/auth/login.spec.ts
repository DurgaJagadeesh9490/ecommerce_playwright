import { test } from '../../fixtures/test';
import { InventoryPage, LoginPage } from '../../pages';
import { users } from '../../data/users';

test.describe('Login', () => {
  // These tests check the login form itself, so they must start logged OUT:
  // an empty storageState overrides the saved session from auth.setup.ts.
  test.describe('login form', () => {
    test.use({ storageState: { cookies: [], origins: [] } });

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
  });

  // Starts logged in (saved session), then logs out
  test('user can log out and returns to login page', async ({ inventoryPage, page }) => {
    await inventoryPage.logout();
    // LoginPage is created directly (not the loginPage fixture, which would open the login URL first)
    await new LoginPage(page).expectOnLoginPage();
  });
});
