import { test, expect } from '@playwright/test';
import { panelFor } from './locators';
import { openRoute, routes } from './routes';

test.use({ viewport: { width: 375, height: 800 } });

for (const route of routes) {
	test(`${route} reads on a narrow screen without sideways scrolling`, async ({ page }) => {
		await openRoute(page, route);
		const overflow = () =>
			page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

		await expect(page.getByRole('banner')).toBeVisible();
		expect(await overflow(), 'overflow when closed').toBeLessThanOrEqual(0);

		// Open every section in turn. The longest text is where overflow shows up, and a
		// single-select accordion closes its previous item, so measure after each click.
		const count = await page.locator('main [aria-expanded]').count();
		for (let i = 0; i < count; i++) {
			const toggle = page.locator('main [aria-expanded]').nth(i);
			if ((await toggle.getAttribute('aria-expanded')) === 'false') await toggle.click();
			await expect(toggle).toHaveAttribute('aria-expanded', 'true');
			expect(await overflow(), `overflow after opening toggle ${i + 1}`).toBeLessThanOrEqual(0);

			// Accordion panels clip their content (overflow-hidden), so the page itself never grows
			// sideways. A panel wider than its own box means text is cut off.
			const panel = await panelFor(page, toggle);
			const clipped = await panel.evaluate((el) => el.scrollWidth - el.clientWidth);
			expect(clipped, `content clipped inside the panel of toggle ${i + 1}`).toBeLessThanOrEqual(0);
		}
	});
}
