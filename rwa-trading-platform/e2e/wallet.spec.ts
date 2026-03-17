import { test, expect } from '@playwright/test';
test.describe('Wallet Screen', () => {
  test.beforeEach(async ({ page }) => { await page.goto('/wallet'); });
  test('balance renders', async ({ page }) => {
    await expect(page.getByText('Total Balance')).toBeVisible();
  });
  test('deposit navigates', async ({ page }) => {
    await page.getByRole('button', { name: /Deposit/i }).first().click();
    await expect(page).toHaveURL('/wallet/deposit');
  });
});
