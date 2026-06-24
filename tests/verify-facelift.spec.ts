import { test, expect } from '@playwright/test';

test('verify service page facelift', async ({ page }) => {
  await page.goto('http://localhost:3000/services/flytning');

  // Wait for images and animations
  await page.waitForTimeout(2000);

  // Check for new "The Process" section
  await expect(page.locator('text=White Glove Service')).toBeVisible();

  // Take screenshot
  await page.screenshot({ path: 'verification/service-page-facelift.png', fullPage: true });
});
