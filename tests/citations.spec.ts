import { test, expect, type Page } from '@playwright/test';
import { articles, doesntInclude, findArticle } from '../src/lib/articles';
import { sources } from '../src/lib/sources';
import { openRoute } from './routes';

// CAP-16: article pages cite with superscript numbers that link to a References section, numbered by first
// citation (Cite and References in src/lib/components/ui-custom/, sources in src/lib/sources.ts).
// Embedded content, on the home page, cites with inline links instead.
// JavaScript is off, as for a page opened directly. The tests at the end turn it on.
test.use({ javaScriptEnabled: false });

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
		expect(inline, `inline source links on ${route}; cite them with <Cite>`).toEqual([]);
		expect(distinct, `sources cited on ${route}`).toBeGreaterThan(0);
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

// From a page with JavaScript, a link to an article doesn't load a new page: the browser renders the article, and
// moving on to another article reuses the route. Each article must still be the same as when it's opened directly.
test.describe('reached by links, with JavaScript on', () => {
	test.use({ javaScriptEnabled: true });

	const trustBusting = 'pillars/trust-busting';
	const ipAbolition = 'pillars/ip-abolition';
	const minimumWage = 'what-titful-doesnt-include/minimum-wage';
	const fullReserve = 'pillars/full-reserve-banking';
	const titleOf = (path: string) => findArticle(path)!.title;

	// What an article cites and lists, and its head tags. The lists also catch a leftover or repeated tag.
	const read = (page: Page) =>
		page.evaluate(() => {
			const texts = (selector: string) =>
				[...document.querySelectorAll(selector)].map((el) => (el.textContent ?? '').replace(/\s+/g, ' ').trim());
			const attributes = (selector: string, name: string) =>
				[...document.querySelectorAll(selector)].map((el) => el.getAttribute(name));
			return {
				heading: texts('[data-testid="article"] h1'),
				superscripts: texts('[data-testid="article"] sup'),
				superscriptLinks: attributes('[data-testid="article"] sup a', 'href'),
				references: texts('[data-testid="article"] li[id^="ref-"]'),
				title: document.title,
				description: attributes('head meta[name="description"]', 'content'),
				previewTags: attributes('head meta[property^="og:"]', 'property'),
				preview: attributes('head meta[property^="og:"]', 'content')
			};
		});
	type Reading = Awaited<ReturnType<typeof read>>;

	// The article as opened directly, which loads a plain page with no JavaScript.
	async function readDirectly(page: Page, path: string): Promise<Reading> {
		await page.goto(`/${path}`);
		const reading = await read(page);
		expect(reading.heading).toEqual([titleOf(path)]);
		expect(reading.references.length, `References on /${path}`).toBeGreaterThan(0);
		return reading;
	}

	// Opens a page with JavaScript and marks its window. A full page load would lose the mark.
	async function start(page: Page, route: string) {
		await openRoute(page, route);
		await page.evaluate(() => Object.assign(window, { sameDocument: true }));
	}

	async function expectArticle(page: Page, path: string, direct: Reading) {
		await expect(page).toHaveURL(new RegExp(`/${path}$`));
		await expect(page.getByRole('heading', { level: 1 })).toHaveText(titleOf(path));
		expect(await page.evaluate(() => 'sameDocument' in window), `/${path} opened without a full page load`).toBe(true);
		await expect.poll(() => read(page), `/${path}, compared with opening it directly`).toEqual(direct);
	}

	const followFromList = (page: Page, path: string) =>
		page.getByRole('link', { name: `Read article: ${titleOf(path)}`, exact: true }).click();
	const followInArticle = (page: Page, path: string) =>
		page.locator(`[data-testid="article"] .article-copy a[href="/${path}"]`).first().click();

	test('the first article from the home page', async ({ page }) => {
		const first = await readDirectly(page, trustBusting);
		await start(page, '/');
		await followFromList(page, trustBusting);
		await expectArticle(page, trustBusting, first);
	});

	test('a second article, then Back to the first', async ({ page }) => {
		const first = await readDirectly(page, trustBusting);
		const second = await readDirectly(page, ipAbolition);
		expect(second.references, 'two articles with different sources').not.toEqual(first.references);

		await start(page, '/');
		await followFromList(page, trustBusting);
		await expectArticle(page, trustBusting, first);
		await followInArticle(page, ipAbolition);
		await expectArticle(page, ipAbolition, second);
		await page.goBack();
		await expectArticle(page, trustBusting, first);
	});

	test('a pillar from a left-out topic', async ({ page }) => {
		const topic = await readDirectly(page, minimumWage);
		const pillar = await readDirectly(page, fullReserve);

		await start(page, `/${doesntInclude.path}`);
		await followFromList(page, minimumWage);
		await expectArticle(page, minimumWage, topic);
		await followInArticle(page, fullReserve);
		await expectArticle(page, fullReserve, pillar);
	});
});
