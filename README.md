# Playwright TypeScript TodoMVC Test Suite

Automated end-to-end test suite for the [TodoMVC](https://demo.playwright.dev/todomvc/#/) application built with **Playwright** and **TypeScript**, following the **Page Object Model** pattern.

---

## Tech Stack

| Tool / Library                                                 | Version | Purpose                                |
| -------------------------------------------------------------- | ------- | -------------------------------------- |
| [Playwright](https://playwright.dev/)                          | 1.59.1  | Browser automation & test runner       |
| [TypeScript](https://www.typescriptlang.org/)                  | 5.9.3   | Type-safe language                     |
| [allure-playwright](https://allurereport.org/docs/playwright/) | 3.7.1   | Allure reporter integration            |
| [allure-commandline](https://allurereport.org/docs/install/)   | 2.38.1  | Allure CLI for local report generation |
| [ESLint](https://eslint.org/)                                  | 8.57.1  | Linting                                |
| [@typescript-eslint](https://typescript-eslint.io/)            | 8.59.0  | TypeScript-aware lint rules            |
| [Prettier](https://prettier.io/)                               | 3.8.3   | Code formatting                        |
| [Husky](https://typicode.github.io/husky/)                     | 9.1.7   | Git hooks                              |
| [dotenv](https://github.com/motdotla/dotenv)                   | 16.6.1  | Environment variable loading           |
| Node.js                                                        | ≥ 18    | Runtime                                |

---

## Features

- Cross-browser E2E automation (Chromium, Firefox, WebKit)
- Page Object Model — maintainable, reusable page abstractions
- Allure Reporter with history trends, environment info, categories, and labels
- Auto-published Allure report on GitHub Pages after every CI run
- ESLint + Prettier for consistent code quality
- Husky pre-push hook — blocks pushes when linting fails
- Environment variable management via `.env`
- GitHub Actions CI/CD pipeline

---

## Project Structure

```
├── .github/
│   └── workflows/
│       └── playwright.yml   # GitHub Actions CI workflow
├── .husky/
│   └── pre-push             # Pre-push hook — runs ESLint
├── allure/
│   └── categories.json      # Custom Allure defect categories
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

---

## Prerequisites

- **Node.js** v18 or higher — [download](https://nodejs.org/)
- **npm** v9 or higher (bundled with Node.js)
- **Git**

---

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/AlexTurbo23/newProject.git
cd newProject
```

### 2. Install dependencies

```bash
npm install
```

> The `prepare` script runs automatically and installs the Husky pre-push git hook.

### 3. Install Playwright browsers

```bash
# Install all browsers
npx playwright install

# Or install only Chromium to save space
npx playwright install chromium
```

### 4. Configure environment variables

```bash
# Windows
copy .env.example .env

# macOS / Linux
cp .env.example .env
```

Open `.env` and set the target URL:

```env
BASE_URL=https://demo.playwright.dev/todomvc/#/
```

To target a different environment (e.g. staging):

```env
BASE_URL=https://staging.your-app.com/
```

You can also pass the variable inline without editing `.env`:

```bash
# macOS / Linux
BASE_URL=https://staging.your-app.com/ npm test

# Windows PowerShell
$env:BASE_URL="https://staging.your-app.com/"; npm test
```

---

## Running Tests Locally

| Command                                  | Description                                          |
| ---------------------------------------- | ---------------------------------------------------- |
| `npm test`                               | Run all tests headlessly (all configured browsers)   |
| `npm run test:headed`                    | Run with a visible browser window                    |
| `npm run test:debug`                     | Open Playwright Inspector for step-through debugging |
| `npx playwright test tests/todo.spec.ts` | Run a single test file                               |
| `npx playwright test --grep "filter"`    | Run tests whose name matches a pattern               |
| `npx playwright test --project=chromium` | Run only on Chromium                                 |

**Example: run tests and open the HTML report immediately after**

```bash
npm test ; npx playwright show-report
```

**Example output in the terminal:**

```
Running 8 tests using 4 workers

  ✓  1 [chromium] › todo.spec.ts:13 › TodoMVC — CRUD operations › should add a new todo item (1.2s)
  ✓  2 [chromium] › todo.spec.ts:32 › TodoMVC — CRUD operations › should add multiple todo items (0.9s)
  ✓  3 [chromium] › todo.spec.ts:48 › TodoMVC — CRUD operations › should complete a todo item (1.1s)
  ✓  4 [chromium] › todo.spec.ts:70 › TodoMVC — CRUD operations › should show correct active todo count (1.3s)
  ✓  5 [chromium] › todo.spec.ts:93 › TodoMVC — Filters › should filter active todos (1.0s)
  ✓  6 [chromium] › todo.spec.ts:112 › TodoMVC — Filters › should filter completed todos (1.0s)
  ✓  7 [chromium] › todo.spec.ts:131 › TodoMVC — Filters › should show all todos when All filter is selected (1.1s)
  ✓  8 [chromium] › todo.spec.ts:153 › TodoMVC — Bulk actions › should clear all completed todos (1.2s)

  8 passed (6.3s)
```

---

## Test Reports

### Allure report — GitHub Pages (live, auto-published)

After every push to `main`/`master` the Allure report is automatically deployed to:

```
https://alexturbo23.github.io/newProject/
```

> **One-time setup:** `Settings → Pages → Source → GitHub Actions`

The report includes:

- **Overview** — pass/fail summary and total duration
- **Behaviors** — tests grouped by Feature → Story
- **Graphs** — severity distribution, duration trends
- **Timeline** — per-worker execution timeline
- **Trend** — pass/fail history across multiple CI runs
- **Environment** — BASE_URL, browser, OS, branch, commit SHA, triggered by
- **Categories** — defects split into "Product defects" vs "Infrastructure issues"

### Allure report (local)

```bash
# Run tests first, then generate and open the report
npm test
npm run test:report
```

> Requires [Allure CLI](https://allurereport.org/docs/install/): `npm install -g allure-commandline`

### Playwright built-in HTML report

```bash
npx playwright show-report
```

The HTML report opens in your browser and shows screenshots and traces for every failed test.

**On failure**, artifacts are automatically saved to `test-results/`:

```
test-results/
└── todo-spec-ts-TodoMVC-CRUD-should-add-chromium/
    ├── test-failed-1.png      ← screenshot at failure point
    └── trace.zip              ← full Playwright trace (open with trace viewer)
```

Open a trace:

```bash
npx playwright show-trace test-results/<test-folder>/trace.zip
```

---

## Code Quality

| Command                | Description                      |
| ---------------------- | -------------------------------- |
| `npm run lint`         | Check for ESLint issues          |
| `npm run lint:fix`     | Auto-fix ESLint issues           |
| `npm run format`       | Format all files with Prettier   |
| `npm run format:check` | Check formatting without writing |

---

## Pre-push Hook

A [Husky](https://typicode.github.io/husky/) pre-push hook runs `npm run lint` before every `git push`. If linting fails, the push is **blocked**:

```
Running ESLint before push...

/tests/todo.spec.ts
  12:5  error  'x' is assigned a value but never used  @typescript-eslint/no-unused-vars

✖ 1 problem (1 error, 0 warnings)

ESLint failed. Push blocked. Fix linting errors and try again.
```

To bypass the hook (use sparingly):

```bash
git push --no-verify
```

---

## CI/CD — GitHub Actions

The workflow in `.github/workflows/playwright.yml` triggers on every push and pull request to `main`/`master`:

1. Checks out the code
2. Sets up Node.js 20 with npm cache
3. Installs dependencies (`npm ci`)
4. Downloads Allure history from GitHub Pages (for trend charts)
5. Installs Playwright browsers with OS dependencies
6. Runs ESLint (`npm run lint`)
7. Executes all Playwright tests
8. Writes `environment.properties` (URL, browser, OS, branch, commit)
9. Copies `allure/categories.json` into results
10. Generates the Allure report
11. Uploads Allure and Playwright HTML reports as downloadable artifacts (30 days)
12. Deploys the Allure report to GitHub Pages

### Environment variables in CI

Configure a **Repository Variable** (`Settings → Secrets and variables → Variables`):

| Variable   | Description            | Default                                  |
| ---------- | ---------------------- | ---------------------------------------- |
| `BASE_URL` | Target application URL | `https://demo.playwright.dev/todomvc/#/` |

---

## Environment Variables Reference

| Variable   | Description                            | Required | Example                                  |
| ---------- | -------------------------------------- | -------- | ---------------------------------------- |
| `BASE_URL` | Full URL of the application under test | Yes      | `https://demo.playwright.dev/todomvc/#/` |
