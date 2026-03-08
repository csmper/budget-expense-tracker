# BDD Test Debugging Guide

## Debug Mode Setup

### 1. Enable Visual Browser Output

Edit `features/step_definitions/steps.ts`:

```typescript
Before(async function() {
  // Show browser instead of running headless
  browser = await chromium.launch({ headless: false });
  page = await browser.newPage();
});
```

Then run: `npm run bdd`

You'll see the browser window perform each action.

### 2. Add Debug Logging

Add logging to see what's happening:

```typescript
When('I click on the {string} navigation link', async function(linkText: string) {
  console.log('🔍 Looking for link with text:', linkText);
  console.log('📍 Current URL:', page.url());
  
  try {
    const link = page.getByText(linkText, { exact: false });
    console.log('✓ Found link using getByText');
    await link.click({ timeout: 10000 });
    console.log('✓ Clicked link');
  } catch (error) {
    console.log('✗ getByText failed, trying fallback...');
    // ... fallback logic
  }
});
```

### 3. Take Screenshots

Add screenshot on failure:

```typescript
After(async function(scenario) {
  if (scenario.result.status === 'FAILED') {
    const timestamp = new Date().toISOString().replace(/:/g, '-');
    const path = `screenshots/failure-${timestamp}.png`;
    await page.screenshot({ path });
    console.log(`📸 Screenshot saved: ${path}`);
  }
});
```

Create screenshots directory: `mkdir screenshots`

## Testing Strategies

### Strategy 1: Manual Verification

1. Start app: `npm start`
2. Open browser: `http://localhost:4200`
3. Manually test navigation
4. Use browser DevTools (F12) to inspect HTML
5. Check console for JavaScript errors

### Strategy 2: Step-by-Step Execution

Run single feature file:
```bash
npx cucumber-js features/dashboard.feature --require-module ts-node/register --require 'features/step_definitions/**/*.ts'
```

### Strategy 3: Add Debug Output to Steps

```typescript
Given('I navigate to the application', async function() {
  console.log('🌐 Navigating to http://localhost:4200');
  await page.goto('http://localhost:4200', { waitUntil: 'networkidle' });
  const title = await page.title();
  const url = page.url();
  console.log(`📄 Page title: "${title}"`);
  console.log(`📍 Page URL: "${url}"`);
});

Then('I should see the dashboard page', async function() {
  const content = await page.content();
  console.log('📜 Page content preview:');
  console.log(content.substring(0, 500));
  
  if (!content.includes('dashboard') && !content.includes('budget')) {
    throw new Error('Dashboard page not found');
  }
});
```

### Strategy 4: Inspect Navigation Elements

Add a debug step:

```typescript
When('I debug navigation', async function() {
  const links = await page.locator('a').all();
  console.log(`Found ${links.length} links:`);
  
  for (let i = 0; i < links.length; i++) {
    const text = await links[i].textContent();
    const href = await links[i].getAttribute('href');
    console.log(`  ${i}: "${text}" -> ${href}`);
  }
});
```

Use it in feature file:
```gherkin
Scenario: Debug navigation
  Given I navigate to the application
  When I debug navigation
```

## Common Debug Commands

### Run with Full Output
```bash
npm run bdd 2>&1 | tee test-output.txt
```

Then examine `test-output.txt` for details.

### Run Single Scenario
```bash
npx cucumber-js features/dashboard.feature -n "User views the dashboard"
```

### Run with Tags
Add tags to features:
```gherkin
@debug @navigation
Scenario: User navigates to expense list
  Given I navigate to the application
  When I click on the "Expense List" navigation link
  Then I should be on the expense list page
```

Run tagged scenarios:
```bash
npx cucumber-js features/dashboard.feature --tags "@debug"
```

### Parallel Execution with Debug Output
```bash
npx cucumber-js features/**/*.feature --parallel 2 --publish-quiet
```

## Analyzing Test Results

### 1. Check HTML Report
```bash
open test-results/cucumber-report.html
```

Shows:
- Passed/failed scenarios
- Step details
- Error messages
- Execution time

### 2. Parse JSON Report
```bash
cat test-results/cucumber-report.json | jq '.[] | {name, status}'
```

### 3. Check Coverage
```bash
npm run coverage
open coverage/index.html
```

## Environment Variables

### Increase Timeout
```bash
TIMEOUT=60000 npm run bdd
```

Modify `cucumber.js` to use:
```javascript
timeout: process.env.TIMEOUT || 30000,
```

### Enable Debug Logging
```bash
DEBUG=* npm run bdd
```

### Set Node Options
```bash
NODE_OPTIONS="--max-old-space-size=4096" npm run bdd
```

## Example: Full Debug Session

### 1. Prepare
```bash
# Terminal 1: Start app
npm start

# Wait for "Local: http://localhost:4200/"
```

### 2. Debug Step Definition
```typescript
// In features/step_definitions/steps.ts
Before(async function() {
  browser = await chromium.launch({ headless: false });
  page = await browser.newPage();
  page.on('console', msg => console.log('🖥️', msg.text()));
  page.on('error', err => console.log('❌', err.message));
});
```

### 3. Run Tests
```bash
# Terminal 2: Run tests
npm run bdd
```

### 4. Observe
- Watch browser open and navigate
- See console logs in terminal
- Note any errors or timeouts
- Check final HTML report

### 5. Adjust
Based on observations:
- Increase timeouts if needed
- Update selectors if elements not found
- Add more specific waits
- Improve error handling

## Troubleshooting Specific Errors

### Error: "Element not found"

**Debug:**
```typescript
console.log('Page HTML:', await page.content());
console.log('All links:');
const allLinks = await page.locator('a').all();
for (const link of allLinks) {
  console.log('  -', await link.textContent());
}
```

**Fix:** Update selector to match actual HTML

### Error: "Timeout"

**Debug:**
```typescript
console.time('navigation');
await page.click(selector);
console.timeEnd('navigation');
```

**Fix:** Increase timeout or optimize wait strategy

### Error: "Page is not loaded"

**Debug:**
```typescript
await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
console.log('Page loaded. URL:', page.url());
```

**Fix:** Check app is running on correct port

## Performance Profiling

### Measure Step Duration
```typescript
When('I click on the {string} navigation link', async function(linkText: string) {
  const start = Date.now();
  try {
    const link = page.getByText(linkText, { exact: false });
    await link.click({ timeout: 10000 });
  } finally {
    const duration = Date.now() - start;
    console.log(`⏱️ Step took ${duration}ms`);
  }
});
```

### Measure Full Test
```bash
time npm run bdd
```

## Useful Resources

### Playwright Inspector
```bash
PWDEBUG=1 npm run bdd
```
Opens Playwright Inspector for step-by-step debugging

### VS Code Debugging
Add `.vscode/launch.json`:
```json
{
  "type": "node",
  "request": "launch",
  "name": "Cucumber BDD",
  "program": "${workspaceFolder}/node_modules/.bin/cucumber-js",
  "args": ["--require-module", "ts-node/register", "--require", "features/step_definitions/**/*.ts"],
  "console": "integratedTerminal"
}
```

Then press F5 in VS Code to debug.

## Best Debugging Practices

1. ✅ Run app first: `npm start`
2. ✅ Use headless: false for visual debugging
3. ✅ Add console.log at key points
4. ✅ Check browser DevTools (F12)
5. ✅ Review HTML structure
6. ✅ Verify navigation links exist
7. ✅ Check Angular console errors
8. ✅ Increase timeout if network slow
9. ✅ Use specific selectors
10. ✅ Test one scenario at a time

## Quick Debug Checklist

Before running tests:
- [ ] `npm start` running and ready
- [ ] Port 4200 not blocked
- [ ] Angular compiled successfully
- [ ] Navigation menu visible
- [ ] No JavaScript errors in console
- [ ] Timeouts adequate for system speed

---

**Last Updated:** January 24, 2026
**Framework:** Playwright + Cucumber/Gherkin
**Status:** ✅ Ready for debugging