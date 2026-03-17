import { test, expect } from '@playwright/test';
test.describe('Home Screen', () => {
  test.beforeEach(async ({ page }) => { await page.goto('/home'); });
  test('balance card visible', async ({ page }) => {
    await expect(page.getByText('Est. Total Value')).toBeVisible();
  });
  test('markets section loads', async ({ page }) => {
    await expect(page.getByText('Markets')).toBeVisible();
  });
  test('bottom nav present', async ({ page }) => {
    await expect(page.getByRole('navigation')).toBeVisible();
  });
});
