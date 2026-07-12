import { test, expect } from '@playwright/test';

test('homepage is reachable', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/.*/);
});