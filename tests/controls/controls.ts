import type { Locator, Page } from '@playwright/test';
import { openRoute } from '../routes';

// Every control visible on the current page, found by selector so that new visible controls
// and routes are covered without edits. The header menu's links are left out: they're hidden
// until the menu opens. tests/emblem-and-colors.spec.ts checks them.
export const allControls = (page: Page) => page.locator('a[href]:visible, button:visible:not(:disabled)');

export async function labelOf(control: Locator): Promise<string> {
	return control.evaluate((el) => {
		const text = (el.getAttribute('aria-label') || (el as HTMLElement).innerText || '').trim().replace(/\s+/g, ' ');
		const tag = el.tagName.toLowerCase();
		return `${tag} "${text.slice(0, 50) || el.getAttribute('href') || '(no label)'}"`;
	});
}

// Open a route for measuring. Controls animate their colors (`transition-all`), so a reading
// taken right after a focus or press would catch a half-way color. Switching transitions
// off in the test page doesn't change any final style, only when it is reached.
export async function openForMeasuring(page: Page, route: string) {
	await openRoute(page, route);
	await page.addStyleTag({ content: '*, *::before, *::after { transition: none !important; animation: none !important; }' });
}
