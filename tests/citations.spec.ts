import { test, expect } from '@playwright/test';
import { articles } from '../src/lib/articles';
import { sources } from '../src/lib/sources';

// CAP-16: article pages cite with superscript numbers that link to a References section, numbered by first
// citation (Cite and References in src/lib/components/ui-custom/, sources in src/lib/sources.ts).
// Embedded content, on the home page, cites with inline links instead.
test.use({ javaScriptEnabled: false });

// Articles that still cite with inline links. Remove an article from this list in the story that converts
// it to <Cite>: from then on any external link in its body outside References fails.
const inlineCitationsUntilConverted = ['background'];

for (const article of articles) {
	const route = `/${article.path}`;

	test(`${route} numbers its citations and lists each one in References`, async ({ page }) => {
		await page.goto(route);
		const copy = page.locator('[data-testid="article"] .article-copy');

		// Superscript numbers, in document order.
		const cited = await copy
			.locator('sup a')
			.evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''));
		for (const href of cited) expect(href, `superscript link on ${route}`).toMatch(/^#ref-[1-9]\d*$/);
		const numbers = cited.map((href) => Number(href.slice('#ref-'.length)));

		// A new number is always the next one; a repeat reuses an earlier one.
		let highest = 0;
		for (const n of numbers) {
			expect(n, `citation numbers in order of first appearance on ${route}`).toBeLessThanOrEqual(highest + 1);
			highest = Math.max(highest, n);
		}

		// References: one entry per number, in order, each showing its number as text.
		const entries = copy.locator('li[id^="ref-"]');
		const ids = await entries.evaluateAll((items) => items.map((item) => item.id));
		const distinct = new Set(numbers).size;
		expect(ids, `References entries on ${route}`).toEqual(Array.from({ length: distinct }, (_, i) => `ref-${i + 1}`));
		for (let i = 0; i < ids.length; i++) {
			const entry = entries.nth(i);
			await expect(entry, `number of entry ${i + 1}`).toContainText(new RegExp(`^\\s*${i + 1}\\.`));
			await expect(entry.locator('a[href^="http"]'), `link of entry ${i + 1}`).toHaveCount(1);
		}
		await expect(copy.locator('#references'), `References heading on ${route}`).toHaveCount(distinct > 0 ? 1 : 0);

		// Every external link in the article body is a citation, so it belongs in References.
		const inline = await copy.locator('a[href]').evaluateAll((links) =>
			links
				.filter((link) => !link.closest('li[id^="ref-"]'))
				.map((link) => (link as HTMLAnchorElement).href)
				.filter((href) => new URL(href).origin !== location.origin)
		);
		if (!inlineCitationsUntilConverted.includes(article.path)) {
			expect(inline, `inline source links on ${route}; cite them with <Cite>`).toEqual([]);
			expect(distinct, `sources cited on ${route}`).toBeGreaterThan(0);
		}
	});
}

test('the full reserve article cites the Bank of England first', async ({ page }) => {
	await page.goto('/pillars/full-reserve-banking');
	await expect(page.locator('li[id="ref-1"] a')).toHaveAttribute('href', sources['boe-2014-money-creation'].url);
});

test('a followed citation lands below the sticky header, not behind it', async ({ page }) => {
	await page.goto('/pillars/full-reserve-banking');
	// The first entry: far enough from the page's end that the browser scrolls it to the top.
	const first = page.locator('sup a[href="#ref-1"]').first();
	const target = (await first.getAttribute('href'))!;
	await first.click();
	await expect(page).toHaveURL(new RegExp(`${target}$`));
	// The site scrolls smoothly: wait until the scroll has settled before measuring.
	await expect
		.poll(async () => {
			const before = await page.evaluate(() => scrollY);
			await page.waitForTimeout(150);
			return (await page.evaluate(() => scrollY)) === before && before > 0;
		})
		.toBe(true);
	const header = (await page.locator('header').first().boundingBox())!;
	const entry = (await page.locator(target).boundingBox())!;
	expect(entry.y, `${target} starts under the header`).toBeGreaterThanOrEqual(header.y + header.height);
});

test('the home page cites inline: no superscripts and no References', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('sup a[href^="#ref-"]')).toHaveCount(0);
	await expect(page.locator('[id="references"], li[id^="ref-"]')).toHaveCount(0);
	// The full reserve summary keeps its inline source links.
	expect(await page.locator('section[id="full-reserve-banking"] a[href^="http"]').count()).toBeGreaterThan(0);
});
