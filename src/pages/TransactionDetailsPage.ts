
import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class TransactionDetailsPage extends BasePage {
  readonly transactionDetailsHeading: Locator;

  readonly transactionIdLabel: Locator;
  readonly dateLabel: Locator;
  readonly descriptionLabel: Locator;
  readonly typeLabel: Locator;
  readonly amountLabel: Locator;

  constructor(page: Page) {
    super(page);

    this.transactionDetailsHeading = page.getByRole('heading', {
      name: 'Transaction Details',
    });

    this.transactionIdLabel = page.getByText('Transaction ID:', {
      exact: true,
    });

    this.dateLabel = page.getByRole('cell', {
      name: 'Date:',
      exact: true,
    });

    this.descriptionLabel = page.getByText('Description:', {
      exact: true,
    });

    this.typeLabel = page.getByText('Type:', {
      exact: true,
    });

    this.amountLabel = page.getByText('Amount:', {
      exact: true,
    });
  }

  async getFieldValue(label: Locator): Promise<string> {
    const row = label.locator('xpath=..');
    const valueCell = row.locator('td').nth(1);

    return (await valueCell.innerText()).trim();
  }

  async getTransactionDetails() {
    return {
      transactionId: await this.getFieldValue(this.transactionIdLabel),
      date: await this.getFieldValue(this.dateLabel),
      description: await this.getFieldValue(this.descriptionLabel),
      type: await this.getFieldValue(this.typeLabel),
      amount: await this.getFieldValue(this.amountLabel),
    };
  }
}
