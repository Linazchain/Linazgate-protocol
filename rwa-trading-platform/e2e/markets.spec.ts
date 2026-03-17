import { test, expect } from '@playwright/test';
test.describe('Markets Screen', () => {
  test.beforeEach(async ({ page }) => { await page.goto('/markets'); });
  test('search filters assets', async ({ page }) => {
    await page.getByRole('textbox').fill('BTC');
    await expect(page.getByText('Bitcoin')).toBeVisible();
  });
  test('category tabs work', async ({ page }) => {
    await page.getByRole('tab', { name: 'Crypto' }).click();
    await expect(page.getByText('Bitcoin')).toBeVisible();
  });
});
