import { chromium, selectors, FullConfig } from '@playwright/test';
import { LoginPage, InventoryPage } from './pages';
import { users } from './data/users';
import { env } from './config/env';

// Runs ONCE before all tests (see "globalSetup" in playwright.config.ts).
// Logs in through the UI and saves the session, so every test starts already logged in.
async function globalSetup(config: FullConfig) {
  const { baseURL } = config.projects[0].use;

  // globalSetup does not read "use" from the config, so set these by hand
  selectors.setTestIdAttribute('data-test');
  const browser = await chromium.launch();
  const page = await browser.newPage({ baseURL });

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(users.standard.username, users.standard.password);
  await new InventoryPage(page).expectLoaded();

  await page.context().storageState({ path: env.authFile });
  await browser.close();
}

export default globalSetup;
