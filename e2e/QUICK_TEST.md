# Quick BDD Testing Guide

## Prerequisites

1. **Node.js installed**
2. **Project dependencies installed**: `npm install`

## Running Tests - Step by Step

### Terminal 1: Start the Application
```bash
npm start
```
Wait for: `Application bundle generation complete. Local: http://localhost:4200/`

**Important:** Keep this terminal running!

### Terminal 2: Run BDD Tests
```bash
npm run bdd
```

## Viewing Reports
- Cucumber: `open test-results/cucumber-report.html`
- Combined: `npm run bdd:report`
- Coverage: `npm run coverage && open coverage/index.html`

## Troubleshooting

### Tests Timeout
- Ensure `npm start` is still running
- Check http://localhost:4200 manually
- Check if port 4200 is in use: `lsof -i :4200`

### Navigation Links Not Found
- Open http://localhost:4200 in browser
- Right-click → Inspect to check navigation HTML
- Verify navigation links exist with correct text

### Quick Debug
Edit `features/step_definitions/steps.ts`:
```typescript
browser = await chromium.launch({ headless: false }); // Shows browser
```

## Common Commands
- `npm start` - Start app
- `npm run bdd` - Run all BDD tests
- `npm run bdd:report` - Generate reports
- `npx cucumber-js features/dashboard.feature` - Run specific feature
- `npm run coverage` - Coverage analysis
- `npm run e2e` - Playwright E2E tests

## Test Files
- Features: `features/*.feature` (Human-readable tests)
- Steps: `features/step_definitions/steps.ts` (Test implementation)
- Reports: `test-results/` (After running tests)
- Coverage: `coverage/` (After running npm run coverage)

## Features Included

### Dashboard Tests (`features/dashboard.feature`)
- Load dashboard
- Navigate to expense list
- Navigate to budget categories

### Expense Tests (`features/expenses.feature`)
- View expense list
- View reports
- View settings

## Tips
1. **Keep app running** while testing
2. **Check localhost:4200** in browser if tests fail
3. **Increase timeout** if on slow machine: Edit `cucumber.js`, set `timeout: 60000`

## Architecture
```
Features (Gherkin)
    ↓
Step Definitions (TypeScript)
    ↓
Playwright (Browser Automation)
    ↓
Application (Angular)
```

## Support
- [BDD_SETUP.md](./BDD_SETUP.md) - Complete setup
- [BDD_TROUBLESHOOTING.md](./BDD_TROUBLESHOOTING.md) - Common issues
- [README.md](./README.md) - Project info

---

Happy testing! 🧪