import { test, expect } from '@playwright/test';
import { openRoute, routes } from './routes';

for (const route of routes) {
	test(`every asset on ${route} loads`, async ({ page, request }) => {
		const failed: string[] = [];
		page.on('response', (response) => {
			if (response.status() >= 400) failed.push(`${response.status()} ${response.url()}`);
		});
		page.on('requestfailed', (request) => failed.push(`failed ${request.url()}`));
		const pageErrors: string[] = [];
		page.on('pageerror', (error) => pageErrors.push(error.message));

		await openRoute(page, route);

		expect(failed, 'requests that failed').toEqual([]);
		expect(pageErrors, 'uncaught page errors').toEqual([]);
		expect(await page.locator('link[rel="stylesheet"]').count(), 'stylesheets').toBeGreaterThan(0);
		// Headless Chromium doesn't fetch favicons by itself, so request each one. A small icon
		// can be inlined as a data: URL, which has nothing to fetch.
		const icons = await page.locator('link[rel="icon"]').evaluateAll((links) => links.map((l) => (l as HTMLLinkElement).href));
		expect(icons.length, 'favicon link').toBeGreaterThan(0);
		for (const icon of icons.filter((href) => href.startsWith('http'))) {
			expect((await request.get(icon)).status(), `favicon ${icon}`).toBe(200);
		}

		const brokenImages = await page.locator('img').evaluateAll((images) =>
			(images as HTMLImageElement[]).filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.src)
		);
		expect(brokenImages, 'images that did not render').toEqual([]);
	});
}
