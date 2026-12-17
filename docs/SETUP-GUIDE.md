# Fintech Playwright Automation Framework

## Setup Guide

**Project:** `fintech-playwright-automation`\
**Language:** TypeScript\
**Automation framework:** Playwright Test\
**Runtime:** Node.js\
**Primary development environment:** macOS

------------------------------------------------------------------------

## 1. Project Overview

This repository is a portfolio project for developing a reusable web and
API test automation framework using Playwright and TypeScript.

The initial application under test is a publicly available demo banking
application. The project is intended to demonstrate:

-   Browser-based UI automation.
-   Maintainable test architecture using the Page Object Model (POM).
-   REST API automation.
-   Positive, negative and regression testing.
-   Test data and environment configuration.
-   Test execution reports and failure evidence.
-   Git version control and GitHub Actions CI.

**Important:** The framework is under active development. Features
described as planned in this guide should not be considered implemented
until their code and tests have been added.

## 2. Prerequisites

The following tools are required:

  -----------------------------------------------------------------------
  Tool                                Purpose
  ----------------------------------- -----------------------------------
  macOS                               Development operating system

  Homebrew                            macOS package manager (optional,
                                      but used in the original setup)

  Node.js and npm                     JavaScript runtime and package
                                      management

  Git                                 Source control

  Visual Studio Code                  Suggested code editor

  Playwright browsers                 Browser engines used by the tests
  -----------------------------------------------------------------------

The original development environment reported:

-   Node.js: `v26.15.0`
-   npm: `11.21.3`
-   Git: `2.50.1`
-   Playwright: `1.66.0`

Versions can change. Check the versions installed on your own machine
before troubleshooting.

## 3. Install and Verify the Tools on macOS

### 3.1 Install Homebrew (if required)

Check whether Homebrew is available:

``` bash
brew --version
```

If the command is not found, install Homebrew using its official
installation instructions:

<https://brew.sh/>

For an Apple Silicon Mac, the usual Homebrew installation path is
`/opt/homebrew`. After installation, configure the shell environment if
the installer instructs you to:

``` bash
echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
eval "$(/opt/homebrew/bin/brew shellenv)"
```

Verify:

``` bash
brew --version
```

### 3.2 Install Node.js

If Node.js is not installed and Homebrew is available:

``` bash
brew install node
```

Verify Node.js and npm:

``` bash
node --version
npm --version
```

Alternatively, install Node.js from the official website:

<https://nodejs.org/en/download/>

### 3.3 Verify Git

``` bash
git --version
```

If Git is unavailable, install Apple's command-line developer tools:

``` bash
xcode-select --install
```

### 3.4 Install Visual Studio Code

Download VS Code from:

<https://code.visualstudio.com/>

The `code` terminal command can be enabled from VS Code using **Cmd +
Shift + P**, then selecting **Shell Command: Install 'code' command in
PATH**.

## 4. Create the Project

The original project was created inside a parent folder named
`softwareTesting`.

To create a new copy:

``` bash
mkdir -p ~/softwareTesting
cd ~/softwareTesting
mkdir fintech-playwright-automation
cd fintech-playwright-automation
```

Initialise a Playwright project with TypeScript:

``` bash
npm init playwright@latest
```

In the setup wizard, select:

-   Language: TypeScript
-   Test directory: `tests`
-   GitHub Actions workflow: Yes, if you want the generated starter
    workflow
-   Install Playwright browsers: Yes

If you are cloning this existing GitHub repository instead of creating a
new one, do not run the initialisation command again. Follow Section 5.

## 5. Clone and Install an Existing Project

After the repository has been published to GitHub, clone it with the
repository URL:

``` bash
git clone <YOUR-GITHUB-REPOSITORY-URL>
cd fintech-playwright-automation
```

Install the dependencies recorded in the lock file:

``` bash
npm ci
```

Install the Playwright browsers required by the configuration:

``` bash
npx playwright install
```

On macOS, if browser dependencies or installation permissions cause
problems, consult the official Playwright installation documentation:

<https://playwright.dev/docs/intro>

Do not run `npm init playwright@latest` inside an existing cloned
project.

## 6. Install and Verify Playwright

The project uses Playwright Test as a development dependency.

Check the installed version:

``` bash
npx playwright --version
```

If you are setting up a new project from scratch, the Playwright
initialisation wizard installs the required package. Avoid installing a
separate global Playwright version for this project; use the version
declared in `package.json` and `package-lock.json`.

## 7. Project Structure

The initial generated project contained the following key files:

``` text
fintech-playwright-automation/
├── tests/
│   └── example.spec.ts
├── package-lock.json
├── package.json
├── playwright.config.ts
├── playwright-report/
└── test-results/
```

The intended framework structure as development progresses is:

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

The second structure is the target architecture. Create each directory
when its corresponding framework component is implemented.

## 8. Run the Tests

From the project root directory, run the complete Playwright test suite:

``` bash
npx playwright test
```

Run tests with a visible browser:

``` bash
npx playwright test --headed
```

Run tests in Playwright UI mode:

``` bash
npx playwright test --ui
```

Run a specific test file:

``` bash
npx playwright test tests/example.spec.ts
```

The exact available test files will change as the project develops.

## 9. View the HTML Report

After a test run, open the HTML report:

``` bash
npx playwright show-report
```

Playwright starts a local report server and prints a local address,
commonly:

`http://localhost:9323`

Stop the local server with **Ctrl + C**. This stops the server; it does
not delete the generated report.

The generated report and test-result files are normally local build
artefacts. They should generally be excluded from source control and
uploaded separately as CI artefacts when required.

## 10. TypeScript Type Checking

Playwright can run TypeScript test files, but a separate TypeScript
compiler check is useful for detecting type errors.

When TypeScript has been added as a project dependency and
`tsconfig.json` has been configured, run:

``` bash
npx tsc --noEmit
```

If the project later defines an npm script named `typecheck`, use:

``` bash
npm run typecheck
```

Do not assume this script exists until it has been added to
`package.json`.

## 11. Environment Variables and Test Data

As the framework grows, environment-specific values such as base URLs
and test credentials should be managed outside test source code.

Planned conventions:

-   Keep local secrets in `.env`.
-   Commit a `.env.example` containing placeholder variable names only.
-   Add `.env` to `.gitignore`.
-   Never commit real passwords, access tokens, customer information or
    production banking data.
-   Use dedicated demo accounts and non-sensitive test data.

The dotenv package and environment configuration should be added when
the framework requires them.

## 12. Application Under Test

### UI application

ParaBank demo banking application:

<https://parabank.parasoft.com/parabank/index.htm>

Planned UI scenarios include:

-   Login page validation.
-   Successful and unsuccessful login.
-   Account overview and balance checks.
-   Fund transfer.
-   Bill payment.
-   Form validation and negative scenarios.

The actual application behaviour, test data and selectors must be
inspected before implementing each test. Do not assume demo data is
permanent.

### API practice application

Restful Booker:

<https://restful-booker.herokuapp.com/>

Planned API scenarios include creating, retrieving, updating and
deleting booking records, plus checking HTTP status codes and response
bodies.

These are practice applications, not real banking services. Do not
submit real personal or financial information.

## 13. Git Workflow

Check the working tree:

``` bash
git status
```

Review remotes:

``` bash
git remote -v
```

After the repository has been initialised and a GitHub remote
configured, stage and commit appropriate source files:

``` bash
git add .
git commit -m "chore: initialise Playwright TypeScript framework"
git push -u origin main
```

Before pushing, verify that:

-   `.env` and secrets are excluded.
-   `node_modules/` is excluded.
-   Generated reports and test results are excluded unless intentionally
    stored as CI artefacts.
-   The remote URL points to the intended repository.
-   The project does not contain confidential employer or customer
    material.

## 14. Troubleshooting

### `brew: command not found`

Check whether Homebrew is installed. If it is installed under
`/opt/homebrew`, configure the shell PATH as described in Section 3.1.

### `node` or `npm: command not found`

Install Node.js, then close and reopen Terminal. Verify with:

``` bash
node --version
npm --version
```

### `npx playwright: command not found`

From the project root, install dependencies:

``` bash
npm install
```

Then check:

``` bash
npx playwright --version
```

### Browser executable is missing

Install the browsers required by the project:

``` bash
npx playwright install
```

### HTML report does not open

Run the tests first, then:

``` bash
npx playwright show-report
```

If the default port is occupied, consult the Playwright HTML reporter
documentation for configuring a different port.

## 15. Official References

-   Playwright documentation: <https://playwright.dev/docs/intro>
-   Playwright Test configuration:
    <https://playwright.dev/docs/test-configuration>
-   Playwright reporters: <https://playwright.dev/docs/test-reporters>
-   TypeScript documentation: <https://www.typescriptlang.org/docs/>
-   Node.js downloads: <https://nodejs.org/en/download/>
-   Homebrew: <https://brew.sh/>
-   Git documentation: <https://git-scm.com/doc>

------------------------------------------------------------------------

**Document status:** Initial setup guide.\
**Project status:** Initial Playwright project created and sample tests
executed. Framework architecture and advanced components are planned for
subsequent development.
