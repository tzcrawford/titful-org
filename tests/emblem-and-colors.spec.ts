import { test, expect, type Locator, type Page } from '@playwright/test';
import { articles, doesntInclude } from '../src/lib/articles';
import { backgrounds, contrast, rgbaOf, show, type Rgba } from './controls/colors';
import { openForMeasuring } from './controls/controls';
import { colorFunction, drawnShadows } from './controls/css';
import { headerNav, menuButton, openHeaderMenu } from './locators';
import { openRoute, routes } from './routes';

// CAP-19: the emblem shows on every page, and the site takes its colors: ivory, navy and gold. The colors
// are set in src/routes/layout.css.

const ivory = 'rgb(245, 241, 231)';
const gold = 'rgb(197, 160, 89)';
const navy = 'rgb(20 38 56)'; // as show() writes it

const headerEmblem = (page: Page) =>
	page.getByRole('banner').getByRole('link', { name: 'TITFUL.org', exact: true }).locator('img');
const loaded = (img: Locator) => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0);

// The emblem in the header and the ivory behind it: the same with JavaScript on or off.
async function expectEmblemOnIvory(page: Page, route: string) {
	const emblem = headerEmblem(page);
	await expect(emblem, `emblem in the header of ${route}`).toBeVisible();
	expect(await loaded(emblem), `emblem loaded on ${route}`).toBe(true);
	expect(await emblem.boundingBox(), `emblem size on ${route}`).toMatchObject({ width: 40, height: 40 });
	await expect(page.locator('body')).toHaveCSS('background-color', ivory);
	expect(show((await backgrounds(page, page.locator('main'))).own), `background of ${route}`).toBe('rgb(245 241 231)');
	await expect(page.getByRole('banner')).toHaveCSS('background-color', ivory);
}

for (const route of routes) {
	test(`${route} shows the emblem on ivory, and its text is readable`, async ({ page }) => {
		// Without transitions, so the colors read after opening a row are its final ones.
		await openForMeasuring(page, route);
		await expectEmblemOnIvory(page, route);
		const word = page.getByRole('banner').getByText('TITFUL.org', { exact: true });
		const emblemBox = (await headerEmblem(page).boundingBox())!;
		expect((await word.boundingBox())!.x, 'the word is right of the emblem').toBeGreaterThanOrEqual(emblemBox.x + emblemBox.width);

		// The browser tab uses the same file.
		const src = await headerEmblem(page).evaluate((el: HTMLImageElement) => el.src);
		const icons = await page.locator('link[rel="icon"]').evaluateAll((links) => links.map((l) => (l as HTMLLinkElement).href));
		expect(icons, 'browser tab icon').toEqual([src]);

		// An open row has its own background, so include one where there is an accordion.
		const row = page.locator('main [aria-expanded]').first();
		if (await row.count()) {
			await row.click();
			await expect(row).toHaveAttribute('aria-expanded', 'true');
			await page.mouse.move(0, 0);
		}

		// One element for each combination of text color and backgrounds on the page.
		const samples = await page.evaluate(() => {
			const seen = new Set<string>();
			for (const el of document.querySelectorAll<HTMLElement>('body *')) {
				const hasText = [...el.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent!.trim());
				if (!hasText || !el.checkVisibility()) continue;
				const colors = [getComputedStyle(el).color];
				for (let node: Element | null = el; node; node = node.parentElement) colors.push(getComputedStyle(node).backgroundColor);
				const key = colors.filter((color) => color !== 'rgba(0, 0, 0, 0)').join('|');
				if (seen.has(key)) continue;
				el.setAttribute('data-color-sample', String(seen.size));
				seen.add(key);
			}
			return seen.size;
		});
		expect(samples, 'text on the page').toBeGreaterThan(0);
		for (let i = 0; i < samples; i++) {
			const el = page.locator(`[data-color-sample="${i}"]`);
			const [text] = await rgbaOf(page, [await el.evaluate((node) => getComputedStyle(node).color)]);
			const { own } = await backgrounds(page, el);
			const words = (await el.innerText()).slice(0, 40);
			expect(contrast(text, own, own), `"${words}" on ${route}: ${show(text)} on ${show(own)}`).toBeGreaterThanOrEqual(4.5);
		}
	});
}

test.describe('with JavaScript off', () => {
	test.use({ javaScriptEnabled: false });

	test('every article shows the emblem on ivory', async ({ page }) => {
		for (const { path } of articles) {
			await page.goto(`/${path}`);
			await expectEmblemOnIvory(page, `/${path}`);
		}
	});
});

test('the emblem is the original file, not redrawn or recolored', async ({ page }) => {
	await openRoute(page, '/');
	const sha256 = await headerEmblem(page).evaluate(async (el: HTMLImageElement) => {
		const file = await (await fetch(el.src)).arrayBuffer();
		const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', file));
		return [...digest].map((byte) => byte.toString(16).padStart(2, '0')).join('');
	});
	expect(sha256).toBe('c389405df09233b0052ceb004686c51578141f1677e10db46df93331d675ff35');
});

for (const { width, size, beside } of [
	{ width: 320, size: 192, beside: false },
	{ width: 639, size: 192, beside: false },
	{ width: 640, size: 208, beside: true },
	{ width: 1280, size: 312, beside: true }
]) {
	test(`the home page's emblem is ${beside ? 'left of' : 'above'} the title at ${width}px`, async ({ page }) => {
		await page.setViewportSize({ width, height: 900 });
		await openRoute(page, '/');
		const emblem = page.locator('#site-title').getByRole('img', { name: /emblem/ });
		expect(await loaded(emblem)).toBe(true);
		const image = (await emblem.boundingBox())!;
		const title = (await page.getByRole('heading', { level: 1 }).boundingBox())!;
		expect(image).toMatchObject({ width: size, height: size });
		if (beside) {
			expect(title.x).toBeGreaterThanOrEqual(image.x + size);
			expect(title.y, 'the title starts beside the emblem').toBeLessThan(image.y + size);
		} else {
			expect(title.y).toBeGreaterThanOrEqual(image.y + size);
		}

		// Gold rules under the header and the title.
		for (const [ruled, thickness] of [[page.getByRole('banner'), '2px'], [page.locator('#site-title'), '3px']] as const) {
			await expect(ruled).toHaveCSS('border-bottom-width', thickness);
			await expect(ruled).toHaveCSS('border-bottom-color', gold);
		}
	});
}

// The colors on screen at points of an image's box, given as fractions of its width and height.
async function pixels(page: Page, img: Locator, points: [number, number][]): Promise<string[]> {
	const png = (await img.screenshot()).toString('base64');
	return page.evaluate(
		async ({ data, at }) => {
			const shot = new Image();
			shot.src = `data:image/png;base64,${data}`;
			await shot.decode();
			const ctx = new OffscreenCanvas(shot.width, shot.height).getContext('2d')!;
			ctx.drawImage(shot, 0, 0);
			return at.map(([x, y]) => {
				const [r, g, b] = ctx.getImageData(Math.floor(x * shot.width), Math.floor(y * shot.height), 1, 1).data;
				return `rgb(${r}, ${g}, ${b})`;
			});
		},
		{ data: png, at: points }
	);
}

test("the emblem's disc doesn't show against the page", async ({ page }) => {
	await openRoute(page, '/');
	for (const emblem of [headerEmblem(page), page.locator('#site-title img')]) {
		// The box's corner is outside the disc. The others are the disc's edge and inside it, clear of the drawing.
		expect(await pixels(page, emblem, [[0.01, 0.01], [0.02, 0.5], [0.1, 0.45], [0.85, 0.75]])).toEqual(Array(4).fill(ivory));
	}
});

test('text scrolling under the header never shows through it', async ({ page }) => {
	await openRoute(page, '/pillars/ip-abolition');
	const bar = (await page.getByRole('banner').boundingBox())!;
	const atTop = await page.screenshot({ clip: bar });
	for (const y of [150, 400, 415, 1000]) {
		await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
		expect(await page.evaluate(() => window.scrollY)).toBe(y);
		expect((await page.screenshot({ clip: bar })).equals(atTop), `header unchanged after scrolling ${y}px`).toBe(true);
	}
});

test('the "still working" notice is pale ivory with a gold outline', async ({ page }) => {
	const stub = articles.find((article) => article.inProgress);
	test.skip(!stub, 'no article is in progress');
	await openRoute(page, `/${stub!.path}`);
	const notice = page.getByTestId('in-progress');
	await expect(notice).toHaveCSS('background-color', 'rgb(251, 249, 243)');
	for (const side of ['top', 'right', 'bottom', 'left']) {
		await expect(notice).toHaveCSS(`border-${side}-width`, '1px');
		await expect(notice).toHaveCSS(`border-${side}-style`, 'solid');
		await expect(notice).toHaveCSS(`border-${side}-color`, gold);
	}
});

// The accordions clip whatever is outside their box, which computed styles don't show, so look at the painted ring.
for (const [name, route, scope] of [
	['pillar', '/', '#what-is'],
	['left-out topic', `/${doesntInclude.path}`, '#left-out'],
	['FAQ', '/', '#faqs']
] as const) {
	for (const which of ['first', 'last'] as const) {
		test(`the focus ring shows on all four edges of the ${which} ${name} row`, async ({ page }) => {
			await openForMeasuring(page, route);
			const control = page.locator(`${scope} [data-slot="accordion-trigger"]`)[which]();
			await control.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
			await control.focus();
			await expect(control).toBeFocused();
			// The ring is 2px wide, inside the row's 1px border: 2px in from an edge is within it.
			const { width, height } = (await control.boundingBox())!;
			const [x, y] = [2 / width, 2 / height];
			const [top, right, bottom, left] = await pixels(page, control, [[0.5, y], [1 - x, 0.5], [0.5, 1 - y], [x, 0.5]]);
			const painted = 'rgb(20, 38, 56)';
			expect({ top, right, bottom, left }).toEqual({ top: painted, right: painted, bottom: painted, left: painted });
		});
	}
}

const row = '#e9e2d0';
const button = '#fbf9f3';
const hovered = '#ded4bb';
const controls: { name: string; route: string; find: (page: Page) => Locator; rest: string }[] = [
	{ name: 'pillar row', route: '/', find: (page) => page.locator('#what-is [data-slot="accordion-trigger"]').first(), rest: row },
	{ name: 'FAQ row', route: '/', find: (page) => page.locator('#faqs [data-slot="accordion-trigger"]').first(), rest: row },
	{
		name: 'left-out topic row',
		route: `/${doesntInclude.path}`,
		find: (page) => page.locator('#left-out [data-slot="accordion-trigger"]').first(),
		rest: row
	},
	{ name: 'article button', route: '/', find: (page) => page.locator('#background [data-slot="article-button"]'), rest: button },
	{ name: "a row's article button", route: '/', find: (page) => page.getByRole('link', { name: 'Read article: Trust busting' }), rest: button },
	{ name: 'menu button', route: '/', find: menuButton, rest: row }
];

// The ring that shows focus: an outline outside the control, or a box shadow drawn inside it or around it.
async function focusRing(page: Page, control: Locator): Promise<{ color: Rgba; inset: boolean }> {
	const style = await control.evaluate((el) => {
		const { outlineStyle, outlineColor, boxShadow } = getComputedStyle(el);
		return { outlineStyle, outlineColor, boxShadow };
	});
	const [shadow] = drawnShadows(style.boxShadow);
	const css = shadow?.match(colorFunction)?.[0] ?? (style.outlineStyle === 'none' ? 'transparent' : style.outlineColor);
	const [color] = await rgbaOf(page, [css]);
	return { color, inset: shadow?.includes('inset') ?? false };
}

for (const { name, route, find, rest } of controls) {
	test(`${name}: readable, with a clear focus ring, at rest, hovered and pressed`, async ({ page }) => {
		await openForMeasuring(page, route);
		const control = find(page);
		await control.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
		await page.keyboard.press('Tab'); // so that focus() below counts as keyboard focus
		await control.focus();
		const [restColor, hoveredColor] = await rgbaOf(page, [rest, hovered]);

		const expectReadable = async (state: string, background: Rgba) => {
			const { own, surroundings } = await backgrounds(page, control);
			expect(show(own), `background ${state}`).toBe(show(background));
			const [text] = await rgbaOf(page, [await control.evaluate((el) => getComputedStyle(el).color)]);
			expect(contrast(text, own, own), `text contrast ${state}`).toBeGreaterThanOrEqual(4.5);
			const ring = await focusRing(page, control);
			const behind = ring.inset ? own : surroundings;
			expect(show(ring.color), `focus ring ${state}`).toBe(navy);
			expect(contrast(ring.color, behind, behind), `focus ring contrast ${state}`).toBeGreaterThanOrEqual(3);
			if (rest === button) await expect(control).toHaveCSS('border-top-color', gold);
		};

		await expectReadable('at rest', restColor);
		const box = (await control.boundingBox())!;
		await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
		await expectReadable('hovered', hoveredColor);
		await page.mouse.down();
		expect(await control.evaluate((el) => el.matches(':active')), 'pressed').toBe(true);
		await expectReadable('pressed', hoveredColor);
		// Release away from the control, so pressing it doesn't activate it.
		await page.mouse.move(0, 0);
		await page.mouse.up();
	});
}

for (const [name, route, find] of [
	['header link', '/', (page: Page) => headerNav(page).getByRole('link', { name: 'What is TITFUL' })],
	['citation', '/pillars/ip-abolition', (page: Page) => page.locator('.article-copy sup a').first()],
	['page link', '/pillars/ip-abolition', (page: Page) => page.locator('.article-copy a[href*="pillars/"]').first()]
] as const) {
	test(`${name}: the focus ring is navy, and clear against the page`, async ({ page }) => {
		await openForMeasuring(page, route);
		await page.keyboard.press('Tab');
		await find(page).focus();
		const { surroundings } = await backgrounds(page, find(page));
		const { color } = await focusRing(page, find(page));
		expect(show(color)).toBe(navy);
		expect(contrast(color, surroundings, surroundings), 'focus ring contrast').toBeGreaterThanOrEqual(3);
	});
}

test('the menu is pale ivory, with readable links and a clear focus ring', async ({ page }) => {
	await openForMeasuring(page, '/');
	const menu = await openHeaderMenu(page);
	await expect(menu).toHaveCSS('background-color', 'rgb(251, 249, 243)');
	await page.keyboard.press('Tab');
	const link = menu.getByRole('link').first();
	await expect(link).toBeFocused();
	for (const [state, background] of [['at rest', button], ['hovered', row]] as const) {
		if (state === 'hovered') await link.hover();
		const { own, surroundings } = await backgrounds(page, link);
		const [text] = await rgbaOf(page, [await link.evaluate((el) => getComputedStyle(el).color)]);
		const [expected] = await rgbaOf(page, [background]);
		expect(show(own), `background ${state}`).toBe(show(expected));
		expect(show(text), `text ${state}`).toBe(navy);
		expect(contrast(text, own, own), `text contrast ${state}`).toBeGreaterThanOrEqual(4.5);
		const { color } = await focusRing(page, link);
		expect(show(color), `focus ring ${state}`).toBe(navy);
		expect(contrast(color, surroundings, surroundings), `focus ring contrast ${state}`).toBeGreaterThanOrEqual(3);
	}
});
