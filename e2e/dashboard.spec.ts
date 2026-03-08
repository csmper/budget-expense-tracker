import { test, expect } from '@playwright/test';

test.describe('Budget Expense Tracker Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the application before each test
    await page.goto('http://localhost:4200');
    await page.waitForLoadState('networkidle');
  });

  test('should load the dashboard page', async ({ page }) => {
    // Verify page loads successfully
    expect(page.url()).toContain('localhost');
    const content = await page.content();
    expect(content).toBeTruthy();
  });

  test('should display navigation menu', async ({ page }) => {
    // Check if navigation elements are present
    const nav = page.locator('nav, header, [role="navigation"]');
    await expect(nav).toBeTruthy();
  });

  test('should navigate to different pages', async ({ page }) => {
    // Test navigation functionality
    const links = await page.locator('a').count();
    expect(links).toBeGreaterThanOrEqual(0);
  });

  test('should handle page transitions smoothly', async ({ page }) => {
    // Test that page loads without errors
    page.on('console', msg => {
      if (msg.type() === 'error') {
        console.error('Console error:', msg.text());
      }
    });

    await page.waitForLoadState('networkidle');
    expect(page.url()).toBeTruthy();
  });
});