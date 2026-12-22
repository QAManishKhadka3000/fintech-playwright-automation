
import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AccountDetailsPage extends BasePage {
  readonly accountDetailsHeading: Locator;
  readonly accountNumberLabel: Locator;
  readonly accountTypeLabel: Locator;
  readonly balanceLabel: Locator;
  readonly availableLabel: Locator;

  readonly accountActivityHeading: Locator;
  readonly monthDropdown: Locator;
  readonly transactionTypeDropdown: Locator;
  readonly goButton: Locator;
  readonly noTransactionsMessage: Locator;

  readonly transactionLinks: Locator;

  constructor(page: Page) {
    super(page);

    this.accountDetailsHeading = page.getByRole('heading', {
      name: 'Account Details',
    });

    this.accountNumberLabel = page.getByRole('cell', {
      name: 'Account Number:',
    });

    this.accountTypeLabel = page.getByRole('cell', {
      name: 'Account Type:',
    });

    this.balanceLabel = page.getByRole('cell', {
      name: 'Balance:',
    });

    this.availableLabel = page.getByRole('cell', {
      name: 'Available:',
    });

    this.accountActivityHeading = page.getByRole('heading', {
      name: 'Account Activity',
    });

    this.monthDropdown = page.locator('#month');
    this.transactionTypeDropdown = page.locator('#transactionType');

    this.goButton = page.getByRole('button', {
      name: 'Go',
    });

    this.noTransactionsMessage = page.getByText(
      'No transactions found.',
      { exact: true }
    );

    this.transactionLinks = page.locator(
      'a[href*="transaction.htm"]'
    );
  }

  async filterTransactions(
    month: string,
    transactionType: string
  ): Promise<void> {
    await this.monthDropdown.selectOption({ label: month });
    await this.transactionTypeDropdown.selectOption({
      label: transactionType,
    });
    await this.goButton.click();
  }

  async getTransactionDescriptions(): Promise<string[]> {
    return (await this.transactionLinks.allTextContents()).map(
      (description) => description.trim()
    );
  }

  async openTransaction(index = 0): Promise<void> {
    await this.transactionLinks.nth(index).click();
  }
}
