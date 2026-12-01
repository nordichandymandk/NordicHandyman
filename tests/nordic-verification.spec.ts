import { test, expect } from '@playwright/test';

test('homepage displays turnkey offers and photo-to-quote widget', async ({ page }) => {
  await page.goto('http://localhost:3000');

  // Verify logo exists in nav
  await expect(page.locator('nav').getByAltText('Nordic Handyman')).toBeVisible();

  // Verify updated hero headline and absence of broken YouTube embed
  await expect(page.locator('h1')).toContainText('Tosproget ejendomspleje');
  await expect(page.locator('iframe[src*="youtube.com"]')).toHaveCount(0);

  // Verify above-the-fold Photo-to-Quote widget and 3-step progression
  const widget = page.locator('#quote-intake');
  await expect(widget).toBeVisible();
  await expect(widget.getByText('Indflytningsklar')).toBeVisible();
  await expect(widget.getByText('Flyttesyn Refresh')).toBeVisible();
  await expect(widget.getByText('Månedlig Aftale')).toBeVisible();

  // Switch language to English and verify copy updates
  await page.locator('nav').getByRole('button', { name: 'EN' }).click();
  await expect(page.locator('h1')).toContainText('Bilingual Turnkey');
  await expect(widget.getByText('Move-In Ready')).toBeVisible();

  // Advance from Step 1 to Step 2
  await widget.getByRole('button', { name: /Continue to Photos/i }).click();
  await expect(widget.locator('#intake-postal-code')).toBeVisible();
  await expect(widget.locator('#intake-description')).toBeVisible();
});

test('service page loads correctly', async ({ page }) => {
  await page.goto('http://localhost:3000');

  const serviceLink = page.locator('#services').getByRole('link').first();
  await serviceLink.scrollIntoViewIfNeeded();
  await serviceLink.click();

  await expect(page.locator('h1')).toBeVisible();
});

test('static pages load correctly', async ({ page }) => {
  await page.goto('http://localhost:3000/om-os');
  await expect(page.locator('h1')).toContainText('Om Nordic Handyman');

  await page.goto('http://localhost:3000/kontakt');
  await expect(page.locator('h1')).toContainText('Kontakt os');

  await page.goto('http://localhost:3000/services');
  await expect(page.locator('h1')).toBeVisible();
});
