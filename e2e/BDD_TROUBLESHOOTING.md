# BDD Testing Troubleshooting Guide

This guide helps resolve common issues when running BDD tests with Playwright and Cucumber.

## Common Issues and Solutions

### 1. Timeout Errors on Navigation Steps

**Error:**
```
Error: function timed out, ensure the promise resolves within 5000 milliseconds
```

**Cause:**
- Navigation links not found or not visible
- Page taking longer to load
- CSS selectors or locators not matching elements

**Solution:**
- Default timeout is now 30 seconds (set in `cucumber.js`)
- Individual steps use 10-second timeout for clicks
- Ensure the application is running: `npm start`
- Check that navigation links exist in the HTML
- Use the improved selectors with fallback logic

### 2. Element Not Found

**Error:**
```
Error: Navigation link with text "Expense List" not found on page
```

**Cause:**
- Navigation menu not rendered
- Different text than expected
- Element hidden or not accessible

**Solution:**
- Verify navigation structure in your HTML
- Check exact text content of links
- Add debug logging to see page content
- Use browser DevTools to inspect elements

### 3. Page Load Issues

**Error:**
```
Error: Expense list page not found
```

**Cause:**
- Navigation didn't work
- Page content check too strict
- Wrong page loaded

**Solution:**
- Check the URL after navigation
- Increase `waitForLoadState` timeout
- Make content validation more flexible
- Add debugging to see actual page content

## Debugging Steps

### Enable Debug Logging

Add this to see what's happening:

```typescript
Before(async function() {
  browser = await chromium.launch({ headless: false }); // Show browser
  page = await browser.newPage();
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('error', err => console.log('PAGE ERROR:', err));
});
```

### Check Page Content

Replace assertions with logging:

```typescript
Then('I should see the dashboard page', async function() {
  const content = await page.content();
  console.log('PAGE CONTENT:', content.substring(0, 500));
  const title = await page.title();
  console.log('PAGE TITLE:', title);
  const url = page.url();
  console.log('PAGE URL:', url);
});
```

### Increase Timeouts for Debugging

```typescript
When('I click on the {string} navigation link', async function(linkText: string) {
  const link = page.getByText(linkText, { exact: false });
  await link.click({ timeout: 30000 }); // 30 seconds
  await page.waitForLoadState('networkidle', { timeout: 30000 });
});
```

## Step-by-Step Testing

1. **Start the application:**
   ```bash
   npm start
   ```
   Wait for Angular to compile and serve on http://localhost:4200

2. **Verify the app loads:**
   Open browser and check navigation menu exists

3. **Run tests with debugging:**
   ```bash
   npm run bdd 2>&1 | tee test.log
   ```

4. **Review test output:**
   Look at which steps fail and why

## Configuration Adjustments

### Increase Default Timeout

Edit `cucumber.js`:
```javascript
module.exports = {
  default: {
    timeout: 60000, // 60 seconds for very slow machines
    // ... other config
  },
};
```

### Disable Headless Mode for Debugging

Edit `features/step_definitions/steps.ts`:
```typescript
Before(async function() {
  browser = await chromium.launch({ headless: false });
  page = await browser.newPage();
});
```

### Add Screenshots on Failure

```typescript
After(async function(scenario) {
  if (scenario.result.status === 'FAILED') {
    await page.screenshot({ path: `screenshots/${scenario.name}.png` });
  }
});
```

## Best Practices

1. **Use specific selectors:**
   - `page.getByText()` for text content
   - `page.getByRole()` for accessibility
   - `page.locator()` with CSS/XPath as fallback

2. **Wait appropriately:**
   - Use `waitForLoadState('networkidle')` for navigation
   - Use `waitForURL()` to verify page changes
   - Add explicit waits for dynamic content

3. **Make assertions flexible:**
   - Check for key words, not exact text
   - Use `includes()` instead of exact matches
   - Handle case variations

4. **Handle errors gracefully:**
   - Try primary method first
   - Fall back to alternative selectors
   - Provide helpful error messages

## Example: Robust Navigation Step

```typescript
When('I click on the {string} navigation link', async function(linkText: string) {
  try {
    // Method 1: Use Playwright's getByText
    const link = page.getByText(linkText, { exact: false });
    await link.click({ timeout: 10000 });
  } catch (error1) {
    try {
      // Method 2: Search all links by text content
      const links = await page.locator('a').all();
      let found = false;
      for (const link of links) {
        const text = await link.textContent();
        if (text && text.includes(linkText)) {
          await link.click({ timeout: 10000 });
          found = true;
          break;
        }
      }
      if (!found) {
        throw error1; // Re-throw original error with context
      }
    } catch (error2) {
      throw new Error(`Failed to find navigation link: "${linkText}"\nError: ${error2.message}`);
    }
  }
  await page.waitForLoadState('networkidle');
});
```

## Testing Checklist

Before running BDD tests:

- [ ] Application is running (`npm start`)
- [ ] Angular is compiled and ready
- [ ] Navigation menu is visible in browser
- [ ] All required routes exist
- [ ] Step definitions are up-to-date
- [ ] Cucumber timeout is adequate (30+ seconds)
- [ ] No other processes using port 4200

## Performance Tips

1. **Parallel execution** (if supported):
   ```bash
   npm run bdd -- --parallel 2
   ```

2. **Skip headless for speed:**
   - Browser renders faster in headed mode
   - Useful for debugging

3. **Use specific feature files:**
   ```bash
   npx cucumber-js features/dashboard.feature
   ```

4. **Cache dependencies:**
   ```bash
   npm ci # Instead of npm install for CI
   ```

## Getting Help

1. Check `test-results/cucumber-report.html` for details
2. Review error messages carefully
3. Check application console for errors
4. Verify HTML structure with browser DevTools
5. Enable debug mode in step definitions

## Related Files

- `features/step_definitions/steps.ts` - Step implementations
- `cucumber.js` - Cucumber configuration
- `test-results/` - Generated reports
- `BDD_SETUP.md` - Setup documentation

---

For more help, refer to:
- [Playwright Debugging](https://playwright.dev/docs/debug)
- [Cucumber.js Documentation](https://github.com/cucumber/cucumber-js)
- Project README.md
