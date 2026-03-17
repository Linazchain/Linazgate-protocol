import { test, expect } from '@playwright/test';
test.describe('Trade Screen', () => {
  test.beforeEach(async ({ page }) => { await page.goto('/trade'); });
  test('all mode switchers render', async ({ page }) => {
    await expect(page.getByText('Spot')).toBeVisible();
    await expect(page.getByText('Futures')).toBeVisible();
    await expect(page.getByText('Order Book')).toBeVisible();
  });
  test('futures mode shows leverage', async ({ page }) => {
    await page.getByText('Futures').click();
    await expect(page.getByText('Leverage')).toBeVisible();
  });
});
