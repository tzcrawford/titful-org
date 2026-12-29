import { test, expect, type Page } from '@playwright/test';
import { panelFor } from './locators';
import { articles, doesntInclude } from '../src/lib/articles';
import { openRoute } from './routes';

test.beforeEach(async ({ page }) => {
	await openRoute(page, '/');
});

test('the Background collapsible opens and closes', async ({ page }) => {
	const trigger = page.getByRole('button', { name: 'Toggle Background' });
	await expect(trigger).toHaveAttribute('aria-expanded', 'false');

	await trigger.click();
	await expect(trigger).toHaveAttribute('aria-expanded', 'true');
	await expect(await panelFor(page, trigger)).toBeVisible();

	await trigger.click();
	await expect(trigger).toHaveAttribute('aria-expanded', 'false');
	await expect(await panelFor(page, trigger)).toBeHidden();
});

test('the Background collapsible works from the keyboard', async ({ page }) => {
	const trigger = page.getByRole('button', { name: 'Toggle Background' });
	await trigger.focus();
	await page.keyboard.press('Enter');
	await expect(trigger).toHaveAttribute('aria-expanded', 'true');
	await page.keyboard.press('Space');
	await expect(trigger).toHaveAttribute('aria-expanded', 'false');
});

const topics = articles.filter((article) => article.path.startsWith(`${doesntInclude.path}/`));
const accordions = [
	{ name: 'pillar accordion', path: '/', scope: '#what-is', count: 6 },
	{ name: 'FAQ accordion', path: '/', scope: '#faqs', count: 3 },
	{ name: 'left-out topics accordion', path: `/${doesntInclude.path}`, scope: '#left-out', count: topics.length }
];

for (const { name, path, scope, count } of accordions) {
	test.describe(name, () => {
		test.beforeEach(async ({ page }) => {
			if (path !== '/') await openRoute(page, path);
		});

		const triggers = (page: Page) => page.locator(`${scope} [data-slot="accordion-trigger"]`);

		test('lists every item, all closed', async ({ page }) => {
			await expect(triggers(page)).toHaveCount(count);
			for (const trigger of await triggers(page).all()) {
				await expect(trigger).toHaveAttribute('aria-expanded', 'false');
			}
		});

		test('opens and closes an item, one at a time', async ({ page }) => {
			const first = triggers(page).nth(0);
			const second = triggers(page).nth(1);

			await first.click();
			await expect(first).toHaveAttribute('aria-expanded', 'true');
			await expect(await panelFor(page, first)).toBeVisible();

			await second.click();
			await expect(second).toHaveAttribute('aria-expanded', 'true');
			await expect(first).toHaveAttribute('aria-expanded', 'false');
			await expect(await panelFor(page, first)).toBeHidden();

			await second.click();
			await expect(second).toHaveAttribute('aria-expanded', 'false');
			await expect(await panelFor(page, second)).toBeHidden();
		});

		test('opens and closes from the keyboard', async ({ page }) => {
			const first = triggers(page).nth(0);
			// Reaching it by Tab proves it's in the tab order, not only focusable by script.
			// The home page has far fewer tab stops than this, so hitting the limit means it's unreachable.
			const maxTabs = 80;
			let tabs = 0;
			while (tabs < maxTabs && !(await first.evaluate((el) => el === document.activeElement))) {
				await page.keyboard.press('Tab');
				tabs++;
			}
			expect(tabs, `first trigger not reached after ${maxTabs} Tab presses`).toBeLessThan(maxTabs);

			await page.keyboard.press('Enter');
			await expect(first).toHaveAttribute('aria-expanded', 'true');
			await page.keyboard.press('Space');
			await expect(first).toHaveAttribute('aria-expanded', 'false');
		});
	});
}
