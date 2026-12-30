import { test, expect, type Page } from '@playwright/test';
import { articles, doesntInclude } from '../src/lib/articles';
import { headerMenu, headerNav, menuButton, openHeaderMenu } from './locators';
import { openRoute, routes } from './routes';

const scrollTop = (page: Page) => page.evaluate(() => window.scrollY);

// toBeInViewport accepts a heading hidden behind the sticky header, so compare the two, once the smooth
// scrolling has stopped: on the way there, the heading is clear of the header whatever happens next.
async function expectHeadingBelowHeader(page: Page, section: string) {
	await expect
		.poll(async () => {
			const before = await scrollTop(page);
			await page.waitForTimeout(150);
			if ((await scrollTop(page)) !== before) return -Infinity;
			const banner = (await page.getByRole('banner').boundingBox())!;
			return (await page.locator(`${section} h2`).boundingBox())!.y - (banner.y + banner.height);
		})
		.toBeGreaterThanOrEqual(0);
}

test.describe('navigation', () => {
	test.beforeEach(async ({ page }) => {
		await openRoute(page, '/');
	});

	test("the bar's link reaches its section", async ({ page }) => {
		await page.locator('#faqs').scrollIntoViewIfNeeded();
		await headerNav(page).getByRole('link', { name: 'What is TITFUL' }).click();
		await expect(page).toHaveURL(/\/#what-is$/);
		await expect(page.locator('#what-is')).toBeInViewport();
	});

	for (const [name, id, start] of [
		['FAQs', 'faqs', '#doesnt-include'],
		['What is TITFUL', 'what-is', '#doesnt-include'],
		['How to pursue it', 'how-to-pursue', '#site-title']
	] as const) {
		test(`"${name}" in the menu scrolls to its section and closes the menu`, async ({ page }) => {
			// Start away from the section, so a dead link can't pass.
			await page.locator(start).scrollIntoViewIfNeeded();
			const menu = await openHeaderMenu(page);
			await menu.getByRole('link', { name, exact: true }).click();
			await expect(page).toHaveURL(new RegExp(`/#${id}$`));
			await expect(page.locator(`#${id}`)).toBeInViewport();
			await expectHeadingBelowHeader(page, `#${id}`);
			await expect(menu).toBeHidden();
		});
	}

	test('the menu opens the page of left-out topics, and closes', async ({ page }) => {
		const menu = await openHeaderMenu(page);
		await menu.getByRole('link', { name: doesntInclude.title, exact: true }).click();
		await expect(page).toHaveURL(new RegExp(`/${doesntInclude.path}$`));
		await expect(page.getByRole('heading', { level: 1 })).toHaveText(doesntInclude.title);
		await expect.poll(() => scrollTop(page)).toBeLessThan(100);
		await expect(menu).toBeHidden();
	});

	test('the menu opens the Contact page, and closes', async ({ page }) => {
		const menu = await openHeaderMenu(page);
		await menu.getByRole('link', { name: 'Contact', exact: true }).click();
		await expect(page).toHaveURL(/\/contact$/);
		await expect(page.getByRole('heading', { level: 1 })).toHaveText('Contact');
		await expect.poll(() => scrollTop(page)).toBeLessThan(100);
		await expect(menu).toBeHidden();
	});

	test('Back and Forward close the menu', async ({ page }) => {
		await (await openHeaderMenu(page)).getByRole('link', { name: doesntInclude.title, exact: true }).click();
		await expect(page.getByRole('heading', { level: 1 })).toHaveText(doesntInclude.title);
		for (const [go, title] of [['goBack', 'TITFUL.org'], ['goForward', doesntInclude.title]] as const) {
			const menu = await openHeaderMenu(page);
			await page[go]();
			await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
			await expect(menu).toBeHidden();
		}
	});

	// From the menu button, Shift+Tab goes to the bar's link, then to the title.
	for (const [name, start, tabs, url] of [
		['What is TITFUL', '/', 1, /\/#what-is$/],
		['What is TITFUL', '/#what-is', 1, /\/#what-is$/],
		['TITFUL.org', '/', 2, /:\d+\/$/],
		['TITFUL.org', `/${doesntInclude.path}`, 2, /:\d+\/$/]
	] as const) {
		test(`"${name}" in the bar, followed by keyboard from ${start}, closes the open menu`, async ({ page }) => {
			await openRoute(page, start);
			const menu = await openHeaderMenu(page);
			for (let i = 0; i < tabs; i++) await page.keyboard.press('Shift+Tab');
			await expect(page.getByRole('banner').getByRole('link', { name, exact: true }).first()).toBeFocused();
			await expect(menu).toBeVisible();
			await page.keyboard.press('Enter');
			await expect(page).toHaveURL(url);
			await expect(menu).toBeHidden();
		});
	}

	test('the home page has four sections, in order', async ({ page }) => {
		await expect(page.locator('main > div > section > div > h2')).toHaveText([
			'What is TITFUL?',
			doesntInclude.title,
			'How to pursue it',
			'FAQs'
		]);
	});

	test("the footer's \"Back to top\" returns to the top of the page", async ({ page }) => {
		await page.locator('#faqs').scrollIntoViewIfNeeded();
		expect(await scrollTop(page)).toBeGreaterThan(200);
		await page.getByRole('contentinfo').getByRole('link', { name: 'Back to top' }).click();
		await expect(page).toHaveURL(/#top$/);
		await expect.poll(() => scrollTop(page)).toBeLessThan(100);
	});

	test('the footer title link goes to the home page', async ({ page }) => {
		// Start away from the top of the home page, so a dead link can't pass.
		await (await openHeaderMenu(page)).getByRole('link', { name: 'FAQs' }).click();
		await expect(page).toHaveURL(/\/#faqs$/);
		await page.getByRole('contentinfo').getByRole('link', { name: 'TITFUL.org', exact: true }).click();
		await expect(page).toHaveURL(/\/$/);
		await expect.poll(() => scrollTop(page)).toBeLessThan(100);
	});
});

for (const javaScriptEnabled of [false, true]) {
	test.describe(`the header title with JavaScript ${javaScriptEnabled ? 'on' : 'off'}`, () => {
		test.use({ javaScriptEnabled });

		for (const route of ['/', '/#faqs', `/${doesntInclude.path}`, `/${articles[0].path}`]) {
			test(`opens the top of the home page from ${route}, scrolled down`, async ({ page }) => {
				await openRoute(page, route);
				await page.evaluate(() => window.scrollTo({ top: 600, behavior: 'instant' }));
				await expect.poll(() => scrollTop(page)).toBeGreaterThan(200);
				await page.getByRole('banner').getByRole('link', { name: 'TITFUL.org', exact: true }).click();
				await expect(page).toHaveURL(/^[^#]*:\d+\/$/);
				await expect(page.locator('#site-title')).toBeInViewport();
				await expect.poll(() => scrollTop(page)).toBeLessThan(100);
			});
		}
	});
}

// Article pages ship no JavaScript, so the menu has to work without it everywhere.
for (const javaScriptEnabled of [false, true]) {
	test.describe(`the header menu with JavaScript ${javaScriptEnabled ? 'on' : 'off'}`, () => {
		test.use({ javaScriptEnabled });

		for (const route of ['/', `/${doesntInclude.path}`, `/${articles[0].path}`]) {
			test(`opens and closes by mouse and keyboard on ${route}`, async ({ page }) => {
				await openRoute(page, route);
				const button = menuButton(page);
				const menu = headerMenu(page);
				await expect(menu).toBeHidden();
				await expect(button.locator('svg')).toBeVisible();
				expect(await button.locator('svg').boundingBox(), 'three-line icon').toMatchObject({ width: 24, height: 24 });

				await button.click();
				await expect(menu.getByRole('link')).toHaveText([
					'What is TITFUL',
					doesntInclude.title,
					'How to pursue it',
					'FAQs',
					'Contact'
				]);
				for (const link of await menu.getByRole('link').all()) await expect(link).toBeVisible();
				await button.click();
				await expect(menu).toBeHidden();

				// A click outside.
				await button.click();
				await expect(menu).toBeVisible();
				await page.mouse.click(5, 400);
				await expect(menu).toBeHidden();

				// The button is the Tab stop after the bar's link, and the menu's first link the one after it.
				await headerNav(page).getByRole('link', { name: 'What is TITFUL' }).focus();
				await page.keyboard.press('Tab');
				await expect(button).toBeFocused();
				for (const key of ['Enter', 'Space']) {
					await page.keyboard.press(key);
					await expect(menu).toBeVisible();
					await page.keyboard.press('Tab');
					await expect(menu.getByRole('link').first()).toBeFocused();
					await page.keyboard.press('Escape');
					await expect(menu).toBeHidden();
					await expect(button).toBeFocused();
				}
			});
		}
	});
}

test.describe('with JavaScript off', () => {
	test.use({ javaScriptEnabled: false });

	for (const route of routes) {
		test(`every menu link works on ${route}`, async ({ page }) => {
			for (const [name, url, target] of [
				['What is TITFUL', /\/#what-is$/, '#what-is'],
				[doesntInclude.title, new RegExp(`/${doesntInclude.path}$`), 'h1'],
				['How to pursue it', /\/#how-to-pursue$/, '#how-to-pursue'],
				['FAQs', /\/#faqs$/, '#faqs'],
				['Contact', /\/contact$/, 'h1']
			] as const) {
				await page.goto(route);
				await (await openHeaderMenu(page)).getByRole('link', { name, exact: true }).click();
				await expect(page).toHaveURL(url);
				await expect(page.locator(target)).toBeInViewport();
				if (target.startsWith('#')) await expectHeadingBelowHeader(page, target);
			}
		});
	}
});

test('a tap opens and closes the menu', async ({ browser, baseURL }) => {
	const context = await browser.newContext({ baseURL, hasTouch: true, viewport: { width: 375, height: 800 } });
	const page = await context.newPage();
	await openRoute(page, '/');
	await menuButton(page).tap();
	await expect(headerMenu(page)).toBeVisible();
	await menuButton(page).tap();
	await expect(headerMenu(page)).toBeHidden();
	await context.close();
});

// The browser works the state out from the popover, with no aria-expanded in the page, so read it from the
// browser's own accessibility tree.
test('a screen reader hears "Menu" and whether it is open', async ({ page }) => {
	await page.goto(`/${articles[0].path}`);
	const client = await page.context().newCDPSession(page);
	const button = async () => {
		const { nodes } = await client.send('Accessibility.getFullAXTree');
		const node = nodes.find((n) => n.role?.value === 'button' && n.name?.value === 'Menu');
		return { found: !!node, expanded: node?.properties?.find((p) => p.name === 'expanded')?.value.value };
	};
	expect(await button()).toEqual({ found: true, expanded: false });
	await openHeaderMenu(page);
	expect(await button()).toEqual({ found: true, expanded: true });
});

// Text that wraps spills out of the fixed-height bar without any sideways scroll, so narrow-screen.spec.ts can't see it.
// The page's text is in px, but a reader's browser font size still changes every rem.
for (const [width, font] of [[320, 16], [480, 16], [768, 16], [1280, 16], [320, 32]] as const) {
	test(`the bar fits on one line and the menu on the screen at ${width}px with a ${font}px browser font`, async ({ page }) => {
		await page.setViewportSize({ width, height: 800 });
		for (const route of routes) {
			await page.goto(route);
			if (font !== 16) await page.addStyleTag({ content: `html { font-size: ${font}px; }` });
			const bar = (await page.getByRole('banner').boundingBox())!;
			const titleLink = page.getByRole('banner').getByRole('link', { name: 'TITFUL.org', exact: true });
			// The word shows beside the emblem from 480px. Below, it's still in the page, as the link's name.
			const word = (await titleLink.getByText('TITFUL.org').boundingBox())!;
			if (width < 480) expect(word.width, `width of the hidden word on ${route}`).toBeLessThanOrEqual(1);
			else expect(word.width, `width of the word on ${route}`).toBeGreaterThan(40);

			// Left to right: the title, the one link, the button at the far right.
			const link = headerNav(page).getByRole('link');
			await expect(link).toHaveText('What is TITFUL');
			let left = 0;
			for (const item of [titleLink, link, menuButton(page)]) {
				const box = (await item.boundingBox())!;
				expect(box.x, `overlap on ${route}`).toBeGreaterThanOrEqual(left - 0.5);
				expect(box.y).toBeGreaterThanOrEqual(bar.y);
				expect(box.y + box.height).toBeLessThanOrEqual(bar.y + bar.height);
				left = box.x + box.width;
			}
			const lines = await link.evaluate((el) => {
				const range = document.createRange();
				range.selectNodeContents(el);
				return new Set([...range.getClientRects()].filter((r) => r.width > 0).map((r) => Math.round(r.top))).size;
			});
			expect(lines, `lines of text on ${route}`).toBe(1);
			const contentEdge = await page
				.locator('header > div')
				.evaluate((el) => el.getBoundingClientRect().right - parseFloat(getComputedStyle(el).paddingRight));
			expect(Math.abs(left - contentEdge), `the button is at the right edge on ${route}`).toBeLessThanOrEqual(0.5);

			// The menu covers the page below the bar, its right edge in line with the button's.
			const pageSize = () =>
				page.evaluate(() => {
					const { scrollHeight, scrollWidth, clientWidth } = document.documentElement;
					return { height: scrollHeight, sideways: scrollWidth - clientWidth };
				});
			const before = await pageSize();
			const menu = (await (await openHeaderMenu(page)).boundingBox())!;
			expect(menu.x, `menu on the screen on ${route}`).toBeGreaterThanOrEqual(0);
			expect(Math.abs(menu.x + menu.width - left), `menu in line with the button on ${route}`).toBeLessThanOrEqual(0.5);
			expect(menu.y, `menu below the bar on ${route}`).toBeGreaterThanOrEqual(bar.y + bar.height);
			expect(menu.y - (bar.y + bar.height), `menu just under the bar on ${route}`).toBeLessThanOrEqual(8);
			expect(await pageSize(), `page size with the menu open on ${route}`).toEqual(before);
			// With a 32px font, the home page's title and some article text are themselves wider than the phone.
			if (font === 16) expect(before.sideways, `sideways scroll on ${route}`).toBeLessThanOrEqual(0);
		}
	});
}

test('the menu opens just under the bar on a scrolled page', async ({ page }) => {
	await openRoute(page, '/pillars/ip-abolition');
	await page.evaluate(() => window.scrollTo({ top: 1000, behavior: 'instant' }));
	expect(await scrollTop(page)).toBe(1000);
	const menu = await openHeaderMenu(page);
	const bar = (await page.getByRole('banner').boundingBox())!;
	const gap = (await menu.boundingBox())!.y - (bar.y + bar.height);
	expect(gap).toBeGreaterThanOrEqual(0);
	expect(gap).toBeLessThanOrEqual(8);
	await expect(menu).toBeInViewport({ ratio: 1 });
});

test('in a window shorter than the menu, the menu scrolls to its last link', async ({ page }) => {
	await page.setViewportSize({ width: 320, height: 180 });
	await openRoute(page, '/');
	const menu = await openHeaderMenu(page);
	const box = (await menu.boundingBox())!;
	expect(box.y + box.height).toBeLessThanOrEqual(180);
	const last = menu.getByRole('link').last();
	await expect(last).not.toBeInViewport({ ratio: 1 });
	await last.scrollIntoViewIfNeeded();
	await expect(last).toBeInViewport({ ratio: 1 });
});

test('the emblem stays inside the header bar with a 9px browser font', async ({ page }) => {
	await page.goto('/');
	await page.addStyleTag({ content: 'html { font-size: 9px; }' });
	const bar = (await page.getByRole('banner').boundingBox())!;
	const emblem = (await page.getByRole('banner').locator('img').boundingBox())!;
	expect(emblem.y).toBeGreaterThanOrEqual(bar.y);
	expect(emblem.y + emblem.height).toBeLessThanOrEqual(bar.y + bar.height);
});
