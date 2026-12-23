import { test, expect, type Page } from '@playwright/test';
import { articles, type Article } from '../src/lib/articles';
import { openRoute } from './routes';

// CAP-9: every article is plain HTML on its own route. The browser has JavaScript off, so
// what passes here is what a reader, a crawler or a link preview gets.
test.use({ javaScriptEnabled: false });

const squash = (text: string | null) => (text ?? '').replace(/\s+/g, ' ').trim();
const slugOf = (article: Article) => article.path.split('/').pop()!;

// Where the same article sits on the home page: the Background's collapsible, or a pillar's <section>.
const onHomePage = (page: Page, article: Article) =>
	article.path === 'background'
		? page.locator('[data-slot="collapsible-content"] .article-copy')
		: page.locator(`section[id="${slugOf(article)}"]`);

// Empty now that every article is written. An article added before its text goes here until the story that
// writes it: from then on its route must show text.
const notWrittenYet: string[] = [];

// Written pillars whose home-page accordion shows a summary (pillars/summaries/) instead of the article.
// Add a pillar here in the story that writes its article and summary.
const summarizedOnHomePage = [
	'pillars/transparency-rules',
	'pillars/ip-abolition',
	'pillars/trust-busting',
	'pillars/full-reserve-banking',
	'pillars/universal-basic-income',
	'pillars/laissez-faire-bargaining'
];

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

		test('matches the home page: the same text, or a shorter summary that links here', async ({ page }) => {
			await page.goto('/');
			const home = onHomePage(page, article);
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

			if (summarizedOnHomePage.includes(article.path)) {
				expect(linked, `link to ${route} in the summary`).toContain(route);
				expect(homeText.length, 'summary shorter than the article').toBeLessThan(routeText.length);
				const references = await page.locator('li[id^="ref-"] a[href^="http"]').evaluateAll(hrefsOf);
				for (const href of homeSources) expect(references, `source of the summary in References on ${route}`).toContain(href);
			} else {
				expect(routeText).toBe(homeText);
			}
		});

		test('the home page has a one-click button to the article once it is written', async ({ page }) => {
			await page.goto('/');
			const button = page.locator('#what-is').getByRole('link', { name: `Read article: ${article.title}`, exact: true });
			if (notWrittenYet.includes(article.path)) {
				await expect(button).toHaveCount(0);
				return;
			}
			// Everything is closed: nothing has to be opened first.
			await button.click();
			await expect(page).toHaveURL(new RegExp(`${route}$`));
			await expect(page.getByRole('heading', { level: 1 })).toHaveText(article.title);
		});

		if (summarizedOnHomePage.includes(article.path)) {
			test.describe('with JavaScript on', () => {
				test.use({ javaScriptEnabled: true });

				test('the summary link opens the article', async ({ page }) => {
					await openRoute(page, '/');
					await page.locator('#what-is').getByRole('button', { name: article.title, exact: true }).click();
					await page
						.locator(`section[id="${slugOf(article)}"]`)
						.getByRole('link', { name: 'Read the full article' })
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
			// The article's cross-links, and those in its summary on the home page.
			const paths = new Set<string>();
			for (const [path, copy] of [
				[route, page.locator('[data-testid="article"] .article-copy')],
				['/', onHomePage(page, article)]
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

		test('the header reaches the home page sections', async ({ page }) => {
			await page.goto(route);
			const header = page.getByRole('navigation', { name: 'Main navigation' });
			await header.getByRole('link', { name: 'FAQs' }).click();
			await expect(page).toHaveURL(/\/#faqs$/);
			await expect(page.locator('#faqs')).toBeInViewport();

			await page.goto(route);
			await header.getByRole('link', { name: 'What is TITFUL' }).click();
			await expect(page).toHaveURL(/\/#what-is$/);
			await expect(page.locator('#what-is')).toBeInViewport();
		});
	});
}

// The registry's titles and the Background's description are copied from the home page until the
// home-page story makes it read the registry. This keeps the two from drifting apart.
test('the registry names match the home page', async ({ page }) => {
	await page.goto('/');
	const pillars = articles.filter((article) => article.path.startsWith('pillars/'));
	const triggers = await page.locator('#what-is [data-slot="accordion-trigger"]').allTextContents();
	expect(triggers.map(squash)).toEqual(pillars.map((article) => article.title));
	const background = articles.find((article) => article.path === 'background')!;
	expect(squash(await page.locator('#what-is').textContent())).toContain(background.description);
});

test.describe('paths that are not articles', () => {
	for (const path of ['/nonsense', '/pillars', '/pillars/nonsense', '/background/extra']) {
		test(`${path} is a 404`, async ({ page }) => {
			const response = await page.goto(path);
			expect(response?.status()).toBe(404);
		});
	}
});
