import { test, expect } from '@playwright/test';
const ROUTES = ['/home', '/markets', '/trade', '/wallet', '/discover'];
test.describe('Accessibility', () => {
  for (const route of ROUTES) {
    test(`${route} — landmark regions exist`, async ({ page }) => {
      await page.goto(route);
      const main = await page.locator('main').count();
      expect(main).toBeGreaterThan(0);
    });
  }
});
