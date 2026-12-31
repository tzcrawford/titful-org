import type { Page } from '@playwright/test';
import { articles, doesntInclude } from '../src/lib/articles';
import { posts } from '../src/lib/posts';

// Every public route of the site. Each route listed here gets the marker, asset,
// narrow-screen and control checks. The page of left-out topics, the Contact page and the Blog page have their own
// routes. Article and post routes come from the registries in src/lib/articles.ts and src/lib/posts.ts, so a new
// article or post is covered without editing this file.
export const routes: string[] = [
	'/',
	`/${doesntInclude.path}`,
	'/contact',
	'/blog',
	...articles.map((article) => `/${article.path}`),
	...posts.map((post) => `/${post.path}`)
];

// Unfinished-copy markers (see CLAUDE.md). None may reach a served page.
export const markers = ['???', '<++>', 'Answer in progress'];

// Opens a route and waits until the page has hydrated, so clicks reach handlers.
export async function openRoute(page: Page, route: string) {
	await page.goto(route, { waitUntil: 'networkidle' });
}
