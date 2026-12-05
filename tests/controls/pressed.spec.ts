import { test, expect } from '@playwright/test';
import { backgrounds, contrast, rgbaOf, show } from './colors';
import { allControls, labelOf, openForMeasuring } from './controls';
import { routes } from '../routes';

// CAP-11, report only: do controls stay readable while pressed? Run by `npm run test:controls`.

const MIN_TEXT_CONTRAST = 4.5; // WCAG 1.4.3
const MIN_ICON_CONTRAST = 3; // WCAG 1.4.11, for a control that shows no text

for (const route of routes) {
	test(`${route}: pressed controls stay readable`, async ({ page }) => {
		await openForMeasuring(page, route);
		const count = await allControls(page).count();
		expect(count, 'no controls found').toBeGreaterThan(0);
		test.setTimeout(30_000 + count * 2_000);

		for (let i = 0; i < count; i++) {
			// A fresh page per control: some controls react to the press itself (an accordion
			// opens), which moves the page under the next control.
			await openForMeasuring(page, route);
			const control = allControls(page).nth(i);
			await control.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' })); // clear of the sticky header, without the page's smooth scrolling
			const label = await labelOf(control);
			const box = await control.boundingBox();
			if (!box) {
				expect.soft(box, `${route} ${label}: has no box to press`).not.toBeNull();
				continue;
			}

			await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
			await page.mouse.down();
			try {
				const pressed = await control.evaluate((el) => ({
					color: getComputedStyle(el).color,
					hasText: ((el as HTMLElement).innerText ?? '').trim().length > 0,
					active: el.matches(':active')
				}));
				const { own } = await backgrounds(page, control);
				const [text] = await rgbaOf(page, [pressed.color]);
				const ratio = contrast(text, own, own);
				const needed = pressed.hasText ? MIN_TEXT_CONTRAST : MIN_ICON_CONTRAST;
				expect.soft(pressed.active, `${route} ${label}: the press didn't register as :active`).toBe(true);
				expect.soft(
					ratio,
					`${route} ${label} while pressed: ${show(text)} on ${show(own)} is ${ratio.toFixed(2)}:1, needs ${needed}:1`
				).toBeGreaterThanOrEqual(needed);
			} finally {
				// Release away from the control, so pressing it doesn't activate it.
				const away = box.x < 2 && box.y < 2 ? { x: 400, y: 400 } : { x: 0, y: 0 };
				await page.mouse.move(away.x, away.y);
				await page.mouse.up();
			}
		}
	});
}
