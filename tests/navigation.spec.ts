import { test, expect, type Page } from '@playwright/test';
import { openRoute } from './routes';

const scrollTop = (page: Page) => page.evaluate(() => window.scrollY);

test.describe('navigation', () => {
	test.beforeEach(async ({ page }) => {
		await openRoute(page, '/');
	});

	test('header links reach their sections', async ({ page }) => {
		const header = page.getByRole('navigation', { name: 'Main navigation' });

		await header.getByRole('link', { name: 'FAQs' }).click();
		await expect(page).toHaveURL(/\/#faqs$/);
		await expect(page.locator('#faqs')).toBeInViewport();

		await header.getByRole('link', { name: 'What is TITFUL' }).click();
		await expect(page).toHaveURL(/\/#what-is$/);
		await expect(page.locator('#what-is')).toBeInViewport();
	});

	test('the header title and footer link return to the top', async ({ page }) => {
		await page.locator('#faqs').scrollIntoViewIfNeeded();
		expect(await scrollTop(page)).toBeGreaterThan(200);

		await page.getByRole('banner').getByRole('link', { name: 'TITFUL.org' }).click();
		await expect(page).toHaveURL(/#top$/);
		await expect.poll(() => scrollTop(page)).toBeLessThan(100);

		await page.locator('#faqs').scrollIntoViewIfNeeded();
		await page.getByRole('contentinfo').getByRole('link', { name: 'Back to top' }).click();
		await expect.poll(() => scrollTop(page)).toBeLessThan(100);
	});

	test('the footer title link goes to the home page', async ({ page }) => {
		// Start away from the top of the home page, so a dead link can't pass.
		await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'FAQs' }).click();
		await expect(page).toHaveURL(/\/#faqs$/);
		await page.getByRole('contentinfo').getByRole('link', { name: 'TITFUL.org' }).click();
		await expect(page).toHaveURL(/\/$/);
		await expect.poll(() => scrollTop(page)).toBeLessThan(100);
	});
});
