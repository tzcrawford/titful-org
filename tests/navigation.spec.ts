import { test, expect, type Page } from '@playwright/test';
import { doesntInclude } from '../src/lib/articles';
import { openRoute, routes } from './routes';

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

	for (const [width, name] of [[1280, doesntInclude.title], [375, 'Not included']] as const) {
		test(`the "${name}" header link opens the page of left-out topics at ${width}px`, async ({ page }) => {
			await page.setViewportSize({ width, height: 800 });
			await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name, exact: true }).click();
			await expect(page).toHaveURL(new RegExp(`/${doesntInclude.path}$`));
			await expect(page.getByRole('heading', { level: 1 })).toHaveText(doesntInclude.title);
			await expect.poll(() => scrollTop(page)).toBeLessThan(100);
		});
	}

	test('the home page has three sections, in order', async ({ page }) => {
		await expect(page.locator('main > div > section > div > h2')).toHaveText(['What is TITFUL?', doesntInclude.title, 'FAQs']);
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

test('the tighter phone spacing stays in the header', async ({ page }) => {
	await page.setViewportSize({ width: 320, height: 800 });
	await page.goto('/');
	await expect(page.getByRole('contentinfo').getByRole('link', { name: 'Back to top' })).toHaveCSS('padding-left', '12px');
	await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link').first()).toHaveCSS('padding-left', '4px');
});

// Links that wrap spill out of the fixed-height bar without any sideways scroll, so narrow-screen.spec.ts can't see it.
for (const width of [320, 359, 360, 375, 429, 430, 479, 480, 639, 640, 1280]) {
	test(`the header links fit on one line inside the bar at ${width}px`, async ({ page }) => {
		await page.setViewportSize({ width, height: 800 });
		for (const route of width === 320 || width === 375 ? routes : ['/']) {
			await page.goto(route);
			const bar = (await page.getByRole('banner').boundingBox())!;
			const titleLink = page.getByRole('banner').getByRole('link', { name: 'TITFUL.org', exact: true });
			const title = (await titleLink.boundingBox())!;
			// The word shows beside the emblem from 480px. Below, it's still in the page, as the link's name.
			const word = (await titleLink.getByText('TITFUL.org').boundingBox())!;
			if (width < 480) expect(word.width, `width of the hidden word on ${route}`).toBeLessThanOrEqual(1);
			else expect(word.width, `width of the word on ${route}`).toBeGreaterThan(40);
			const links = await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link').all();
			expect(links).toHaveLength(3);
			// The full title from 640px, the short label below.
			await expect(links[1]).toHaveAccessibleName(width < 640 ? 'Not included' : doesntInclude.title);
			let left = title.x + title.width;
			for (const link of links) {
				const lines = await link.evaluate((el) => {
					const range = document.createRange();
					range.selectNodeContents(el);
					return new Set([...range.getClientRects()].filter((r) => r.width > 0).map((r) => Math.round(r.top))).size;
				});
				expect(lines, `lines of text on ${route}`).toBe(1);
				const box = (await link.boundingBox())!;
				expect(box.x, `overlap on ${route}`).toBeGreaterThanOrEqual(left - 0.5);
				expect(box.y).toBeGreaterThanOrEqual(bar.y);
				expect(box.y + box.height).toBeLessThanOrEqual(bar.y + bar.height);
				left = box.x + box.width;
			}
			const contentEdge = await page
				.locator('header > div')
				.evaluate((el) => el.getBoundingClientRect().right - parseFloat(getComputedStyle(el).paddingRight));
			expect(left, `right edge on ${route}`).toBeLessThanOrEqual(contentEdge + 0.5);
		}
	});
}

// The page's text is in px, but a reader's browser font size still changes every rem.
for (const width of [430, 480, 640]) {
	test(`the header links stay on the screen with a 32px browser font at ${width}px`, async ({ page }) => {
		await page.setViewportSize({ width, height: 800 });
		await page.goto('/');
		await page.addStyleTag({ content: 'html { font-size: 32px; }' });
		const last = (await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link').last().boundingBox())!;
		expect(last.x + last.width).toBeLessThanOrEqual(width);
	});
}

test('the emblem stays inside the header bar with a 9px browser font', async ({ page }) => {
	await page.goto('/');
	await page.addStyleTag({ content: 'html { font-size: 9px; }' });
	const bar = (await page.getByRole('banner').boundingBox())!;
	const emblem = (await page.getByRole('banner').locator('img').boundingBox())!;
	expect(emblem.y).toBeGreaterThanOrEqual(bar.y);
	expect(emblem.y + emblem.height).toBeLessThanOrEqual(bar.y + bar.height);
});
