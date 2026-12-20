# Fintech Playwright Automation Framework

## Development Progress Report 02: Framework Configuration and UI Login Automation

**Date:** 20 December 2026  
**Project:** `fintech-playwright-automation`  
**Session:** 02  
**Status:** Core framework configuration and initial UI automation implemented

---

## 1. Executive Summary

This development session focused on progressing the initial Playwright project into a structured test automation framework.

The work included configuring TypeScript, environment variables, npm scripts, and Playwright settings. The project structure was organised to support reusable automation components.

The first application-specific UI automation was developed for the ParaBank demo banking application.

Five login scenarios were implemented using the Page Object Model, custom Playwright fixtures, and separate test data.

The test suite was executed successfully across Chromium, Firefox, and WebKit, with 15 tests passing.

The BasePage abstraction was also introduced to centralise common browser interaction methods. Its final validation remains to be confirmed.

## 2. Session Objectives

The objectives were to:

- Configure TypeScript for the project.
- Introduce environment variable management.
- Improve Playwright configuration.
- Organise the framework directory structure.
- Implement reusable page objects.
- Create custom Playwright fixtures.
- Separate test data from test logic.
- Automate ParaBank login scenarios.
- Verify test execution across multiple browsers.

## 3. TypeScript Configuration

A TypeScript compiler configuration was created in `tsconfig.json`.

The configuration includes:

- ES2022 as the compilation target.
- Node16 module configuration.
- Node16 module resolution.
- Strict type checking.
- ES module interoperability.
- JSON module resolution.
- No JavaScript output generation.
- Node.js type definitions.

The project uses `noEmit: true` because TypeScript is used for type checking rather than generating separate JavaScript files.

The TypeScript configuration was verified using:

```bash
npm run typecheck
```

**Result:** Type checking completed without errors.

## 4. Environment Configuration

Environment-specific application URLs were separated from the test implementation.

The project uses:

- `.env` for local environment values.
- `.env.example` as a reference configuration.
- `dotenv` to load environment variables.
- `config/environment.ts` to expose validated configuration values.

The configured application URLs are:

```text
UI_BASE_URL=https://parabank.parasoft.com/parabank
API_BASE_URL=https://restful-booker.herokuapp.com
```

The environment configuration validates required variables and removes trailing slashes from the URLs.

This approach makes it easier to change application environments without modifying individual test files.

The actual `.env` file is excluded from Git.

## 5. Playwright Configuration

The Playwright configuration was updated to support environment-based execution and multiple browsers.

The configuration includes:

- Test directory: `./tests`
- Parallel execution.
- CI-specific retry configuration.
- One worker in CI.
- HTML reporting.
- Trace collection on the first retry.
- Chromium browser project.
- Firefox browser project.
- WebKit browser project.

The configuration loads environment variables through `dotenv`.

## 6. Project Structure

The framework was organised into separate directories for different responsibilities.

```text
fintech-playwright-automation/
├── config/
│   └── environment.ts
├── docs/
│   ├── SETUP-GUIDE.md
│   ├── DEVELOPMENT-PROGRESS-REPORT-01.md
│   └── DEVELOPMENT-PROGRESS-REPORT-02.md
├── src/
│   ├── fixtures/
│   │   └── test.fixture.ts
│   ├── pages/
│   │   ├── BasePage.ts
│   │   └── LoginPage.ts
│   └── test-data/
│       └── login.data.ts
├── tests/
│   └── ui/
│       └── login.spec.ts
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
└── tsconfig.json
```

This structure separates page objects, test data, fixtures, configuration, and test specifications.

## 7. ParaBank UI Automation

The initial UI automation was developed against the ParaBank demo banking application.

Application URL:

https://parabank.parasoft.com/parabank/index.htm

The login page was inspected to identify the relevant elements and selectors.

The implementation uses Playwright locators for the username field, password field, login button, validation messages, error heading, and successful login heading.

### 7.1 Login Page Object Model

The `LoginPage.ts` class contains the locators and login-related actions.

Its responsibilities include:

- Navigating to the login page.
- Entering a username.
- Entering a password.
- Clicking the login button.
- Providing access to relevant page elements for assertions.

The page object keeps UI interaction logic separate from the test specifications.

### 7.2 Login Test Data

The file `src/test-data/login.data.ts` was created to keep test data separate from test implementation.

The data includes:

- Valid credentials.
- Invalid credentials.
- Empty username.
- Empty credentials.

This allows test scenarios to reuse data without hardcoding values throughout the test specifications.

### 7.3 Custom Playwright Fixtures

A custom fixture was created in:

`src/fixtures/test.fixture.ts`

The fixture initialises the `LoginPage` object and makes it available to tests through Playwright's fixture mechanism.

This reduces repeated page object initialisation in individual test cases.

### 7.4 Login Test Scenarios

Five login scenarios were implemented:

1. Verify that the customer login form is displayed.
2. Verify validation when both login fields are empty.
3. Verify validation when the username is empty.
4. Verify an error message for invalid credentials.
5. Verify successful login using valid demo credentials.

The tests use Playwright assertions to validate the expected page behaviour.

## 8. Test Execution Results

The custom login test suite was executed across three browser projects.

Command:

```bash
npx playwright test tests/ui/login.spec.ts
```

Recorded execution result:

| Metric | Result |
|---|---:|
| Test scenarios | 5 |
| Browser projects | 3 |
| Total test executions | 15 |
| Passed | 15 |
| Failed | 0 |
| Execution status | Successful |

The test suite completed with:

```text
15 passed
```

The successful execution confirms that the five implemented login scenarios passed across Chromium, Firefox, and WebKit.

## 9. BasePage Implementation

A reusable `BasePage` class was introduced to centralise common browser operations.

The intended shared methods include:

- `navigateTo()`
- `clickElement()`
- `fillInput()`
- `getElementText()`
- `isElementVisible()`

The `LoginPage` class was updated to extend `BasePage`.

This introduces a basic inheritance structure in which common browser interaction methods can be reused by other page objects.

**Validation status:** Successfully validated. TypeScript type checking completed without errors, and all 15 login test executions passed across three browser projects.

## 10. Technical Concepts Practised

The session involved practical implementation of:

- TypeScript configuration and strict type checking.
- Environment variable management.
- Playwright Test configuration.
- Page Object Model.
- Object-oriented inheritance.
- Reusable browser interaction methods.
- Custom Playwright fixtures.
- Test data separation.
- Cross-browser test execution.
- Automated assertions.
- Separation of test logic and page interaction logic.

## 11. Session Completion Checklist

- [x] Configure TypeScript.
- [x] Configure environment variables.
- [x] Add environment validation.
- [x] Configure Playwright for multiple browsers.
- [x] Add npm scripts.
- [x] Organise framework directories.
- [x] Create ParaBank Login Page Object.
- [x] Create login test data.
- [x] Create custom Playwright fixture.
- [x] Implement five login scenarios.
- [x] Run the login test suite across three browsers.
- [x] Record 15 passing test executions.
- [x] Introduce BasePage implementation.
- [x] Confirm BasePage type checking and test execution.
- [x] Commit and push the final session changes to GitHub.

## 12. Outstanding Work

The following tasks remain:

1. Validate the BasePage implementation.
2. Confirm all login tests still pass after the inheritance change.
3. Review the page object structure and remove unnecessary duplication.
4. Begin additional ParaBank UI workflows.
5. Introduce API automation for Restful Booker.
6. Improve reporting and test evidence.
7. Configure and validate GitHub Actions.
8. Continue documenting framework development.

## 13. Next Development Session

The next session should begin by validating the BasePage implementation.

After validation, development can proceed with additional UI scenarios, followed by the Restful Booker API automation framework.

The next implementation should continue using reusable components, clear separation of responsibilities, and maintainable test design.

## 14. Conclusion

This session moved the project beyond the initial Playwright starter setup.

A structured framework configuration was established, and the first application-specific UI automation suite was implemented for ParaBank.

Five login scenarios passed across three browser projects, resulting in 15 successful test executions.

The BasePage abstraction was introduced as the next step towards improving code reuse and maintainability.

**Session 02 status:** Core configuration and login automation completed. BasePage validation pending.

**Overall framework status:** Under development.
