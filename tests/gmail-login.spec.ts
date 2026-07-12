import { test, expect } from '@playwright/test';

test('Gmail login page loads and exposes the sign-in form', async ({ page }) => {
  await page.goto('https://accounts.google.com/', { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveTitle(/Google/i);

  const emailInput = page.locator('input[type="email"], input[name="identifier"], input[id="identifierId"]');
  await expect(emailInput.first()).toBeVisible({ timeout: 15000 });

  const nextButton = page.getByRole('button', { name: /next/i }).first();
  await expect(nextButton).toBeVisible({ timeout: 15000 });

  const gmailEmail = process.env.GMAIL_EMAIL;
  if (gmailEmail) {
    await emailInput.first().fill(gmailEmail);
    await nextButton.click();

    const passwordInput = page.locator('input[type="password"], input[name="Passwd"]');
    await expect(passwordInput.first()).toBeVisible({ timeout: 15000 });
  }
});
