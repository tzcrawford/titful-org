import { test, expect } from '@playwright/test';
import { markers, routes } from './routes';

// Reads the served HTML, so closed accordion content (present but `hidden`) counts too.
// Server rendering escapes `<`, so `<++>` arrives as `&lt;++>`: look for every spelling.
const spellings = (marker: string) => [
	marker,
	marker.replaceAll('<', '&lt;'),
	marker.replaceAll('<', '&lt;').replaceAll('>', '&gt;')
];

for (const route of routes) {
	test(`no unfinished-copy markers on ${route}`, async ({ request }) => {
		const response = await request.get(route);
		expect(response.ok()).toBe(true);
		const html = (await response.text()).toLowerCase();
		for (const marker of markers) {
			for (const spelling of spellings(marker)) {
				expect(html, `marker "${marker}" found on ${route}`).not.toContain(spelling.toLowerCase());
			}
		}
	});
}
