
import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AccountsOverviewPage extends BasePage {
  readonly accountsOverviewHeading: Locator;
  readonly accountColumn: Locator;
  readonly balanceColumn: Locator;
  readonly availableAmountColumn: Locator;
  readonly accountLinks: Locator;
  readonly totalCell: Locator;

  constructor(page: Page) {
    super(page);

    this.accountsOverviewHeading = page.getByRole('heading', {
      name: 'Accounts Overview',
    });

    this.accountColumn = page.getByRole('columnheader', {
      name: 'Account',
    });

    this.balanceColumn = page.getByRole('columnheader', {
      name: 'Balance*',
    });

    this.availableAmountColumn = page.getByRole('columnheader', {
      name: 'Available Amount',
    });

    // Account numbers are displayed as numeric links.
    this.accountLinks = page.getByRole('link').filter({
      hasText: /^\d+$/,
    });

    this.totalCell = page.getByRole('cell', {
      name: 'Total',
      exact: true,
    });
  }

  async getAccountNumbers(): Promise<string[]> {
    const accountNumbers = await this.accountLinks.allTextContents();

    return accountNumbers.map((accountNumber) =>
      accountNumber.trim()
    );
  }

  async openAccount(accountNumber: string): Promise<void> {
    await this.page.getByRole('link', {
      name: accountNumber,
      exact: true,
    }).click();
  }
}
