import type { Page } from '@playwright/test';

// Every public route of the site. Story 7 adds the article routes here, and each
// route then gets the marker, asset and narrow-screen checks for free.
export const routes: string[] = ['/'];

// Unfinished-copy markers (see CLAUDE.md). None may reach a served page.
export const markers = ['???', '<++>', 'Answer in progress'];

// Opens a route and waits until the page has hydrated, so clicks reach handlers.
export async function openRoute(page: Page, route: string) {
	await page.goto(route, { waitUntil: 'networkidle' });
}
