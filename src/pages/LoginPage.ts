import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { environment } from '../../config/environment';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly validationMessage: Locator;
  readonly errorHeading: Locator;
  readonly invalidCredentialsMessage: Locator;
  readonly accountsOverviewHeading: Locator;

  constructor(page: Page) {
    super(page);

    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.getByRole('button', { name: 'Log In' });

    this.validationMessage = page.getByText(
      'Please enter a username and',
      { exact: false }
    );

    this.errorHeading = page.getByRole('heading', {
      name: 'Error!',
    });

    this.invalidCredentialsMessage = page.getByText(
      'The username and password',
      { exact: false }
    );

    this.accountsOverviewHeading = page.getByRole('heading', {
      name: 'Accounts Overview',
    });
  }

  async navigate(): Promise<void> {
    await this.navigateTo(`${environment.uiBaseUrl}/index.htm`);
  }

  async login(username: string, password: string): Promise<void> {
    await this.fillInput(this.usernameInput, username);
    await this.fillInput(this.passwordInput, password);
    await this.clickElement(this.loginButton);
  }
}