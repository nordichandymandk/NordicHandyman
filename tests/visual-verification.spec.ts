import { test, expect } from '@playwright/test';

test('capture flytning service page screenshot', async ({ page }) => {
  // Go to the flytning service page
  await page.goto('http://localhost:3000/services/flytning');

  // Wait for images and animations to settle a bit
  await page.waitForTimeout(2000);

  // Take a full page screenshot
  await page.screenshot({ path: 'verification/service-page-facelift.png', fullPage: true });
});
