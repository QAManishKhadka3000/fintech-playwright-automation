import { test, expect } from '../../src/fixtures/test.fixture';
import { loginTestData } from '../../src/test-data/login.data';

test.describe('ParaBank Login Page', () => {

  test('should display the customer login form', async ({ loginPage }) => {
    await loginPage.navigate();

    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('should display validation when login fields are empty', async ({ loginPage }) => {
    await loginPage.navigate();

    await loginPage.login(
      loginTestData.emptyCredentials.username,
      loginTestData.emptyCredentials.password
    );

    await expect(loginPage.validationMessage).toBeVisible();
  });

  test('should display validation when username is empty', async ({ loginPage }) => {
    await loginPage.navigate();

    await loginPage.login(
      loginTestData.emptyUsername.username,
      loginTestData.emptyUsername.password
    );

    await expect(loginPage.validationMessage).toBeVisible();
  });

  test('should display an error for invalid credentials', async ({ loginPage }) => {
    await loginPage.navigate();

    await loginPage.login(
      loginTestData.invalidCredentials.username,
      loginTestData.invalidCredentials.password
    );

    await expect(loginPage.errorHeading).toBeVisible();
    await expect(loginPage.invalidCredentialsMessage).toBeVisible();
  });

  test('should successfully log in with valid credentials', async ({ loginPage }) => {
    await loginPage.navigate();

    await loginPage.login(
      loginTestData.validCredentials.username,
      loginTestData.validCredentials.password
    );

    await expect(loginPage.accountsOverviewHeading).toBeVisible();
  });

});