import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly error: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username    = page.getByTestId('username');
    this.password    = page.getByTestId('password');
    this.loginButton = page.getByTestId('login-button');
    this.error       = page.getByTestId('error');
  }

    async goto() {
        await this.page.goto('/');
    }

    async fillUsername(u: string) {
        await this.username.fill(u);
    }

    async fillPassword(p: string) {
        await this.password.fill(p);
    }

    async clickLogin() {
        await this.loginButton.click();
    }

  async login(u: string, p: string) {
    await this.fillUsername(u);
    await this.fillPassword(p);
    await this.clickLogin();
  }

  async expectError(text: string) { await expect(this.error).toContainText(text); }
  async expectOnLoginPage() { await expect(this.loginButton).toBeVisible(); }
}