import { test, expect } from '@playwright/test';

test('homepage displays VAT labels, scope caps, and photo-to-quote widget', async ({ page }) => {
  await page.goto('http://localhost:3000');

  await expect(page.locator('nav').getByAltText('Nordic Handyman')).toBeVisible();
  await expect(page.locator('nav').getByRole('link', { name: /om os|about/i })).toHaveCount(0);
  await expect(page.locator('footer').getByRole('link', { name: /om os|about/i })).toBeVisible();
  await expect(page.locator('h1')).toContainText('Tosproget ejendomspleje');
  await expect(page.locator('iframe[src*="youtube.com"]')).toHaveCount(0);

  // Verify Danish VAT labels (Markedsføringsloven) and scope caps
  await expect(page.getByText(/inkl\. moms/i).first()).toBeVisible();
  await expect(page.getByText(/ekskl\. moms/i).first()).toBeVisible();

  const widget = page.locator('#quote-intake');
  await expect(widget).toBeVisible();
  await expect(widget.getByText('Indflytningsklar')).toBeVisible();
  await expect(widget.getByText('Flyttesyn Refresh')).toBeVisible();
  await expect(widget.getByText('Månedlig Aftale')).toBeVisible();

  await page.locator('nav').getByRole('button', { name: 'EN' }).click();
  await expect(page.locator('h1')).toContainText('Bilingual Turnkey');
  await expect(widget.getByText('Move-In Ready')).toBeVisible();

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

test('legal, partners, and static pages load correctly', async ({ page }) => {
  await page.goto('http://localhost:3000/om-os');
  await expect(page.locator('h1')).toContainText('Om Nordic Handyman');

  await page.goto('http://localhost:3000/kontakt');
  await expect(page.locator('h1')).toContainText('Kontakt os');

  await page.goto('http://localhost:3000/services');
  await expect(page.locator('h1')).toBeVisible();

  await page.goto('http://localhost:3000/partners');
  await expect(page.locator('h1')).toBeVisible();

  await page.goto('http://localhost:3000/privacy');
  await expect(page.getByText('45009769').first()).toBeVisible();

  await page.goto('http://localhost:3000/terms');
  await expect(page.getByText('45009769').first()).toBeVisible();
});
