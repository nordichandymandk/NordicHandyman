import { test, expect } from '@playwright/test';

test('homepage loads and displays Nordic Handyman branding', async ({ page }) => {
  await page.goto('http://localhost:3000');

  // Verify logo exists in nav
  await expect(page.locator('nav').getByAltText('Nordic Handyman')).toBeVisible();

  // Verify heading
  await expect(page.locator('h1')).toContainText('Abonnementsløsning');

  // Verify navigation
  await expect(page.getByRole('link', { name: 'Tjenester' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Om os' }).first()).toBeVisible();

  // Verify services grid
  await expect(page.getByText('Vores Tjenester')).toBeVisible();

  // Take screenshot of homepage
  await page.screenshot({ path: 'verification/homepage_full.png', fullPage: true });
});

test('service page loads correctly', async ({ page }) => {
  await page.goto('http://localhost:3000');

  // Click on "Murer" in the services grid (scroll to it first)
  // Use a more specific selector to avoid footer links
  const murerLink = page.locator('#services').getByRole('link', { name: 'Murer' });
  await murerLink.scrollIntoViewIfNeeded();
  await murerLink.click();

  // Verify service page content
  await expect(page.locator('h1')).toContainText('Professionel Murer');
  await expect(page.getByText('Prisestimat').first()).toBeVisible();

  // Take screenshot of service page
  await page.screenshot({ path: 'verification/service_page_murer.png' });
});

test('static pages load correctly', async ({ page }) => {
  await page.goto('http://localhost:3000/om-os');
  await expect(page.locator('h1')).toContainText('Om Nordic Handyman');

  await page.goto('http://localhost:3000/kontakt');
  await expect(page.locator('h1')).toContainText('Kontakt os');
});
