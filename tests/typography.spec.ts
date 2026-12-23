import { test, expect, type Page } from '@playwright/test';
import { contrast, rgbaOf, show } from './controls/colors';
import { openRoute, routes } from './routes';

// CAP-17: heading levels differ clearly in size, and links to other pages of the site look different
// from references. Both are set in src/routes/layout.css.

const tags = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];
const lineHeights = [1.1, 1.2, 1.25, 1.3, 1.4, 1.5];
const large = [60, 44, 34, 26, 20, 16];

// Every heading level, used on the page or not, measured inside a container.
const scaleIn = (page: Page, container: string) =>
	page.locator(container).first().evaluate(
		(parent, list) =>
			list.map((tag) => {
				const probe = parent.appendChild(document.createElement(tag));
				const { fontSize, lineHeight } = getComputedStyle(probe);
				probe.remove();
				return { size: parseFloat(fontSize), lineHeight: parseFloat(lineHeight) / parseFloat(fontSize) };
			}),
		tags
	);

for (const { width, step, sizes } of [
	{ width: 320, step: 1.2, sizes: [42, 35, 29, 24, 20, 16] },
	{ width: 1280, step: 1.25, sizes: large },
	{ width: 1920, step: 1.25, sizes: large }
]) {
	test.describe(`at ${width}px wide`, () => {
		test.use({ viewport: { width, height: 900 } });

		test(`each heading level is at least ${step} times the next`, async ({ page }) => {
			await openRoute(page, '/pillars/full-reserve-banking');
			for (const container of ['main', '.article-copy']) {
				const scale = await scaleIn(page, container);
				scale.forEach(({ size, lineHeight }, i) => {
					expect(size, `${tags[i]} in ${container}`).toBeCloseTo(sizes[i], 1);
					expect(lineHeight, `line height of ${tags[i]} in ${container}`).toBeCloseTo(lineHeights[i], 2);
				});
			}
			for (let i = 0; i < sizes.length - 1; i++) {
				expect(sizes[i] / sizes[i + 1], `${tags[i]} to ${tags[i + 1]}`).toBeGreaterThanOrEqual(step);
			}
		});

		test('no heading on any page overrides its size', async ({ page }) => {
			for (const route of routes) {
				await openRoute(page, route);
				const headings = await page.locator('main :is(h1, h2, h3, h4, h5, h6)').evaluateAll((all) =>
					all.map((h) => ({
						tag: h.tagName.toLowerCase(),
						text: h.textContent?.trim(),
						size: parseFloat(getComputedStyle(h).fontSize)
					}))
				);
				expect(headings.length, `headings on ${route}`).toBeGreaterThan(0);
				for (const { tag, text, size } of headings) {
					expect(size, `${tag} "${text}" on ${route}`).toBeCloseTo(sizes[tags.indexOf(tag)], 1);
				}
			}
		});
	});
}

test.describe('with a larger browser font on a phone', () => {
	test.use({ viewport: { width: 375, height: 800 } });

	test('headings grow with it and still fit', async ({ page }) => {
		for (const route of routes) {
			await openRoute(page, route);
			const normal = await scaleIn(page, 'main');
			await page.addStyleTag({ content: 'html { font-size: 24px; }' });
			const larger = await scaleIn(page, 'main');
			larger.forEach(({ size }, i) => expect(size / normal[i].size, `${tags[i]} grows`).toBeGreaterThan(1.4));

			const { overflow, wide } = await page.evaluate(() => ({
				overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
				wide: [...document.querySelectorAll('main :is(h1, h2, h3, h4, h5, h6)')]
					.filter((h) => h.scrollWidth > h.clientWidth)
					.map((h) => h.textContent)
			}));
			expect(overflow, `sideways scroll on ${route}`).toBeLessThanOrEqual(0);
			expect(wide, `headings wider than their column on ${route}`).toEqual([]);
		}
	});
});

// Every link in article copy, sorted by where it leads: a page or section of the site, or a reference
// (a citation number or an outside source).
const copyLinks = (page: Page) =>
	page.locator('main .article-copy a[href]').evaluateAll((links) =>
		links.map((link) => {
			const href = link.getAttribute('href')!;
			const { origin, hostname } = new URL((link as HTMLAnchorElement).href);
			const { color, textDecorationColor } = getComputedStyle(link);
			return {
				name: `"${link.textContent?.trim()}" (${href})`,
				hostname,
				button: (link as HTMLElement).dataset.slot === 'article-button',
				toPage: origin === location.origin && !href.startsWith('#'),
				color,
				underline: textDecorationColor
			};
		})
	);

for (const route of routes) {
	test(`${route} sets links to other pages apart from references`, async ({ page }) => {
		await openRoute(page, route);
		const [blue, nearBlack] = await rgbaOf(page, ['#034af3', 'oklch(0.218 0.008 223.9)']);
		expect(contrast(blue, [255, 255, 255, 1]), 'contrast of page links').toBeGreaterThanOrEqual(4.5);

		for (const link of await copyLinks(page)) {
			// The style is decided from the href, so an absolute URL would make a page link look like a reference.
			expect(link.hostname, `${link.name}: link to site pages with resolve()`).not.toMatch(/(^|\.)titful\.org$/);
			const [color, underline] = await rgbaOf(page, [link.color, link.underline]);
			// ArticleButton is styled like the site's grey controls instead.
			if (link.button) {
				expect(Math.max(...color.slice(0, 3)) - Math.min(...color.slice(0, 3)), `grey text of ${link.name}`).toBeLessThan(40);
				continue;
			}
			expect(show(color), `color of ${link.name}`).toBe(show(link.toPage ? blue : nearBlack));
			if (link.toPage) expect(show(underline), `underline of ${link.name}`).toBe(show(blue));
			else expect(underline[3], `faint underline of ${link.name}`).toBeCloseTo(0.3, 1);
		}
	});
}

// On the home page and in an article, which also shows that the checks above had both kinds to compare.
for (const route of ['/', '/pillars/ip-abolition']) {
	test(`a page link on ${route} stays apart from references while hovered`, async ({ page }) => {
		await openRoute(page, route);
		const links = await copyLinks(page);
		expect(links.some((link) => link.toPage && !link.button), 'page links').toBe(true);
		expect(links.some((link) => !link.toPage), 'references').toBe(true);

		if (route === '/') await page.getByRole('button', { name: 'Universal basic income', exact: true }).click();
		const link = page.locator('main .article-copy a[href*="pillars/"]:not([data-slot="article-button"]):visible').first();
		// Opening the row and smooth scrolling can move the link out from under the pointer, so hover again.
		await expect(async () => {
			await link.hover();
			await expect(link).toHaveCSS('color', 'rgb(0, 86, 179)', { timeout: 1_000 });
		}).toPass({ timeout: 10_000 });
		await expect(link).toHaveCSS('text-decoration-thickness', '2px');
	});
}
