import { test, expect, type Locator, type Page } from '@playwright/test';
import { createServer, type ViteDevServer } from 'vite';
import { contacts, enabled, type Contact } from '../src/lib/contact';
import { backgrounds, contrast, rgbaOf, show } from './controls/colors';
import { openRoute, routes } from './routes';

// CAP-7 and CAP-21: the home page's "How to pursue it", the Contact page, and the footer's contacts.
// What's expected is read from the list in src/lib/contact.ts, so enabling an account needs no edit here.

const platforms = contacts.filter((contact) => contact.name !== 'Email');
const accounts = enabled(platforms);
const withoutAccount = platforms.filter((contact) => !contact.address);
// The names and addresses the enabled links should have, in order. The email address is its own name.
const expected = enabled(contacts).map(({ name, address }) => ({
	name: name === 'Email' ? address.replace('mailto:', '') : name,
	address
}));

const linksIn = (list: Locator) =>
	list.locator('a').evaluateAll((links) =>
		links.map((link) => ({
			name: (link.getAttribute('aria-label') ?? link.textContent ?? '').trim(),
			address: link.getAttribute('href')
		}))
	);
const footer = (page: Page) => page.getByRole('contentinfo');
const sideways = (page: Page) =>
	page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

test('the list holds the email address and every platform, the ones enabled first', () => {
	expect(contacts.map((contact) => contact.name)).toEqual([
		'Email',
		'X',
		'Instagram',
		'TikTok',
		'GitHub',
		'Bluesky',
		'Facebook',
		'YouTube',
		'Threads',
		'Mastodon'
	]);
	expect(expected.slice(0, 5)).toEqual([
		{ name: 'contact@titful.org', address: 'mailto:contact@titful.org' },
		{ name: 'X', address: 'https://x.com/TITFUL_org' },
		{ name: 'Instagram', address: 'https://www.instagram.com/titful_org/' },
		{ name: 'TikTok', address: 'https://www.tiktok.com/@titful' },
		{ name: 'GitHub', address: 'https://github.com/tzcrawford/titful-org' }
	]);
});

// Without its scheme, an address renders as a broken link to a page of this site.
test('every enabled address is a web or email address', () => {
	for (const { name, address } of enabled(contacts)) expect(address, name).toMatch(/^(https:\/\/|mailto:)/);
});

// At rest, against the page: 3:1, as for any icon (WCAG 1.4.11).
test('the footer icons can be seen', async ({ page }) => {
	await openRoute(page, '/');
	for (const { name } of accounts) {
		const link = footer(page).getByRole('link', { name, exact: true });
		const [fill] = await rgbaOf(page, [await link.locator('path').evaluate((path) => getComputedStyle(path).fill)]);
		const { own } = await backgrounds(page, link);
		expect(contrast(fill, own, own), `${name}: ${show(fill)} on ${show(own)}`).toBeGreaterThanOrEqual(3);
	}
});

for (const route of routes) {
	test(`the footer on ${route} has the Contact link and every enabled contact`, async ({ page }) => {
		await openRoute(page, route);
		expect(await linksIn(footer(page).getByRole('list'))).toEqual(expected);
		for (const { name } of expected) {
			await expect(footer(page).getByRole('link', { name, exact: true })).toBeVisible();
		}
		for (const { name } of accounts) {
			await expect(footer(page).getByRole('link', { name, exact: true }).locator('svg')).toBeVisible();
		}
		const html = await footer(page).innerHTML();
		for (const { name, icon } of withoutAccount) {
			expect(html, `${name} in the footer`).not.toContain(name);
			expect(html, `${name}'s icon in the footer`).not.toContain(icon);
		}

		const contact = footer(page).getByRole('link', { name: 'Contact', exact: true });
		await contact.click();
		await expect(page).toHaveURL(/\/contact$/);
		await expect(page.getByRole('heading', { level: 1 })).toHaveText('Contact');
	});

	test(`no link on ${route} has an empty address or name`, async ({ page }) => {
		await openRoute(page, route);
		const empty = await page.locator('a').evaluateAll((links) =>
			links
				.filter((link) => {
					const address = (link.getAttribute('href') ?? '').trim();
					const name = (link.getAttribute('aria-label') ?? link.textContent ?? '').trim();
					return ['', '#', 'mailto:'].includes(address) || !name;
				})
				.map((link) => link.outerHTML)
		);
		expect(empty).toEqual([]);
	});
}

// The footer's GitHub link is the one exception: its address holds Zack's handle. Only that exact link is ignored.
const githubLink = 'href="https://github.com/tzcrawford/titful-org"';

for (const route of routes.filter((route) => route !== '/contact')) {
	test(`${route} doesn't name Zack or show the photo`, async ({ request }) => {
		const response = await request.get(route);
		expect(response.ok()).toBe(true);
		const html = (await response.text()).replaceAll(githubLink, '');
		expect(html).not.toMatch(/Zack|Crawford|zack-photo/i);
	});
}

test.describe('the Contact page, with JavaScript off', () => {
	test.use({ javaScriptEnabled: false });

	test('ships no script and has its own title and description', async ({ page, request }) => {
		await page.goto('/contact');
		expect(await (await request.get('/contact')).text()).not.toMatch(/<script/i);
		await expect(page).toHaveTitle('Contact – TITFUL.org');
		const description = 'How to contact TITFUL, and who made the website.';
		for (const [selector, content] of [
			['name="description"', description],
			['property="og:type"', 'article'],
			['property="og:site_name"', 'TITFUL.org'],
			['property="og:title"', 'Contact – TITFUL.org'],
			['property="og:description"', description]
		]) {
			await expect(page.locator(`head meta[${selector}]`)).toHaveAttribute('content', content);
		}
	});

	test('says how to reach TITFUL, with each enabled account as its icon and name', async ({ page }) => {
		await page.goto('/contact');
		const main = page.getByRole('main');
		await expect(main.getByRole('heading', { level: 1 })).toHaveText('Contact');
		await expect(main.locator('p').first()).toHaveText('How to reach TITFUL.');
		await expect(main.getByRole('listitem').first()).toHaveText('Email: contact@titful.org');
		expect(await linksIn(main.getByRole('list'))).toEqual(expected);
		for (const { name } of accounts) {
			const link = main.getByRole('link', { name, exact: true });
			await expect(link).toHaveText(name);
			await expect(link.locator('svg')).toBeVisible();
		}
		for (const { name, icon } of withoutAccount) {
			const html = await main.getByRole('list').innerHTML();
			expect(html, `${name} on the Contact page`).not.toContain(name);
			expect(html, `${name}'s icon on the Contact page`).not.toContain(icon);
		}
	});

	test('answers who made the website', async ({ page }) => {
		await page.goto('/contact');
		const main = page.getByRole('main');
		await expect(main.getByRole('heading', { level: 2 })).toHaveText('Who made this website?');
		await expect(main.locator('p')).toHaveText([
			'How to reach TITFUL.',
			'T. Zack Crawford made this website. Crawford is based in Arizona, has a graduate degree in chemistry, and works in the data industry.',
			"The site comes from dissatisfaction with current political discourse and with what gets emphasized in policy, debates, and online discussion. The culture wars don't help, and they distract from the issues that matter to people. Liberal politicians push economic policy that is well-intentioned but underbaked and generally poor. Conservatives push policy aimed at problems that matter little by comparison. The hope is to push the Overton window toward policy that could actually help, and TITFUL includes some points that don't get enough attention."
		]);
	});

	for (const width of [320, 1280]) {
		test(`scales the photo to the column at ${width}px`, async ({ page }) => {
			await page.setViewportSize({ width, height: 900 });
			await page.goto('/contact');
			const photo = page.getByRole('img', {
				name: 'T. Zack Crawford holding a marker at a whiteboard covered in equations'
			});
			await expect(photo).toHaveAttribute('width', '2048');
			await expect(photo).toHaveAttribute('height', '1365');
			expect(await photo.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth)).toBe(2048);
			const box = (await photo.boundingBox())!;
			const column = (await page.locator('main .article-copy').last().boundingBox())!;
			expect(box.width).toBeCloseTo(column.width, 0);
			expect(box.height).toBeCloseTo((column.width * 1365) / 2048, 0);
		});
	}
});

test('the home page says how to pursue TITFUL', async ({ page }) => {
	await openRoute(page, '/');
	const section = page.locator('#how-to-pursue');
	await expect(section.getByRole('heading', { level: 2 })).toHaveText('How to pursue it');
	await expect(section.locator('p')).toHaveText([
		"Be the constituent they can't ignore.",
		'Call your representatives, email them, and show up where they meet the public. Do it civilly, and do it again. One message is easy to set aside. A constituent who keeps coming back is much harder to ignore.',
		"Name the policy. “Fix the economy” asks for nothing, but support for one of TITFUL's six policies is something a representative can give or refuse.",
		'Then vote for the candidates who back them.',
		'Find the people who represent you, at the federal, state, and local levels, on USAGov.'
	]);
	await expect(section.getByRole('link', { name: 'USAGov', exact: true })).toHaveAttribute(
		'href',
		'https://www.usa.gov/elected-officials'
	);
});

// Not every platform has an account today, so the others are added in the test page only.
for (const route of ['/', '/contact']) {
	test(`the footer of ${route} wraps at 320px with every platform enabled`, async ({ page }) => {
		await page.setViewportSize({ width: 320, height: 800 });
		await openRoute(page, route);
		const list = footer(page).getByRole('list');
		expect(await sideways(page), 'sideways scroll today').toBeLessThanOrEqual(0);

		await list.evaluate(
			(ul, names) => {
				const item = ul.querySelector('svg')!.closest('li')!;
				for (const name of names) {
					const copy = item.cloneNode(true) as HTMLElement;
					copy.querySelector('a')!.setAttribute('aria-label', name);
					ul.append(copy);
				}
			},
			withoutAccount.map((contact) => contact.name)
		);
		await expect(list.locator('a:has(svg)')).toHaveCount(platforms.length);
		expect(await sideways(page), 'sideways scroll with every icon').toBeLessThanOrEqual(0);

		const boxes = [];
		for (const link of await footer(page).getByRole('link').all()) boxes.push((await link.boundingBox())!);
		for (const [i, box] of boxes.entries()) {
			expect(box.x, 'on the screen').toBeGreaterThanOrEqual(0);
			expect(box.x + box.width, 'on the screen').toBeLessThanOrEqual(320);
			for (const other of boxes.slice(i + 1)) {
				const apart =
					box.x + box.width <= other.x + 0.5 ||
					other.x + other.width <= box.x + 0.5 ||
					box.y + box.height <= other.y + 0.5 ||
					other.y + other.height <= box.y + 0.5;
				expect(apart, 'no two footer links overlap').toBe(true);
			}
		}
		const icons = await list.locator('a:has(svg)').evaluateAll((links) => links.map((l) => l.getBoundingClientRect().top));
		expect(new Set(icons.map(Math.round)).size, 'rows of icons').toBeGreaterThan(1);
	});
}

// The list is a prop, so made-up entries can be rendered without adding them to the site. Vite loads the
// component and svelte/server, as in cite-render.spec.ts.
test.describe('an entry in the list', () => {
	test.describe.configure({ mode: 'serial' });

	let vite: ViteDevServer;
	let render: typeof import('svelte/server').render;
	let ContactLinks: typeof import('../src/lib/components/ui-custom/ContactLinks.svelte').default;

	test.beforeAll(async () => {
		vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
		({ render } = await vite.ssrLoadModule('svelte/server'));
		({ default: ContactLinks } = await vite.ssrLoadModule('/src/lib/components/ui-custom/ContactLinks.svelte'));
	});

	test.afterAll(async () => {
		await vite?.close();
	});

	const madeUp = (address: string): Contact => ({ name: 'Made-up', address, icon: 'M0 0h24v24H0z' });
	// Rendered HTML without Svelte's hydration markers.
	const html = (list: Contact[], named: boolean) =>
		render(ContactLinks, { props: { list, named } }).body.replace(/<!--[^]*?-->/g, '');

	test('with an address, is an icon link named for the platform', async ({ page }) => {
		await page.setContent(html([madeUp('https://example.invalid/titful')], false));
		const link = page.getByRole('link', { name: 'Made-up', exact: true });
		await expect(link).toHaveAttribute('href', 'https://example.invalid/titful');
		await expect(link.locator('svg[aria-hidden="true"] path')).toHaveAttribute('d', 'M0 0h24v24H0z');
		await expect(link).toHaveText('');
	});

	for (const named of [false, true]) {
		test(`with no address, renders nothing ${named ? 'on the Contact page' : 'in the footer'}`, () => {
			const body = html([madeUp('')], named);
			expect(body).not.toContain('<li');
			expect(body).not.toContain('Made-up');
			expect(body).not.toContain('M0 0h24v24H0z');
		});
	}
});
