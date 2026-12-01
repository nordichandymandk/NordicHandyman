import { test, expect } from '@playwright/test';

test('homepage displays search-aligned copy, distinct coverage zones, VAT labels, and photo-to-quote widget', async ({ page }) => {
  await page.goto('http://localhost:3000');

  await expect(page.locator('nav').getByAltText('Nordic Handyman')).toBeVisible();
  await expect(page.locator('nav').getByRole('link', { name: /om os|about/i })).toHaveCount(0);
  await expect(page.locator('footer').getByRole('link', { name: /om os|about/i })).toBeVisible();
  await expect(page.locator('h1')).toContainText('Handyman, Fraflytning & Fast Ejendomsservice');
  await expect(page.locator('iframe[src*="youtube.com"], iframe[src*="google.com/maps"]')).toHaveCount(0);

  await expect(page.getByText(/inkl\. moms/i).first()).toBeVisible();
  await expect(page.getByText(/ekskl\. moms/i).first()).toBeVisible();

  const coverage = page.locator('#coverage');
  await expect(coverage.getByText('1000–1799, 2300–2450')).toBeVisible();
  await expect(coverage.getByText('2100, 2150, 1800–2000')).toBeVisible();
  await expect(coverage.getByText('2800–2930')).toBeVisible();
  await expect(coverage.locator('svg')).toBeVisible();

  const widget = page.locator('#quote-intake');
  await expect(widget).toBeVisible();

  await page.locator('nav').getByRole('button', { name: 'EN' }).click();
  await expect(page.locator('h1')).toContainText('English & Danish Handyman');
  await expect(page.getByText('From Photos to Fixed-Price Quote in 15 Minutes')).toBeVisible();
  await expect(page.getByText('Need Help Today?')).toBeVisible();
  await expect(page.getByText(/Outside these postcodes/i)).toBeVisible();
  await expect(widget.getByText('Move-In Ready')).toBeVisible();

  await widget.getByRole('button', { name: /Continue to Photos/i }).click();
  await expect(widget.locator('#intake-postal-code')).toBeVisible();
  await expect(widget.locator('#intake-description')).toBeVisible();
});

test('intent pages, unique H1s, deposit calculator, dossier sample, areas, and guides load cleanly', async ({ page }) => {
  await page.goto('http://localhost:3000/en/handyman-copenhagen');
  await expect(page.locator('h1')).toContainText('IKEA Assembly, Concrete Wall Drilling');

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
    '/da/relocation-partnere',
    '/en/deposit-check',
    '/da/depositum-tjek',
    '/dossier/sample',
    '/areas/nordhavn-osterbro',
    '/guides/copenhagen-rental-deposit-flyttesyn-checklist',
    '/guides/servicefradrag-denmark-expats',
    '/privacy',
    '/terms',
  ]) {
    await page.goto(`http://localhost:3000${path}`);
    await expect(page.locator('h1')).toBeVisible();
  }
});
