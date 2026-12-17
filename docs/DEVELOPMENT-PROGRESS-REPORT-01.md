# Fintech Playwright Automation Framework

## Development Progress Report 01: Environment Setup and Project Initialisation

**Date:** 18 December 2026\
**Project:** `fintech-playwright-automation`\
**Developer:** Manish Khadka\
**Session:** 01\
**Status:** Initial project setup completed

------------------------------------------------------------------------

## 1. Executive Summary

This development session established the local macOS environment and
initialised a Playwright project using TypeScript.

The initial Playwright test suite executed successfully. Six sample
tests passed, and the HTML report was generated and opened locally.

The session also included an inspection of the generated project
structure, npm package configuration and Playwright configuration. Based
on that review, the next framework development tasks were identified.

This report records work actually completed and distinguishes it from
planned work.

## 2. Project Objective

The objective is to develop a maintainable, reusable test automation
framework using Playwright and TypeScript.

The framework is intended to demonstrate skills relevant to QA
Automation Engineer roles, including:

-   Web UI automation.
-   Page Object Model (POM).
-   REST API testing.
-   Positive and negative test coverage.
-   Reusable fixtures and utilities.
-   Test data and environment configuration.
-   Test execution reporting and debugging.
-   Git and GitHub version control.
-   Continuous integration using GitHub Actions.

A demo banking application is planned as the initial UI application
under test.

## 3. Development Environment

The following versions were reported in the development session:

  -----------------------------------------------------------------------
  Component               Reported version        Purpose
  ----------------------- ----------------------- -----------------------
  Node.js                 `v26.15.0`              JavaScript runtime

  npm                     `11.21.3`               Package management

  Git                     `2.50.1`                Version control

  Playwright              `1.66.0`                Browser automation

  TypeScript              Used by generated       Test programming
                          Playwright tests;       language
                          compiler setup not yet  
                          verified                

  Operating system        macOS                   Development environment
  -----------------------------------------------------------------------

The project was developed on a MacBook Air using macOS Terminal and the
Zsh shell.

## 4. Homebrew Installation and Configuration

The first Homebrew verification command was:

``` bash
brew --version
```

The Terminal returned:

``` text
zsh: command not found: brew
```

This indicated that the `brew` command was unavailable in the shell.

Homebrew was then installed. For an Apple Silicon Mac, the following
shell configuration was used:

``` bash
echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
eval "$(/opt/homebrew/bin/brew shellenv)"
```

Homebrew provides a package manager for installing development tools on
macOS.

**Outcome:** The user reported that the required installations were
completed. The initial `brew` command issue was resolved during setup.

## 5. Project Directory Creation

The project was created inside the existing `softwareTesting` directory.

The working directory was:

``` text
softwareTesting/fintech-playwright-automation
```

Commands used:

``` bash
mkdir fintech-playwright-automation
cd fintech-playwright-automation
```

This created a dedicated location for the new automation framework.

## 6. Playwright Project Initialisation

The Playwright project was initialised using:

``` bash
npm init playwright@latest
```

The setup wizard was used to initialise the project with TypeScript and
a `tests` directory. The wizard also offered GitHub Actions workflow
generation and browser installation.

The Playwright command was then verified:

``` bash
npx playwright --version
```

Output:

``` text
Version 1.66.0
```

**Outcome:** Playwright 1.66.0 was available from the project
environment.

## 7. Initial Test Execution

The generated sample tests were executed:

``` bash
npx playwright test
```

Terminal output:

``` text
Running 6 tests using 5 workers

6 passed (9.6s)

To open last HTML report run:
npx playwright show-report
```

### Results

  Metric                        Result
  ---------------------- -------------
  Total tests executed               6
  Passed                             6
  Failed                             0
  Workers                            5
  Execution time           9.6 seconds

**Result:** The initial sample test suite passed.

These six tests were generated sample tests. They were not custom
banking workflow tests and should not be presented as completed banking
test coverage.

## 8. HTML Report Verification

The HTML report was opened using:

``` bash
npx playwright show-report
```

The Terminal displayed:

``` text
Serving HTML report at http://localhost:9323.
Press Ctrl+C to quit.
```

The report server started successfully. It was stopped using `Ctrl + C`.

The generated report was visible in the project at:

``` text
playwright-report/index.html
```

Stopping the local report server did not remove the report.

**Outcome:** Playwright HTML reporting was verified.

## 9. Project Structure Inspection

The generated files were inspected using:

``` bash
find . -maxdepth 3 \
-not -path './node_modules*' \
-not -path './.git*' \
-type f
```

The following files were observed:

``` text
tests/example.spec.ts
package-lock.json
package.json
playwright-report/index.html
playwright.config.ts
test-results/.last-run.json
```

The `node_modules` directory was excluded from the command output.

### 9.1 Review of `package.json`

The file was inspected using:

``` bash
cat package.json
```

The reported configuration included:

``` json
{
  "name": "fintech-playwright-automation",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {},
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "commonjs",
  "devDependencies": {
    "@playwright/test": "^1.66.0",
    "@types/node": "^26.6.12"
  }
}
```

Observations:

-   The project name was set to `fintech-playwright-automation`.
-   Playwright Test was listed as a development dependency.
-   Node.js type definitions were listed as a development dependency.
-   The `scripts` object was empty at the time of inspection.
-   An explicit TypeScript compiler configuration had not yet been
    verified.

### 9.2 Review of `playwright.config.ts`

The Playwright configuration was inspected using:

``` bash
cat playwright.config.ts
```

The existing configuration included:

-   Test directory set to `./tests`.
-   Fully parallel test execution enabled.
-   `forbidOnly` enabled in CI.
-   Two retries configured in CI.
-   One worker configured in CI.
-   HTML reporter enabled.
-   Trace collection set to `on-first-retry`.
-   Browser projects configured for Chromium, Firefox and WebKit.

The configuration provided a working starting point for browser-based
automation.

## 10. Technical Assessment

The initial project was operational, but it was still a basic Playwright
starter project rather than a complete reusable framework.

The following gaps were identified:

  -----------------------------------------------------------------------
  Area                    Position at end of      Required work
                          session                 
  ----------------------- ----------------------- -----------------------
  Playwright installation Verified                Retain project
                                                  dependency

  Sample test execution   Six tests passed        Add
                                                  application-specific
                                                  tests

  HTML reporting          Verified                Improve evidence and CI
                                                  artefacts

  Page Object Model       Not implemented         Create page classes

  API automation          Not implemented         Create reusable API
                                                  clients

  Fixtures                Not implemented         Add shared setup and
                                                  teardown

  Test data               Not organised           Create test data
                                                  modules

  TypeScript compiler     Not verified as         Add compiler and strict
                          installed               type checking

  Environment variables   Not configured          Add safe environment
                                                  configuration

  npm scripts             Empty at inspection     Add standard test
                                                  commands

  GitHub remote           Not verified            Inspect and configure
                                                  repository

  CI/CD                   Not verified            Configure and validate
                                                  GitHub Actions
  -----------------------------------------------------------------------

## 11. Planned Framework Architecture

The target structure is:

``` text
fintech-playwright-automation/
├── .github/
│   └── workflows/
├── config/
├── docs/
├── src/
│   ├── api/
│   ├── fixtures/
│   ├── pages/
│   ├── test-data/
│   └── utils/
├── tests/
│   ├── api/
│   ├── regression/
│   └── ui/
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
└── tsconfig.json
```

This is the intended architecture, not a claim that all directories and
files were already implemented in Session 01.

## 12. Planned Applications Under Test

### 12.1 ParaBank demo banking application

URL: <https://parabank.parasoft.com/parabank/index.htm>

Planned UI scenarios:

1.  Verify the login page.
2.  Verify successful login.
3.  Verify unsuccessful login.
4.  Verify account overview.
5.  Verify account balance.
6.  Verify fund transfer.
7.  Verify bill payment.
8.  Verify form validation.

The application must be inspected before selectors, test credentials and
expected results are defined.

### 12.2 Restful Booker API

URL: <https://restful-booker.herokuapp.com/>

Planned API scenarios:

1.  Create a booking.
2.  Retrieve booking details.
3.  Update a booking.
4.  Delete a booking.
5.  Validate HTTP status codes.
6.  Validate response bodies.
7.  Test invalid requests and authentication behaviour.

These scenarios remain planned until implemented and executed.

## 13. Work Completed Checklist

-   [x] Prepared the macOS development environment.
-   [x] Resolved the Homebrew command availability issue.
-   [x] Verified Node.js.
-   [x] Verified npm.
-   [x] Verified Git.
-   [x] Installed and verified Playwright.
-   [x] Created the project directory.
-   [x] Initialised a Playwright TypeScript project.
-   [x] Executed the generated sample tests.
-   [x] Recorded six passing tests.
-   [x] Opened the Playwright HTML report.
-   [x] Inspected the generated project files.
-   [x] Reviewed `package.json`.
-   [x] Reviewed `playwright.config.ts`.
-   [x] Identified improvements for framework development.

## 14. Next Development Session

The next session should focus on the following tasks:

1.  Confirm the current Git repository status and remote configuration.
2.  Install the TypeScript compiler and dotenv if they are not already
    present.
3.  Add and verify `tsconfig.json`.
4.  Create the planned framework directories.
5.  Add useful npm scripts.
6.  Create a `.gitignore` file.
7.  Create this documentation folder and save the project reports.
8.  Inspect ParaBank's actual login page and selectors.
9.  Implement the first Login Page Object Model.
10. Create and execute valid and invalid login tests.
11. Initialise or connect the GitHub repository and push the project.

## 15. Conclusion

The first development session successfully established the local
Playwright environment and initialised the TypeScript automation
project.

The six generated sample tests passed in 9.6 seconds, and the HTML
report server was successfully started.

The project is now ready for the next stage: developing reusable
framework components and implementing real UI and API test scenarios.

**Session 01 status:** Completed.\
**Overall framework status:** Initialised; framework architecture and
application-specific automation are still in progress.

------------------------------------------------------------------------

## Appendix A: Commands Used During Session 01

``` bash
brew --version
node --version
npm --version
git --version

mkdir fintech-playwright-automation
cd fintech-playwright-automation

npm init playwright@latest

npx playwright --version
npx playwright test
npx playwright show-report

find . -maxdepth 3 \
-not -path './node_modules*' \
-not -path './.git*' \
-type f

cat package.json
cat playwright.config.ts
```

## Appendix B: Documentation and Learning References

-   Playwright documentation: <https://playwright.dev/docs/intro>
-   Playwright Test configuration:
    <https://playwright.dev/docs/test-configuration>
-   Playwright reporters: <https://playwright.dev/docs/test-reporters>
-   TypeScript documentation: <https://www.typescriptlang.org/docs/>
-   Node.js: <https://nodejs.org/>
-   Homebrew: <https://brew.sh/>
-   Git: <https://git-scm.com/doc>
