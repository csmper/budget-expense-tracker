import { Given, When, Then, Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, Browser, Page } from 'playwright';

// Set timeout for all steps to 30 seconds
setDefaultTimeout(30000);

let browser: Browser;
let page: Page;

Before(async function() {
  browser = await chromium.launch({ headless: true });
  page = await browser.newPage();
});

After(async function() {
  await page.close();
  await browser.close();
});

// Navigation steps
Given('I navigate to the application', async function() {
  await page.goto('http://localhost:4200', { waitUntil: 'networkidle' });
});

When('I wait for the dashboard to load', async function() {
  await page.waitForLoadState('networkidle');
});

Then('I should see the dashboard page', async function() {
  const content = await page.content();
  if (!content.includes('dashboard') && !content.includes('budget')) {
    throw new Error('Dashboard page not found');
  }
});

When('I click on the {string} navigation link', async function(linkText: string) {
  try {
    // First, wait for any link with similar text to be visible
    const link = page.getByText(linkText, { exact: false });
    await link.first().waitFor({ state: 'visible', timeout: 15000 });
    await link.click({ timeout: 15000 });
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  } catch (error) {
    // Fallback: try finding by href or other attributes
    const links = await page.locator('a').all();
    let found = false;
    for (const link of links) {
      const text = await link.textContent();
      if (text && text.includes(linkText)) {
        await link.waitFor({ state: 'visible', timeout: 15000 });
        await link.click({ timeout: 15000 });
        await page.waitForLoadState('networkidle', { timeout: 15000 });
        found = true;
        break;
      }
    }
    if (!found) {
      // Log available links for debugging
      const allLinks = await page.locator('a').allTextContents();
      throw new Error(`Navigation link with text "${linkText}" not found on page. Available links: ${allLinks.join(', ')}`);
    }
  }
});

Then('I should be on the expense list page', async function() {
  const content = await page.content();
  if (!content.includes('expense')) {
    throw new Error('Expense list page not found');
  }
});

Then('I should be on the budget categories page', async function() {
  const content = await page.content();
  if (!content.includes('budget') && !content.includes('category')) {
    throw new Error('Budget categories page not found');
  }
});

// Expense management steps
When('I navigate to the expense list', async function() {
  try {
    const link = page.getByText('Expense List', { exact: false });
    await link.first().waitFor({ state: 'visible', timeout: 15000 });
    await link.click({ timeout: 15000 });
  } catch (error1) {
    try {
      const expenseLink = await page.waitForSelector('a[href*="expense"]', { timeout: 15000 });
      if (expenseLink) {
        await expenseLink.click();
      } else {
        throw error1;
      }
    } catch {
      const allLinks = await page.locator('a').allTextContents();
      throw new Error(`Expense List link not found. Available: ${allLinks.join(', ')}`);
    }
  }
  await page.waitForLoadState('networkidle', { timeout: 15000 });
});

Then('I should see the expense list page', async function() {
  const content = await page.content();
  if (!content.includes('expense')) {
    throw new Error('Expense list content not found');
  }
});

When('I navigate to the reports page', async function() {
  try {
    const link = page.getByText('Reports', { exact: false });
    await link.first().waitFor({ state: 'visible', timeout: 15000 });
    await link.click({ timeout: 15000 });
  } catch (error1) {
    try {
      const reportsLink = await page.waitForSelector('a[href*="reports"]', { timeout: 15000 });
      if (reportsLink) {
        await reportsLink.click();
      } else {
        throw error1;
      }
    } catch {
      const allLinks = await page.locator('a').allTextContents();
      throw new Error(`Reports link not found. Available: ${allLinks.join(', ')}`);
    }
  }
  await page.waitForLoadState('networkidle', { timeout: 15000 });
});

Then('I should see the reports page', async function() {
  const content = await page.content();
  if (!content.includes('report')) {
    throw new Error('Reports page content not found');
  }
});

When('I navigate to the settings page', async function() {
  try {
    const link = page.getByText('Settings', { exact: false });
    await link.first().waitFor({ state: 'visible', timeout: 15000 });
    await link.click({ timeout: 15000 });
  } catch (error1) {
    try {
      const settingsLink = await page.waitForSelector('a[href*="settings"]', { timeout: 15000 });
      if (settingsLink) {
        await settingsLink.click();
      } else {
        throw error1;
      }
    } catch {
      const allLinks = await page.locator('a').allTextContents();
      throw new Error(`Settings link not found. Available: ${allLinks.join(', ')}`);
    }
  }
  await page.waitForLoadState('networkidle', { timeout: 15000 });
});

Then('I should see the settings page', async function() {
  const content = await page.content();
  if (!content.includes('settings') && !content.includes('preference')) {
    throw new Error('Settings page content not found');
  }
});

// New step definitions for routes feature

Given('I navigate to the application at path {string}', async function(path: string) {
  const fullUrl = `http://localhost:4200${path}`;
  await page.goto(fullUrl, { waitUntil: 'networkidle' });
});

Then('I should be on the dashboard page', async function() {
  const url = page.url();
  const isDashboard = url.includes('dashboard') || url.endsWith('/') || url.endsWith(':4200');
  if (!isDashboard) {
    throw new Error(`Expected dashboard page, but URL is ${url}`);
  }
});

Then('I should be on the budget categories page', async function() {
  const url = page.url();
  if (!url.includes('categories')) {
    throw new Error(`Expected categories page, but URL is ${url}`);
  }
});

Then('I should be on the expense list page', async function() {
  const url = page.url();
  if (!url.includes('expenses')) {
    throw new Error(`Expected expenses page, but URL is ${url}`);
  }
});

Then('I should be on the reports page', async function() {
  const url = page.url();
  if (!url.includes('reports')) {
    throw new Error(`Expected reports page, but URL is ${url}`);
  }
});

Then('I should be on the notifications page', async function() {
  const url = page.url();
  if (!url.includes('notifications')) {
    throw new Error(`Expected notifications page, but URL is ${url}`);
  }
});

Then('I should be on the black hole page', async function() {
  const url = page.url();
  if (!url.includes('blackhole')) {
    throw new Error(`Expected blackhole page, but URL is ${url}`);
  }
});
