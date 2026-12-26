
import { test, expect } from '@playwright/test';

test('Login using environment variables', async ({ page }) => {
  const baseURL = process.env.BASE_URL;
  const username = process.env.SAUCE_USERNAME;
  const password = process.env.SAUCE_PASSWORD;

  if (!baseURL || !username || !password) {
    throw new Error('Missing required environment variables. Check your .env file.');
  }

  await page.goto(baseURL);

  await page.locator('[data-test="username"]').fill(username);
  await page.locator('[data-test="password"]').fill(password);
  await page.locator('[data-test="login-button"]').click();
  console.log('Current URL:', page.url());
console.log('Login error:', await page.locator('[data-test="error"]').textContent().catch(() => 'No error message'));

  await expect(page).toHaveURL(/inventory.html/);
  await expect(page.locator('.inventory_list')).toBeVisible();
});
