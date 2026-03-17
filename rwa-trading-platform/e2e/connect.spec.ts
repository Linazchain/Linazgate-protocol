import { test, expect } from '@playwright/test';
test.describe('Connect / Auth', () => {
  test('connect page loads', async ({ page }) => {
    await page.goto('/connect');
    await expect(page.getByText('Welcome to Linaz')).toBeVisible();
    await expect(page.getByText('Continue as Guest')).toBeVisible();
  });
  test('continue as guest navigates to home', async ({ page }) => {
    await page.goto('/connect');
    await page.getByText('Continue as Guest').click();
    await expect(page).toHaveURL('/home');
  });
});
