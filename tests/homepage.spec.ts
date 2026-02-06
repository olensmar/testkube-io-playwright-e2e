import { test, expect } from '@playwright/test';

// Basic smoke tests for https://testkube.io

const MAIN_NAV_ITEMS = ['Product', 'Docs', 'Pricing', 'Community'];

test.describe('Testkube.io homepage', () => {
  test('loads successfully and has expected title', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/Testkube/i);
    await expect(page.getByRole('banner')).toBeVisible();
  });

  test('main navigation contains key sections', async ({ page }) => {
    await page.goto('/');

    for (const item of MAIN_NAV_ITEMS) {
      await expect(page.getByRole('navigation')).toContainText(item);
    }
  });

  test('Get started CTA is visible and clickable', async ({ page }) => {
    await page.goto('/');

    const cta = page.getByRole('link', { name: /get started/i });
    await expect(cta).toBeVisible();
    await cta.click();

    await expect(page).toHaveURL(/.*docs|.*getting-started|.*signup/);
  });

  test('docs link navigates to documentation', async ({ page }) => {
    await page.goto('/');

    const docsLink = page.getByRole('link', { name: /docs/i });
    await expect(docsLink).toBeVisible();
    await docsLink.click();

    await expect(page).toHaveURL(/docs/);
  });
});
