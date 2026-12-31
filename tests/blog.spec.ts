import { test, expect, type Locator, type Page } from '@playwright/test';
import type { Component } from 'svelte';
import { createServer, type ViteDevServer } from 'vite';
import { rss } from '../src/lib/feed';
import { blog, formatDate, newestFirst, posts, publishedAt, type Post } from '../src/lib/posts';
import { sources } from '../src/lib/sources';
import { openRoute, routes } from './routes';

// CAP-22: the Blog page, each post's route, the newest post at the end of the home page, and the RSS feed.
// Expectations come from the registry in src/lib/posts.ts, so publishing a post needs no edit here.

const site = 'https://titful.org';
const newest = newestFirst(posts)[0];

// Made-up posts, out of date order, for what one real post can't show.
const madeUp: Post[] = [
	{ path: 'blog/older', title: 'An older post', date: '2026-02-01', summary: 'The older summary.' },
	{ path: 'blog/cited', title: 'The newest post', date: '2027-01-05', summary: 'The newest summary.' },
	{ path: 'blog/middle', title: 'A middle post', date: '2026-11-30', summary: 'The middle summary.' }
];
const madeUpOrder = ['The newest post', 'A middle post', 'An older post'];

const squash = (text: string | null) => (text ?? '').replace(/\s+/g, ' ').trim();
const pathOf = (link: Locator) => link.evaluate((el) => new URL((el as HTMLAnchorElement).href).pathname);

// Parsed by the browser's own XML parser, which reports anything that isn't well formed.
const parseFeed = (page: Page, xml: string) =>
	page.evaluate((source) => {
		const doc = new DOMParser().parseFromString(source, 'application/xml');
		const fields = (parent: Element | null, ...tags: string[]) =>
			Object.fromEntries(tags.map((tag) => [tag, parent?.querySelector(`:scope > ${tag}`)?.textContent ?? '']));
		const channel = doc.querySelector('rss > channel');
		return {
			error: doc.querySelector('parsererror')?.textContent ?? null,
			version: doc.documentElement.getAttribute('version'),
			channel: fields(channel, 'title', 'link', 'description'),
			items: [...(channel?.querySelectorAll(':scope > item') ?? [])].map((item) =>
				fields(item, 'title', 'link', 'guid', 'pubDate', 'description')
			)
		};
	}, xml);

const itemOf = ({ path, title, date, summary }: Post) => ({
	title,
	link: `${site}/${path}`,
	guid: `${site}/${path}`,
	pubDate: publishedAt(date).toUTCString(),
	description: summary
});

async function expectLinkPreview(page: Page, title: string, description: string) {
	await expect(page).toHaveTitle(title);
	for (const [selector, content] of [
		['name="description"', description],
		['property="og:type"', 'article'],
		['property="og:site_name"', 'TITFUL.org'],
		['property="og:title"', title],
		['property="og:description"', description]
	]) {
		await expect(page.locator(`head meta[${selector}]`)).toHaveAttribute('content', content);
	}
	// No image, by decision.
	await expect(page.locator('head meta[property="og:image"], head meta[name="twitter:image"]')).toHaveCount(0);
}

test('every post has its own address, a real day, and a one-line summary', () => {
	expect(new Set(posts.map((post) => post.path)).size, 'addresses used once').toBe(posts.length);
	for (const { path, title, date, summary } of posts) {
		expect(path).toMatch(/^blog\/[a-z0-9-]+$/);
		expect(title.trim(), `title of ${path}`).not.toBe('');
		expect(date, `date of ${path}`).toMatch(/^\d{4}-\d{2}-\d{2}$/);
		expect(publishedAt(date).toISOString().slice(0, 10), `a day in the calendar: ${path}`).toBe(date);
		expect(summary.trim(), `summary of ${path}`).not.toBe('');
		expect(summary).not.toContain('\n');
	}
	// Published addresses never change.
	expect(posts.map((post) => post.path)).toContain('blog/titful-org-is-up');
});

test('posts sort newest first, and dates are written out', () => {
	expect(newestFirst(madeUp).map((post) => post.title)).toEqual(madeUpOrder);
	expect(madeUp[0].title, 'the list itself is left alone').toBe('An older post');
	const sameDay = ['Listed first', 'Also that day'].map((title) => ({ ...madeUp[1], title }));
	expect(newestFirst([madeUp[0], ...sameDay]).map((post) => post.title), 'a day keeps list order').toEqual([
		'Listed first',
		'Also that day',
		'An older post'
	]);
	expect(formatDate('2026-12-30')).toBe('December 30, 2026');
	expect(formatDate('2027-01-05')).toBe('January 5, 2027');
});

test.describe('the feed', () => {
	test('is served as RSS 2.0, with every post and a link that opens', async ({ page, request }) => {
		const response = await request.get(blog.feedPath);
		expect(response.status()).toBe(200);
		expect(response.headers()['content-type']).toMatch(/^application\/rss\+xml\b/);
		const xml = await response.text();
		const feed = await parseFeed(page, xml);
		expect(feed.error).toBeNull();
		expect(feed.version).toBe('2.0');
		expect(feed.channel).toEqual({ title: 'TITFUL.org blog', link: `${site}/blog`, description: 'News from TITFUL.' });
		expect(feed.items).toEqual(newestFirst(posts).map(itemOf));
		for (const { link } of [feed.channel, ...feed.items]) {
			expect((await request.get(new URL(link).pathname)).status(), link).toBe(200);
		}
		expect(xml).not.toMatch(/Zack|Crawford/i);
	});

	test('lists posts newest first', async ({ page }) => {
		const feed = await parseFeed(page, rss(madeUp));
		expect(feed.error).toBeNull();
		expect(feed.items.map((item) => item.title)).toEqual(madeUpOrder);
		// Written out, so the time of day is pinned: noon UTC.
		expect(feed.items[0].pubDate).toBe('Tue, 05 Jan 2027 12:00:00 GMT');
	});

	test('escapes special characters', async ({ page }) => {
		const text = `Q&A: <b> isn't "bold" & </title> &amp;`;
		const post: Post = { path: 'blog/special', title: text, date: '2026-12-30', summary: `${text} ]]>` };
		const xml = rss([post]);
		for (const entity of ['&amp;', '&lt;', '&gt;', '&quot;', '&apos;']) expect(xml).toContain(entity);
		const feed = await parseFeed(page, xml);
		expect(feed.error).toBeNull();
		expect(feed.items).toEqual([itemOf(post)]);
	});
});

test.describe('with JavaScript off', () => {
	test.use({ javaScriptEnabled: false });

	// Feed readers look here from any page's address, the 404 page included.
	for (const route of [...routes, '/nonsense', '/blog/nonsense']) {
		test(`the head of ${route} points to the feed`, async ({ page }) => {
			await page.goto(route);
			const link = page.locator('head link[rel="alternate"][type="application/rss+xml"]');
			await expect(link).toHaveCount(1);
			await expect(link).toHaveAttribute('title', 'TITFUL.org blog');
			expect(await pathOf(link)).toBe('/blog/rss.xml');
		});
	}

	test('an unknown post is a 404', async ({ page }) => {
		const response = await page.goto('/blog/nonsense');
		expect(response?.status()).toBe(404);
		await expect(page.getByRole('heading', { level: 1 })).toHaveText('404');
	});

	test('the Blog page lists every post, newest first, with its date and a working link', async ({ page, request }) => {
		await page.goto('/blog');
		await expectLinkPreview(page, 'Blog – TITFUL.org', 'News from TITFUL.');
		expect(await (await request.get('/blog')).text(), 'no script').not.toMatch(/<script/i);

		const main = page.getByRole('main');
		await expect(main.getByRole('heading', { level: 1 })).toHaveText('Blog');
		await expect(main.locator('h1 + div p').first()).toHaveText('News from TITFUL.');
		expect(await pathOf(main.getByRole('link', { name: 'Follow by RSS', exact: true }))).toBe('/blog/rss.xml');

		const listed = main.locator('article');
		const ordered = newestFirst(posts);
		await expect(listed.getByRole('heading', { level: 2 })).toHaveText(ordered.map((post) => post.title));
		for (const [i, { path, title, date, summary }] of ordered.entries()) {
			const entry = listed.nth(i);
			await expect(entry.locator(`time[datetime="${date}"]`)).toHaveText(formatDate(date));
			await expect(entry.locator('p').last()).toHaveText(summary);
			// The title is only a title. The button is the entry's one link.
			await expect(entry.getByRole('link')).toHaveText('Read the full article');
			expect(await pathOf(entry.getByRole('link', { name: `Read the full article: ${title}`, exact: true }))).toBe(`/${path}`);
		}

		await listed.first().getByRole('link').click();
		await expect(page).toHaveURL(new RegExp(`/${ordered[0].path}$`));
		await expect(page.getByRole('heading', { level: 1 })).toHaveText(ordered[0].title);
	});

	for (const post of posts) {
		test(`/${post.path} is a plain HTML page with its date and a way to every post`, async ({ page, request }) => {
			const response = await page.goto(`/${post.path}`);
			expect(response?.status()).toBe(200);
			await expectLinkPreview(page, `${post.title} – TITFUL.org`, post.summary);
			expect(await (await request.get(`/${post.path}`)).text(), 'no script').not.toMatch(/<script/i);

			const article = page.getByTestId('post');
			await expect(page.getByRole('heading', { level: 1 })).toHaveText(post.title);
			await expect(article.locator(`time[datetime="${post.date}"]`)).toHaveText(formatDate(post.date));
			const all = article.getByRole('link').last();
			await expect(all).toHaveText('All posts');
			expect(await pathOf(all)).toBe('/blog');

			// The body ranks below the page's heading and, on the home page, the section's and the post's.
			await expect(article.locator('h2, h3')).toHaveCount(0);
			const slug = post.path.split('/')[1];
			const ids = await article.locator('.article-copy :is(h4, h5, h6)[id]').evaluateAll((all) => all.map((h) => h.id));
			for (const id of ids) expect(id === 'references' || id.startsWith(slug), `heading id "${id}"`).toBe(true);
		});
	}

	for (const post of posts) {
		// As citations.spec.ts and article-routes.spec.ts hold articles, except that a post need not cite anything.
		test(`/${post.path} cites with References only, and its links open`, async ({ page, request }) => {
			await page.goto(`/${post.path}`);
			const links = await page
				.getByTestId('post')
				.locator('.article-copy a[href]')
				.evaluateAll((all) =>
					(all as HTMLAnchorElement[]).map((link) => ({
						href: link.href,
						superscript: link.closest('sup') ? link.getAttribute('href')! : null,
						reference: !!link.closest('li[id^="ref-"]')
					}))
				);
			const { origin } = new URL(page.url());
			const outside = links.filter((link) => !link.reference && new URL(link.href).origin !== origin);
			expect(outside.map((link) => link.href), 'source links outside References; cite them with <Cite>').toEqual([]);

			// Numbered by first citation: each new superscript is the next number, and each number has its entry.
			const cited = new Set<string>();
			for (const { superscript } of links) {
				if (superscript === null || cited.has(superscript)) continue;
				expect(superscript, 'superscripts in order of first citation').toBe(`#ref-${cited.size + 1}`);
				cited.add(superscript);
			}
			const entries = await page.locator('li[id^="ref-"]').evaluateAll((items) => items.map((item) => `#${item.id}`));
			expect(entries, 'References entries').toEqual([...cited]);

			for (const href of new Set(links.map((link) => link.href))) {
				const url = new URL(href);
				if (url.origin !== origin) continue;
				expect((await request.get(url.pathname)).status(), href).toBe(200);
				if (!href.includes('#')) continue;
				await page.goto(url.pathname);
				await expect(page.locator(`[id="${decodeURIComponent(url.hash.slice(1))}"]`), href).toHaveCount(1);
			}
		});
	}

	test('the first post reads as approved, with its links', async ({ page }) => {
		await page.goto('/blog/titful-org-is-up');
		const article = page.getByTestId('post');
		await expect(article.getByRole('heading', { level: 1 })).toHaveText('TITFUL.org is up');
		await expect(article.locator('p')).toHaveText([
			/^\w+ \d{1,2}, \d{4}$/,
			'TITFUL.org is live. It has an article on each of the six policies: transparency rules, intellectual property abolition, trust busting, full reserve banking, universal basic income, and laissez-faire bargaining.',
			'The Background explains the problem they respond to. New posts will appear here and in the RSS feed.',
			'All posts'
		]);
		for (const [name, path] of [
			['transparency rules', '/pillars/transparency-rules'],
			['intellectual property abolition', '/pillars/ip-abolition'],
			['trust busting', '/pillars/trust-busting'],
			['full reserve banking', '/pillars/full-reserve-banking'],
			['universal basic income', '/pillars/universal-basic-income'],
			['laissez-faire bargaining', '/pillars/laissez-faire-bargaining'],
			['Background', '/background'],
			['RSS feed', '/blog/rss.xml']
		]) {
			expect(await pathOf(article.getByRole('link', { name, exact: true })), name).toBe(path);
		}
		await expect(article.getByRole('link')).toHaveCount(9);
	});
});

test.describe('the home page', () => {
	test.beforeEach(async ({ page }) => {
		await openRoute(page, '/');
	});

	test('ends with the Blog section: the newest post, whole', async ({ page }) => {
		const section = page.locator('main > div > section').last();
		await expect(section).toHaveAttribute('id', 'blog');
		await expect(section.getByRole('heading', { level: 2 })).toHaveText('Blog');
		await expect(section.getByRole('heading', { level: 2 }).locator('+ p')).toHaveText('News from TITFUL.');

		const article = section.locator('article');
		await expect(article).toHaveCount(1);
		await expect(article.getByRole('heading', { level: 3 })).toHaveText(newest.title);
		await expect(article.getByRole('heading', { level: 3 }).getByRole('link')).toHaveCount(0);
		await expect(article.locator(`time[datetime="${newest.date}"]`)).toHaveText(formatDate(newest.date));
		const all = section.getByRole('link').last();
		await expect(all).toHaveText('All posts');
		expect(await pathOf(all)).toBe('/blog');

		const shown = (await article.locator('p').allTextContents()).map(squash);
		await page.goto(`/${newest.path}`);
		const copy = page.getByTestId('post').locator('.article-copy');
		// The route's last paragraph is its "All posts" button, which the home page has below the post.
		const own = (await copy.locator('p').allTextContents()).map(squash).slice(0, -1);
		expect(shown.length, 'every paragraph of the post').toBe(own.length);
		// A post that cites differs only in how: numbers on its route, inline links here.
		if ((await copy.locator('sup').count()) === 0) expect(shown).toEqual(own);
	});

	test('repeats no id', async ({ page }) => {
		const ids = await page.locator('[id]').evaluateAll((all) => all.map((el) => el.id));
		expect(ids).toContain('blog');
		expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
	});

	test('"All posts" opens the Blog page', async ({ page }) => {
		await page.locator('#blog').getByRole('link', { name: 'All posts', exact: true }).click();
		await expect(page).toHaveURL(/\/blog$/);
		await expect(page.getByRole('heading', { level: 1 })).toHaveText('Blog');
	});

	// With JavaScript, the client router takes over links to pages. The feed isn't one: it has to come from the server.
	test('a link to the feed opens the feed', async ({ page }) => {
		// Added here, so the check outlives the newest post's own link.
		await page.locator('#blog').evaluate((section, href) => {
			section.insertAdjacentHTML('beforeend', `<a href="${href}">made-up feed link</a>`);
		}, blog.feedPath);
		const response = page.waitForResponse((r) => new URL(r.url()).pathname === blog.feedPath, { timeout: 5_000 });
		await page.getByRole('link', { name: 'made-up feed link' }).click();
		expect((await response).status()).toBe(200);
		expect((await response).headers()['content-type']).toMatch(/^application\/rss\+xml\b/);
	});
});

// The list is a prop, so made-up posts can be rendered without adding them to the site. Vite loads the
// components, the component map, and svelte/server, as in cite-render.spec.ts.
test.describe('loaded through Vite', () => {
	test.describe.configure({ mode: 'serial' });

	let vite: ViteDevServer;
	let render: typeof import('svelte/server').render;
	let PostList: typeof import('../src/lib/components/ui-custom/PostList.svelte').default;
	let PostArticle: typeof import('../src/lib/components/ui-custom/PostArticle.svelte').default;
	let NewestPost: typeof import('../src/lib/components/ui-custom/NewestPost.svelte').default;
	let components: Record<string, Component>;

	test.beforeAll(async () => {
		vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
		const load = async (path: string) => (await vite.ssrLoadModule(path)).default;
		({ render } = (await vite.ssrLoadModule('svelte/server')) as typeof import('svelte/server'));
		PostList = await load('/src/lib/components/ui-custom/PostList.svelte');
		PostArticle = await load('/src/lib/components/ui-custom/PostArticle.svelte');
		NewestPost = await load('/src/lib/components/ui-custom/NewestPost.svelte');
		const plain = await load('/tests/fixtures/PlainPost.svelte');
		components = {
			'blog/cited': await load('/tests/fixtures/CitedPost.svelte'),
			'blog/middle': plain,
			'blog/older': plain
		};
	});

	test.afterAll(async () => {
		await vite?.close();
	});

	const source = sources['boe-2014-money-creation'].url;

	// A post with no component renders an empty body without any error.
	test('every post has its component, and every component its post', async () => {
		const { postComponents } = await vite.ssrLoadModule('/src/lib/post-components.ts');
		expect(Object.keys(postComponents).sort()).toEqual(posts.map((post) => post.path).sort());
	});

	test('the list shows every post, newest first, with its date, summary, and link', async ({ page }) => {
		await page.setContent(render(PostList, { props: { posts: madeUp } }).body);
		await expect(page.getByRole('heading', { level: 2 })).toHaveText(madeUpOrder);
		await expect(page.locator('time')).toHaveText(['January 5, 2027', 'November 30, 2026', 'February 1, 2026']);
		await expect(page.locator('article p:last-of-type')).toHaveText([
			'The newest summary.',
			'The middle summary.',
			'The older summary.'
		]);
		const hrefs = await page.getByRole('link').evaluateAll((links) => links.map((link) => link.getAttribute('href')));
		expect(hrefs).toEqual(['/blog/cited', '/blog/middle', '/blog/older']);
	});

	test('the home section shows only the newest post, citing inline', async ({ page }) => {
		await page.setContent(render(NewestPost, { props: { posts: madeUp, components } }).body);
		await expect(page.getByRole('heading', { level: 2 })).toHaveText('Blog');
		await expect(page.getByRole('heading', { level: 3 })).toHaveText('The newest post');
		await expect(page.getByRole('heading', { level: 4 })).toHaveText('A made-up heading');
		await expect(page.locator('article')).toHaveCount(1);
		await expect(page.locator('time')).toHaveText('January 5, 2027');
		await expect(page.getByRole('link', { name: 'claim', exact: true })).toHaveAttribute('href', source);
		await expect(page.locator('sup, [id="references"], li[id^="ref-"]')).toHaveCount(0);
		await expect(page.getByRole('link').last()).toHaveText('All posts');
		await expect(page.locator('body')).not.toContainText('nothing to cite');
	});

	test("a post's own route cites with superscripts and References", async ({ page }) => {
		const post = newestFirst(madeUp)[0];
		await page.setContent(render(PostArticle, { props: { post, components } }).body);
		await expect(page.getByRole('heading', { level: 1 })).toHaveText('The newest post');
		await expect(page.locator('sup a')).toHaveAttribute('href', '#ref-1');
		await expect(page.locator('#references')).toHaveText('References');
		await expect(page.locator('li#ref-1 a')).toHaveAttribute('href', source);
		// The claim is text, and the only link to the source is in References.
		await expect(page.locator(`a[href="${source}"]`)).toHaveCount(1);
		await expect(page.getByRole('link').last()).toHaveText('All posts');
	});
});
