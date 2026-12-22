# Fintech Playwright Automation Framework

## Development Progress Report 03: Dynamic Customer Registration and Login Workflow Preparation

**Date:** 22 December 2026  
**Project:** `fintech-playwright-automation`  
**Session:** 03  
**Status:** Dynamic customer registration implemented; registration-to-login workflow under development

---

## 1. Executive Summary

This development session focused on extending the existing Playwright automation framework with customer registration for the ParaBank demo banking application.

The registration workflow was implemented using the existing Page Object Model structure. A dedicated `RegistrationPage` class was introduced to manage registration form interactions.

A customer test-data generator was created to produce different first names, last names, and usernames for each registration execution. This addresses a limitation of the demo application, which rejects usernames that have already been registered.

The registration workflow was exercised, and a successful registration was observed using dynamically generated customer details. The test is being refined to validate the registration confirmation using Playwright assertions.

The session also covered the next step of using the generated credentials to perform a login in a fresh browser context. Automatic screenshots for failed tests were introduced as a Playwright configuration improvement.

The final result of the latest registration test execution and the Git push must be recorded after verification.

## 2. Session Objectives

The objectives were to:

- Extend the ParaBank UI automation framework.
- Implement customer registration using the Page Object Model.
- Create reusable customer test data.
- Generate unique customer names and usernames for repeated registrations.
- Validate the registration success page.
- Reuse generated credentials for login.
- Configure screenshots for failed tests.
- Document the development work and prepare changes for GitHub.

## 3. Registration Page Object Model

A dedicated page object was created in:

`src/pages/RegistrationPage.ts`

The `RegistrationPage` class extends the existing `BasePage` class.

Its responsibilities include:

- Navigating to the ParaBank registration page.
- Locating the customer registration fields.
- Entering customer information.
- Entering the username and password.
- Confirming the password.
- Submitting the registration form.
- Providing a locator for the customer welcome message.

The page object separates registration page interactions from the test specification.

## 4. Dynamic Customer Test Data

A customer data generator was created in:

`src/test-data/customer.data.ts`

The file defines a `CustomerData` interface and a `generateCustomerData()` function.

The generated data includes:

- First name.
- Last name.
- Street address.
- City.
- State.
- ZIP code.
- Phone number.
- SSN.
- Username.
- Password.

The first name, last name, and username use a generated suffix so that they differ between registration runs.

This change is important because ParaBank does not accept a username that already exists. Earlier registration attempts using a repeated username returned the message:

`This username already exists.`

The generator uses synthetic test information. The SSN and other personal details are not real customer information and should only be used in the demo test environment. The SSN format should continue to be checked against the application's validation requirements.

## 5. ParaBank Customer Registration Automation

The registration test is maintained in:

`tests/ui/registration.spec.ts`

The test uses:

- `RegistrationPage` for registration interactions.
- `generateCustomerData()` for unique customer details.
- Playwright Test assertions to validate the result.

The intended success checks validate both:

1. The welcome heading containing the generated username.
2. The welcome message containing the generated first name and last name.

Example assertions:

```typescript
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
```

The assertions verify the application state. Clicking the welcome text, as recorded during manual Playwright Codegen exploration, is not required for this validation.

A successful registration was observed during the earlier execution. Subsequent test runs exposed the duplicate-username issue, which led to the dynamic test-data improvement.

## 6. Registration and Login Workflow

The next workflow is to use the credentials generated during registration to log in.

The proposed sequence is:

1. Generate customer data.
2. Register the customer.
3. Verify the registration success page.
4. Retain the generated username and password in the customer object.
5. Create a fresh browser context.
6. Navigate to the login page.
7. Log in using the generated credentials.
8. Verify the Accounts Overview page.

A fresh browser context is proposed because the application may automatically authenticate a customer after registration. A separate context allows the login test to begin without relying on that existing authenticated session.

The combined registration-to-login workflow must be executed and verified before it is recorded as complete.

## 7. Screenshot on Test Failure

The Playwright configuration was updated in discussion to introduce automatic screenshots for failed tests.

The intended configuration is:

```typescript
use: {
  baseURL: process.env.UI_BASE_URL,
  screenshot: 'only-on-failure',
  trace: 'on-first-retry',
},
```

With this configuration, Playwright captures a screenshot when a test fails. Trace collection remains configured for the first retry.

The generated test evidence is stored under the test-results directory. The existing `.gitignore` excludes generated test results and Playwright reports.

The saved configuration should be checked before the changes are committed.

## 8. Project Structure

The project has continued to expand from the structure recorded in Development Progress Report 02.

Relevant files visible in the current project workspace include:

```text
fintech-playwright-automation/
├── config/
│   └── environment.ts
├── docs/
│   ├── SETUP-GUIDE.md
│   ├── DEVELOPMENT-PROGRESS-REPORT-01.md
│   ├── DEVELOPMENT-PROGRESS-REPORT-02.md
│   └── DEVELOPMENT-PROGRESS-REPORT-03.md
├── src/
│   ├── api/
│   ├── fixtures/
│   │   └── test.fixture.ts
│   ├── pages/
│   │   ├── AccountDetailsPage.ts
│   │   ├── AccountsOverviewPage.ts
│   │   ├── BasePage.ts
│   │   ├── LoginPage.ts
│   │   ├── RegistrationPage.ts
│   │   └── TransactionDetailsPage.ts
│   ├── test-data/
│   │   ├── customer.data.ts
│   │   └── login.data.ts
│   └── utils/
├── tests/
│   ├── api/
│   ├── regression/
│   └── ui/
│       ├── login.spec.ts
│       └── registration.spec.ts
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
└── tsconfig.json
```

This structure reflects the current workspace screenshot. Some folders, including `api`, `regression`, and `utils`, are present as directories for the continuing framework development.

## 9. Technical Concepts Practised

The session involved practical implementation and review of:

- Page Object Model.
- TypeScript interfaces.
- Reusable test-data generation.
- Dynamic test data.
- Playwright locators.
- Playwright assertions.
- Browser contexts.
- Registration and authentication workflow design.
- Screenshot capture on test failure.
- Test evidence and debugging.
- Git change review and development documentation.

## 10. Session Completion Checklist

- [x] Create the Registration Page Object.
- [x] Add registration form locators.
- [x] Implement the customer registration method.
- [x] Create the customer data interface.
- [x] Create a dynamic customer data generator.
- [x] Address duplicate username failures with unique generated usernames.
- [x] Observe a successful registration using generated customer details.
- [x] Identify the registration success-page elements using Codegen.
- [x] Define success assertions for the generated customer name and username.
- [x] Plan login using the generated credentials in a fresh browser context.
- [x] Introduce the Playwright configuration for screenshots on failure.
- [ ] Confirm the latest registration test passes with both success assertions enabled.
- [ ] Confirm the combined registration-to-login workflow passes.
- [ ] Confirm the screenshot configuration is saved and validated.
- [ ] Run the final type check and relevant test suite.
- [ ] Commit and push the final session changes to GitHub.

## 11. Outstanding Work

The following tasks remain:

1. Confirm that the latest customer data generator produces accepted unique registration data.
2. Run the registration test with both success assertions enabled.
3. Complete and validate login using the generated credentials.
4. Verify the Accounts Overview page after login.
5. Capture the generated account number dynamically.
6. Open the Account Details page using the generated account number.
7. Validate the screenshot-on-failure configuration.
8. Run the relevant browser projects and record the actual results.
9. Commit and push the reviewed changes to GitHub.

## 12. Next Development Session

The next session should begin by confirming the registration test result and validating the combined registration-to-login workflow.

After login is verified, development can proceed with account overview automation, dynamic account number capture, and account details validation.

The existing Page Object Model, fixtures, and test-data separation should continue to be used as the framework expands.

## 13. Conclusion

This session extended the framework from login automation into customer registration.

The main improvement was the introduction of dynamic customer test data to address duplicate username failures in the ParaBank demo application. The registration workflow now uses a dedicated page object and generated customer details.

The next milestone is to complete and verify the registration-to-login workflow, then continue with account-level automation.

**Session 03 status:** Customer registration implementation and dynamic test-data generation completed; final registration validation and login integration pending.

**Overall framework status:** Under development.
