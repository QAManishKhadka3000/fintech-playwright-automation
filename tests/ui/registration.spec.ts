
import { test, expect } from '@playwright/test';

import { RegistrationPage } from '../../src/pages/RegistrationPage';
import { generateCustomerData } from '../../src/test-data/customer.data';

test.describe('ParaBank Customer Registration', () => {

  test('should successfully register a new customer', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);
    const customer = generateCustomerData();

    await registrationPage.navigate();
    await registrationPage.registerCustomer(customer);

    console.log('Registration username:', customer.username);

    await expect(
     page.getByText(
      `Welcome ${customer.firstName} ${customer.lastName}`,
     { exact: true }
     )
    ).toBeVisible();

    await expect(
     page.getByRole('heading', {
      name: `Welcome ${customer.username}`,
    exact: true,
     })
     ).toBeVisible();
  });

});