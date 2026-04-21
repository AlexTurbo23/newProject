# Playwright TypeScript TodoMVC Test Suite

Automated end-to-end test suite for the [TodoMVC](https://demo.playwright.dev/todomvc/#/) application built with **Playwright** and **TypeScript**, following the **Page Object Model** pattern.

## Features

- **Playwright** — cross-browser E2E automation (Chromium)
- **TypeScript** — full type safety across all test and page files
- **Page Object Model** — maintainable, reusable page abstractions
- **Allure Reporter** — rich, interactive HTML test reports
- **ESLint + Prettier** — consistent code style and quality enforcement
- **Husky pre-push hook** — blocks pushes when linting fails
- **dotenv** — environment variable management via `.env`
- **GitHub Actions** — ready-to-use CI/CD pipeline

## Project Structure

```
├── .github/
│   └── workflows/
│       └── playwright.yml   # GitHub Actions CI workflow
├── .husky/
│   └── pre-push             # Pre-push hook — runs ESLint
├── pages/
│   ├── BasePage.ts          # Abstract base page with shared helpers
│   └── TodoPage.ts          # TodoMVC page object (locators + actions)
├── tests/
│   └── todo.spec.ts         # E2E test specifications
├── .env                     # Local environment variables (git-ignored)
├── .env.example             # Template for environment variables
├── .eslintrc.json           # ESLint configuration
├── .prettierrc              # Prettier configuration
├── playwright.config.ts     # Playwright configuration
├── tsconfig.json            # TypeScript configuration
└── package.json
```

## Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher
- **Git**

## Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd <project-folder>
```

### 2. Install dependencies

```bash
npm install
```

> This also runs the `prepare` script which installs the Husky pre-push git hook automatically.

### 3. Install Playwright browsers

```bash
npx playwright install
```

### 4. Configure environment variables

```bash
cp .env.example .env
```

The default `.env` already targets the demo TodoMVC app. Edit the file to point to a different environment if needed:

```env
BASE_URL=https://demo.playwright.dev/todomvc/#/
```

## Running Tests

| Command                                  | Description                                      |
| ---------------------------------------- | ------------------------------------------------ |
| `npm test`                               | Run all tests headlessly                         |
| `npm run test:headed`                    | Run tests with the browser visible               |
| `npm run test:debug`                     | Run tests in Playwright Inspector (step-through) |
| `npx playwright test tests/todo.spec.ts` | Run a single test file                           |
| `npx playwright test --grep "add a new"` | Run tests matching a pattern                     |

## Test Reports

### Allure report — GitHub Pages (live, auto-published)

After every push to `main`/`master` the report is automatically deployed to:

```
https://alexturbo23.github.io/newProject/
```

> **One-time setup required:** go to `Settings → Pages → Source` and select **GitHub Actions**.

### Allure report (local)

```bash
npm run test:report
```

> Requires the [Allure CLI](https://allurereport.org/docs/install/) to be installed globally (`npm install -g allure-commandline`), or use `npx allure`.

### Playwright built-in HTML report

```bash
npx playwright show-report
```

## Code Quality

| Command                | Description                      |
| ---------------------- | -------------------------------- |
| `npm run lint`         | Check for ESLint issues          |
| `npm run lint:fix`     | Auto-fix ESLint issues           |
| `npm run format`       | Format all files with Prettier   |
| `npm run format:check` | Check formatting without writing |

## Pre-push Hook

A [Husky](https://typicode.github.io/husky/) pre-push hook runs `npm run lint` before every `git push`. If linting fails, the push is **blocked**.

To bypass the hook (use sparingly):

```bash
git push --no-verify
```

## CI/CD — GitHub Actions

The workflow in `.github/workflows/playwright.yml` triggers on every push and pull request to `main`/`master`:

1. Checks out the code
2. Sets up Node.js 20 with npm cache
3. Installs dependencies (`npm ci`)
4. Installs Playwright browsers with OS dependencies
5. Runs ESLint (`npm run lint`)
6. Executes all Playwright tests
7. Generates the Allure report
8. Uploads both the Allure and Playwright HTML reports as downloadable artifacts (kept for 30 days)

### Environment variables in CI

Configure a **Repository Variable** (`Settings → Secrets and variables → Variables`) to override the default:

| Variable   | Description            | Default                                  |
| ---------- | ---------------------- | ---------------------------------------- |
| `BASE_URL` | Target application URL | `https://demo.playwright.dev/todomvc/#/` |

## Environment Variables Reference

| Variable   | Description                            | Required |
| ---------- | -------------------------------------- | -------- |
| `BASE_URL` | Full URL of the application under test | Yes      |
