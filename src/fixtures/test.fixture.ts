
import { test as base, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { AccountsOverviewPage } from '../pages/AccountsOverviewPage';
import { AccountDetailsPage } from '../pages/AccountDetailsPage';
import { TransactionDetailsPage } from '../pages/TransactionDetailsPage';

type TestFixtures = {
  loginPage: LoginPage;
  accountsOverviewPage: AccountsOverviewPage;
  accountDetailsPage: AccountDetailsPage;
  transactionDetailsPage: TransactionDetailsPage;
};

export const test = base.extend<TestFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  accountsOverviewPage: async ({ page }, use) => {
    await use(new AccountsOverviewPage(page));
  },

  accountDetailsPage: async ({ page }, use) => {
    await use(new AccountDetailsPage(page));
  },

  transactionDetailsPage: async ({ page }, use) => {
    await use(new TransactionDetailsPage(page));
  },
});

export { expect };
