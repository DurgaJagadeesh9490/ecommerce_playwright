import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly error: Locator;
  readonly subtotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly completeHeader: Locator;

  constructor(page: Page) {
    super(page);
    this.firstName      = page.getByTestId('firstName');
    this.lastName       = page.getByTestId('lastName');
    this.postalCode     = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.finishButton   = page.getByTestId('finish');
    this.error          = page.getByTestId('error');
    this.subtotal       = page.getByTestId('subtotal-label');
    this.tax            = page.getByTestId('tax-label');
    this.total          = page.getByTestId('total-label');
    this.completeHeader = page.getByTestId('complete-header');
  }

  async fillInfo(info: { firstName: string; lastName: string; postalCode: string }) {
    await this.firstName.fill(info.firstName);
    await this.lastName.fill(info.lastName);
    await this.postalCode.fill(info.postalCode);
  }
  async clickContinue() { await this.continueButton.click(); }
  async clickFinish()   { await this.finishButton.click(); }

  private async amount(label: Locator) {
    const text = await label.textContent();               // e.g. "Tax: $3.20"
    return Number(text!.split('$')[1]);
  }

  async expectError(text: string) { await expect(this.error).toContainText(text); }

  async expectTotalIsSubtotalPlusTax() {
    await expect(this.total).toBeVisible();
    const sub = await this.amount(this.subtotal);
    const tax = await this.amount(this.tax);
    const total = await this.amount(this.total);
    expect(total).toBeCloseTo(sub + tax, 2);
  }

  async expectOrderComplete() {
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
  }
}