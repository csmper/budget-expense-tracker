# BDD Testing Setup with Playwright, Cucumber, and Istanbul

This document describes the Behavior-Driven Development (BDD) testing setup for the Budget Expense Tracker application using Playwright and Cucumber/Gherkin with Istanbul code coverage reporting.

## Overview

The BDD framework is configured to:
- Write tests in **Gherkin** language (human-readable `.feature` files)
- Execute tests using **Playwright** (multi-browser testing)
- Generate **HTML reports** with Cucumber reporting
- Produce **code coverage reports** with Istanbul

## Project Structure

```
budget-expense-tracker/
├── features/
│   ├── dashboard.feature          # BDD feature file for dashboard
│   ├── expenses.feature           # BDD feature file for expenses
│   └── step_definitions/
│       └── steps.ts              # Step implementations using Playwright
├── e2e/
│   └── dashboard.spec.ts         # Playwright test file
├── playwright.config.ts          # Playwright configuration
├── cucumber.js                    # Cucumber configuration
├── .nycrc                         # Istanbul/NYC coverage config
├── scripts/
│   └── generate-report.js        # Report generation script
├── test-results/                  # Generated test reports
├── coverage/                      # Istanbul coverage reports
└── package.json                   # NPM scripts and dependencies
```

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **This will install:**
   - `@playwright/test` - Playwright testing framework
   - `@cucumber/cucumber` - Cucumber BDD framework
   - `cucumber-html-reporter` - HTML report generation
   - `istanbul` - Code coverage tool
   - `ts-node` - TypeScript execution for Node.js

## NPM Scripts

### BDD Tests with Cucumber
```bash
npm run bdd
```
Runs all Cucumber feature files and generates:
- `test-results/cucumber-report.json` (JSON format)
- `test-results/cucumber-report.html` (HTML report)
- `test-results/cucumber-junit.xml` (JUnit XML for CI/CD)

### Playwright E2E Tests
```bash
npm run e2e
```
Runs Playwright test suite with:
- HTML reports in `test-results/playwright/`
- Screenshots on failures
- Video recordings on failures

### Debug Playwright Tests
```bash
npm run e2e:debug
```
Opens Playwright Inspector for debugging tests.

### Generate Reports
```bash
npm run bdd:report
```
Generates combined reports from test results.

### Code Coverage with Istanbul
```bash
npm run coverage
```
Runs tests with Istanbul code coverage and generates:
- `coverage/index.html` - Interactive coverage report
- `coverage/lcov.info` - LCOV format for CI/CD integration
- Terminal summary with coverage percentages

## Writing Gherkin Feature Files

Feature files are located in `features/` directory and use `.feature` extension.

### Example: features/dashboard.feature

```gherkin
Feature: Budget Expense Tracker Dashboard
  As a user
  I want to view my expense dashboard
  So that I can track my budget and expenses

  Scenario: User views the dashboard
    Given I navigate to the application
    When I wait for the dashboard to load
    Then I should see the dashboard page

  Scenario: User navigates to expense list
    Given I navigate to the application
    When I click on the "Expense List" navigation link
    Then I should be on the expense list page
```

## Writing Step Definitions

Step definitions are in `features/step_definitions/steps.ts` and use Playwright for browser automation.

### Example Step Implementation

```typescript
import { Given, When, Then } from '@cucumber/cucumber';
import { chromium, Browser, Page } from 'playwright';

let browser: Browser;
let page: Page;

Given('I navigate to the application', async function() {
  await page.goto('http://localhost:4200', { waitUntil: 'networkidle' });
});

Then('I should see the dashboard page', async function() {
  const content = await page.content();
  if (!content.includes('dashboard')) {
    throw new Error('Dashboard page not found');
  }
});
```

## Playwright Configuration (playwright.config.ts)

```typescript
export default defineConfig({
  testDir: './e2e',
  reporter: [
    ['html', { outputFolder: 'test-results/playwright' }],
    ['json', { outputFile: 'test-results/playwright-report.json' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
  ],
  webServer: {
    command: 'npm start',
    url: 'http://localhost:4200',
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
```

## Istanbul/NYC Coverage Configuration (.nycrc)

```json
{
  "all": true,
  "include": ["features/step_definitions/**/*.ts"],
  "exclude": ["node_modules/", "coverage/", "test-results/"],
  "reporter": ["html", "text-summary", "json", "lcov", "text"],
  "report-dir": "./coverage",
  "lines": 80,
  "statements": 80,
  "functions": 80,
  "branches": 80,
  "check-coverage": true
}
```

## Running Tests

### 1. Start the Application
```bash
npm start
```
This runs the Angular development server on `http://localhost:4200`.

### 2. Run Cucumber BDD Tests
```bash
npm run bdd
```

### 3. Generate BDD Reports
```bash
npm run bdd:report
```

### 4. Run Playwright E2E Tests
```bash
npm run e2e
```

### 5. Generate Coverage Report
```bash
npm run coverage
```

### 6. View Coverage Report
Open `coverage/index.html` in your browser to view the interactive coverage report.

## Test Reports

### Cucumber HTML Report
- **Location:** `test-results/cucumber-report.html`
- **Contains:** Feature scenarios, steps, status (Pass/Fail), execution time

### Playwright HTML Report
- **Location:** `test-results/playwright/index.html`
- **Contains:** Test results, screenshots, videos, traces

### Istanbul Coverage Report
- **Location:** `coverage/index.html`
- **Contains:** Line coverage, statement coverage, branch coverage, function coverage

## Continuous Integration

### GitHub Actions Example

```yaml
name: BDD Tests

on: [push, pull_request]

jobs:
  bdd-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run bdd
      - run: npm run coverage
      - uses: actions/upload-artifact@v3
        with:
          name: test-reports
          path: test-results/
      - uses: actions/upload-artifact@v3
        with:
          name: coverage-report
          path: coverage/
```

## Best Practices

1. **Feature Files:**
   - Use descriptive scenario names
   - One user story per feature file
   - Focus on behavior, not implementation

2. **Step Definitions:**
   - Keep steps simple and reusable
   - Use data-driven tests for multiple scenarios
   - Include proper error handling

3. **Test Data:**
   - Use fixtures for common test data
   - Mock external APIs when needed
   - Clean up test data after each scenario

4. **Coverage:**
   - Aim for >80% code coverage
   - Focus on critical paths
   - Monitor coverage trends over time

## Troubleshooting

### Tests not finding elements
- Check CSS selectors and locators
- Ensure app is running on `http://localhost:4200`
- Use `await page.waitForLoadState('networkidle')` for async operations

### Report not generating
- Ensure `test-results/` directory exists
- Check file permissions
- Verify test files ran successfully

### Coverage not calculated
- Ensure Istanbul is installed: `npm install --save-dev istanbul`
- Check `.nycrc` configuration
- Run: `npm run coverage`

## Additional Resources

- [Playwright Documentation](https://playwright.dev/)
- [Cucumber.js Documentation](https://github.com/cucumber/cucumber-js)
- [Gherkin Syntax Guide](https://cucumber.io/docs/gherkin/)
- [Istanbul/NYC Documentation](https://github.com/istanbuljs/nyc)
- [Budget Expense Tracker README](./README.md)

## Support

For issues or questions about the BDD setup:
1. Check existing feature files and step definitions
2. Review Playwright and Cucumber documentation
3. Check test-results for error messages
4. Review coverage reports for gaps