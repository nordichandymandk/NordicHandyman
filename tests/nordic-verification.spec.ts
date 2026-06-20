import { test, expect } from '@playwright/test';

test('homepage loads and displays Nordic Handyman branding', async ({ page }) => {
  await page.goto('http://localhost:3000');

  // Verify logo exists in nav
  await expect(page.locator('nav').getByAltText('Nordic Handyman')).toBeVisible();

  // Verify heading
  await expect(page.locator('h1')).toContainText('Kompromisløs ejendomspleje');

  // Verify YouTube Video ID
  const iframe = page.locator('iframe[title="Nordic Handyman Luxury Background"]');
  await expect(iframe).toHaveAttribute('src', /.*IbZ48YpLvJQ.*/);

  // Verify navigation - using first() to handle multiple matches if necessary, or better yet, more specific selectors
  await expect(page.locator('nav').getByRole('link', { name: 'Ejendomspleje' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Anmod om Konsultation' }).first()).toBeVisible();

  // Verify services grid
  await expect(page.getByText('Vores Eksklusive Tjenester')).toBeVisible();

  // Take screenshot of homepage
  await page.screenshot({ path: 'verification/homepage_full.png', fullPage: true });
});

test('service page loads correctly', async ({ page }) => {
  await page.goto('http://localhost:3000');

  // Click on a service in the services grid (scroll to it first)
  // Use a more specific selector to avoid footer links
  const serviceLink = page.locator('#services').getByRole('link').first();
  await serviceLink.scrollIntoViewIfNeeded();
  await serviceLink.click();

  // Verify service page content - it uses dynamic data from translations
  await expect(page.locator('h1')).toBeVisible();

  // Take screenshot of service page
  await page.screenshot({ path: 'verification/service_page.png' });
});

test('static pages load correctly', async ({ page }) => {
  await page.goto('http://localhost:3000/om-os');
  // Check for text that is actually on the page
  await expect(page.locator('h1')).toContainText('Om Nordic Handyman');

  await page.goto('http://localhost:3000/kontakt');
  await expect(page.locator('h1')).toContainText('Kontakt os');
});
