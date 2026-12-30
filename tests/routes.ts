import type { Page } from '@playwright/test';
import { articles, doesntInclude } from '../src/lib/articles';

// Every public route of the site. Each route listed here gets the marker, asset,
// narrow-screen and control checks. The page of left-out topics and the Contact page have their own routes. Article routes come from the registry in src/lib/articles.ts,
// so a new article is covered without editing this file.
export const routes: string[] = ['/', `/${doesntInclude.path}`, '/contact', ...articles.map((article) => `/${article.path}`)];

// Unfinished-copy markers (see CLAUDE.md). None may reach a served page.
export const markers = ['???', '<++>', 'Answer in progress'];

// Opens a route and waits until the page has hydrated, so clicks reach handlers.
export async function openRoute(page: Page, route: string) {
	await page.goto(route, { waitUntil: 'networkidle' });
}
