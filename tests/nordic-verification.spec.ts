import { test, expect } from '@playwright/test';

test('homepage displays search-aligned copy, VAT labels, and photo-to-quote widget', async ({ page }) => {
  await page.goto('http://localhost:3000');

  await expect(page.locator('nav').getByAltText('Nordic Handyman')).toBeVisible();
  await expect(page.locator('nav').getByRole('link', { name: /om os|about/i })).toHaveCount(0);
  await expect(page.locator('footer').getByRole('link', { name: /om os|about/i })).toBeVisible();
  await expect(page.locator('h1')).toContainText('Handyman, Fraflytning & Fast Ejendomsservice');
  await expect(page.locator('iframe[src*="youtube.com"]')).toHaveCount(0);

  await expect(page.getByText(/inkl\. moms/i).first()).toBeVisible();
  await expect(page.getByText(/ekskl\. moms/i).first()).toBeVisible();

  const widget = page.locator('#quote-intake');
  await expect(widget).toBeVisible();

  await page.locator('nav').getByRole('button', { name: 'EN' }).click();
  await expect(page.locator('h1')).toContainText('English & Danish Handyman');
  await expect(widget.getByText('Move-In Ready')).toBeVisible();

  await widget.getByRole('button', { name: /Continue to Photos/i }).click();
  await expect(widget.locator('#intake-postal-code')).toBeVisible();
  await expect(widget.locator('#intake-description')).toBeVisible();
});

test('intent pages, areas, and expat guides load cleanly', async ({ page }) => {
  for (const path of [
    '/en',
    '/da',
    '/en/handyman-copenhagen',
    '/da/handyman-koebenhavn',
    '/en/move-out-deposit-copenhagen',
    '/da/istandsaettelse-flyttesyn-koebenhavn',
    '/en/office-maintenance-copenhagen',
    '/da/ejendomsservice-erhverv-koebenhavn',
    '/en/relocation-partners',
    '/areas/nordhavn-osterbro',
    '/guides/copenhagen-rental-deposit-flyttesyn-checklist',
    '/privacy',
    '/terms',
  ]) {
    await page.goto(`http://localhost:3000${path}`);
    await expect(page.locator('h1')).toBeVisible();
  }
});
