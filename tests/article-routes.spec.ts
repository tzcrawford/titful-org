import { test, expect, type Page } from '@playwright/test';
import { articles, doesntInclude, type Article } from '../src/lib/articles';
import { openRoute } from './routes';

// CAP-9: every article is plain HTML on its own route. The browser has JavaScript off, so
// what passes here is what a reader, a crawler or a link preview gets.
test.use({ javaScriptEnabled: false });

const squash = (text: string | null) => (text ?? '').replace(/\s+/g, ' ').trim();
const slugOf = (article: Article) => article.path.split('/').pop()!;

// Where the article is listed: the <section> of the short Background, a pillar or a left-out topic.
const onListingPage = (page: Page, article: Article) => page.locator(`section[id="${slugOf(article)}"]`);

// Empty now that every article is written. An article added before its text goes here until the story that
// writes it: from then on its route must show text.
const notWrittenYet: string[] = [];

// Articles the home page summarizes instead of showing in full: the Background (BackgroundSummary.svelte), and
// each written pillar in its accordion row (pillars/summaries/). Add a pillar here in the story that writes
// its article and summary.
const summarizedOnHomePage = [
	'background',
	'pillars/transparency-rules',
	'pillars/ip-abolition',
	'pillars/trust-busting',
	'pillars/full-reserve-banking',
	'pillars/universal-basic-income',
	'pillars/laissez-faire-bargaining'
];

// The topics on /what-titful-doesnt-include. That page, not the home page, has their accordion and summaries.
const isTopic = (article: Article) => article.path.startsWith(`${doesntInclude.path}/`);
const listedAt = (article: Article) =>
	isTopic(article) ? { path: `/${doesntInclude.path}`, scope: '#left-out' } : { path: '/', scope: '#what-is' };
const isSummarized = (article: Article) => isTopic(article) || summarizedOnHomePage.includes(article.path);
// The short Background is always visible: it has no accordion row, so no trigger and no "Read article" button.
const alwaysVisible = (article: Article) => article.path === 'background';

for (const article of articles) {
	const route = `/${article.path}`;
	const fullTitle = `${article.title} – TITFUL.org`;

	test.describe(route, () => {
		test('is a plain HTML page with its own title and link preview', async ({ page, request }) => {
			const response = await page.goto(route);
			expect(response?.status()).toBe(200);
			await expect(page).toHaveTitle(fullTitle);

			const meta = (selector: string, content: string) =>
				expect(page.locator(`head meta[${selector}]`), `${selector} on ${route}`).toHaveAttribute('content', content);
			await meta('name="description"', article.description);
			await meta('property="og:title"', fullTitle);
			await meta('property="og:description"', article.description);
			await meta('property="og:type"', 'article');
			await meta('property="og:site_name"', 'TITFUL.org');
			expect(article.description, 'one-line description').not.toMatch(/\n/);
			expect(article.description.length, 'description').toBeGreaterThan(20);
			// No image, by decision.
			await expect(page.locator('head meta[property="og:image"], head meta[name="twitter:image"]')).toHaveCount(0);

			await expect(page.getByRole('heading', { level: 1 })).toHaveText(article.title);
			await expect(page.getByRole('banner')).toBeVisible();
			await expect(page.getByRole('contentinfo')).toBeVisible();

			// The served HTML itself ships no script.
			const html = await (await request.get(route)).text();
			expect(html, `<script> in the HTML of ${route}`).not.toMatch(/<script/i);
		});

		test('matches the page that lists it: the same text, or a shorter summary that links here', async ({ page }) => {
			await page.goto(listedAt(article).path);
			const home = onListingPage(page, article);
			await expect(home, 'the article or its summary on the home page').toHaveCount(1);
			const homeText = squash(await home.textContent());
			// Compare resolved paths: server rendering writes internal links relative to the page.
			const linked = await home
				.locator('a[href]')
				.evaluateAll((links) => links.map((link) => new URL((link as HTMLAnchorElement).href).pathname));
			const hrefsOf = (links: Element[]) => links.map((link) => (link as HTMLAnchorElement).href);
			const homeSources = await home.locator('a[href^="http"]').evaluateAll(hrefsOf);

			await page.goto(route);
			const routeText = squash(await page.locator('[data-testid="article"] .article-copy').textContent());
			if (!notWrittenYet.includes(article.path)) expect(routeText.length, `text of ${route}`).toBeGreaterThan(200);

			if (isSummarized(article)) {
				expect(linked, `link to ${route} in the summary`).toContain(route);
				expect(homeText.length, 'summary shorter than the article').toBeLessThan(routeText.length);
				const references = await page.locator('li[id^="ref-"] a[href^="http"]').evaluateAll(hrefsOf);
				for (const href of homeSources) expect(references, `source of the summary in References on ${route}`).toContain(href);
			} else {
				expect(routeText).toBe(homeText);
			}
		});

		test('the page that lists it has a one-click button to the article once it is written', async ({ page }) => {
			const { path, scope } = listedAt(article);
			await page.goto(path);
			const button = alwaysVisible(article)
				? onListingPage(page, article).getByRole('link', { name: `Read the full article: ${article.title}`, exact: true })
				: page.locator(scope).getByRole('link', { name: `Read article: ${article.title}`, exact: true });
			if (notWrittenYet.includes(article.path)) {
				await expect(button).toHaveCount(0);
				return;
			}
			// Everything is closed: nothing has to be opened first.
			await button.click();
			await expect(page).toHaveURL(new RegExp(`${route}$`));
			await expect(page.getByRole('heading', { level: 1 })).toHaveText(article.title);
		});

		if (isSummarized(article)) {
			test.describe('with JavaScript on', () => {
				test.use({ javaScriptEnabled: true });

				test('the summary link opens the article', async ({ page }) => {
					const { path, scope } = listedAt(article);
					await openRoute(page, path);
					if (!alwaysVisible(article)) {
						await page.locator(scope).getByRole('button', { name: article.title, exact: true }).click();
					}
					await page
						.locator(`section[id="${slugOf(article)}"]`)
						.getByRole('link', { name: article.inProgress ? 'Read the short version' : 'Read the full article' })
						.click();
					await expect(page).toHaveURL(new RegExp(`${route}$`));
					await expect(page.getByRole('heading', { level: 1 })).toHaveText(article.title);
				});
			});
		}

		test('every section link points at something that exists', async ({ page }) => {
			await page.goto(route);
			const hrefs = await page
				.locator('a[href*="#"]')
				.evaluateAll((links) => links.map((link) => (link as HTMLAnchorElement).href));
			const here = new URL(page.url());
			const internal = [...new Set(hrefs)].map((href) => new URL(href)).filter((url) => url.origin === here.origin);
			expect(internal.length, 'section links on the page').toBeGreaterThan(0);

			for (const url of internal) {
				const id = decodeURIComponent(url.hash.slice(1));
				expect(id, `empty fragment in ${url.href}`).not.toBe('');
				await page.goto(url.pathname);
				await expect(page.locator(`[id="${id}"]`), `${url.pathname}#${id} from ${route}`).toHaveCount(1);
			}

			// A pillar's article also has its own section.
			if (article.path.startsWith('pillars/')) {
				await page.goto(`${route}#${slugOf(article)}`);
				await expect(page.locator(`section[id="${slugOf(article)}"]`)).toHaveCount(1);
			}
		});

		test('every link to another page of the site opens', async ({ page, request }) => {
			// The article's cross-links, and those in its summary on the page that lists it.
			const paths = new Set<string>();
			for (const [path, copy] of [
				[route, page.locator('[data-testid="article"] .article-copy')],
				[listedAt(article).path, onListingPage(page, article)]
			] as const) {
				await page.goto(path);
				const { origin } = new URL(page.url());
				const hrefs = await copy
					.locator('a[href]')
					.evaluateAll((links) => links.map((link) => (link as HTMLAnchorElement).href));
				for (const url of hrefs.map((href) => new URL(href))) if (url.origin === origin) paths.add(url.pathname);
			}
			for (const path of paths) {
				expect((await request.get(path)).status(), `${path}, linked from ${route} or its summary`).toBe(200);
			}
		});

		test('says it is still being written only while it is a stub', async ({ page }) => {
			await page.goto(route);
			await expect(page.getByTestId('in-progress')).toHaveCount(article.inProgress ? 1 : 0);
			if (!isTopic(article)) return;
			await page.goto(listedAt(article).path);
			await expect(onListingPage(page, article).getByText('still working on this article')).toHaveCount(
				article.inProgress ? 1 : 0
			);
		});

		test('the header reaches the home page sections and the page of left-out topics', async ({ page }) => {
			await page.goto(route);
			const header = page.getByRole('navigation', { name: 'Main navigation' });
			await header.getByRole('link', { name: 'FAQs' }).click();
			await expect(page).toHaveURL(/\/#faqs$/);
			await expect(page.locator('#faqs')).toBeInViewport();

			await page.goto(route);
			await header.getByRole('link', { name: 'What is TITFUL' }).click();
			await expect(page).toHaveURL(/\/#what-is$/);
			await expect(page.locator('#what-is')).toBeInViewport();

			await page.goto(route);
			await header.getByRole('link', { name: doesntInclude.title, exact: true }).click();
			await expect(page).toHaveURL(new RegExp(`/${doesntInclude.path}$`));
			await expect(page.getByRole('heading', { level: 1 })).toHaveText(doesntInclude.title);
		});
	});
}

// The home page reads the Background's title and description from the registry, but the pillar titles are
// written in both places. This keeps the two from drifting apart.
test('the registry names match the home page', async ({ page }) => {
	await page.goto('/');
	const pillars = articles.filter((article) => article.path.startsWith('pillars/'));
	const triggers = await page.locator('#what-is [data-slot="accordion-trigger"]').allTextContents();
	expect(triggers.map(squash)).toEqual(pillars.map((article) => article.title));
	const background = articles.find((article) => article.path === 'background')!;
	expect(squash(await page.locator('#what-is').textContent())).toContain(background.description);
	await expect(page.locator('#what-is').getByRole('heading', { level: 3, name: background.title, exact: true })).toHaveCount(1);
});

for (const javaScriptEnabled of [false, true]) {
	test.describe(`with JavaScript ${javaScriptEnabled ? 'on' : 'off'}`, () => {
		test.use({ javaScriptEnabled });

		test('the home page says what TITFUL is for with nothing opened', async ({ page }) => {
			await openRoute(page, '/');
			await expect(page.locator('#site-title')).toContainText(
				'Six policies for fair play: the same rules for everyone, with no special protection for the wealthy.'
			);
			const background = page.locator('section[id="background"]');
			// Inside .article-copy, which keeps the source links apart from the blue page links.
			const paragraphs = page.locator('section[id="background"] .article-copy').locator('p');
			// Four paragraphs and the button.
			await expect(paragraphs).toHaveCount(5);
			for (const paragraph of await paragraphs.all()) await expect(paragraph).toBeVisible();
			expect(await background.locator('a[href^="http"]').count(), 'inline source links').toBeGreaterThan(0);
			// It comes before the pillars.
			const end = await background.evaluate((el) => el.getBoundingClientRect().bottom);
			const firstPillar = page.locator('#what-is [data-slot="accordion-trigger"]').first();
			expect(await firstPillar.evaluate((el) => el.getBoundingClientRect().top)).toBeGreaterThanOrEqual(end);
		});
	});
}

test('the page of left-out topics lists every topic, in registry order, and the home page links to it', async ({ page }) => {
	const fullTitle = `${doesntInclude.title} – TITFUL.org`;
	await page.goto('/');
	const section = page.locator('#doesnt-include');
	expect(squash(await section.textContent())).toContain(doesntInclude.description);
	await section.getByRole('link', { name: `Read article: ${doesntInclude.title}`, exact: true }).click();
	await expect(page).toHaveURL(new RegExp(`/${doesntInclude.path}$`));
	await expect(page).toHaveTitle(fullTitle);
	await expect(page.getByRole('heading', { level: 1 })).toHaveText(doesntInclude.title);
	for (const [selector, content] of [
		['name="description"', doesntInclude.description],
		['property="og:title"', fullTitle],
		['property="og:description"', doesntInclude.description]
	]) {
		await expect(page.locator(`head meta[${selector}]`)).toHaveAttribute('content', content);
	}
	const triggers = await page.locator('#left-out [data-slot="accordion-trigger"]').allTextContents();
	expect(triggers.map(squash)).toEqual(articles.filter(isTopic).map((article) => article.title));
});

test('a link to #minimum-wage scrolls to that section, below the sticky header', async ({ page }) => {
	await page.goto('/what-titful-doesnt-include/minimum-wage#minimum-wage');
	// The site scrolls smoothly: wait until the scroll has settled before measuring.
	await expect
		.poll(async () => {
			const before = await page.evaluate(() => scrollY);
			await page.waitForTimeout(150);
			return (await page.evaluate(() => scrollY)) === before && before > 0;
		})
		.toBe(true);
	expect(await page.evaluate(() => scrollY)).toBeGreaterThan(0);
	const header = (await page.locator('header').first().boundingBox())!;
	const section = (await page.locator('section[id="minimum-wage"]').boundingBox())!;
	expect(section.y, 'the section starts under the header').toBeGreaterThanOrEqual(header.y + header.height);
});

test.describe('paths that are not articles', () => {
	for (const path of ['/nonsense', '/pillars', '/pillars/nonsense', '/what-titful-doesnt-include/nonsense', '/background/extra']) {
		test(`${path} is a 404`, async ({ page }) => {
			const response = await page.goto(path);
			expect(response?.status()).toBe(404);
		});
	}
});
