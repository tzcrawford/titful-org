import { test, expect, type Locator, type Page } from '@playwright/test';
import { backgrounds, contrast, rgbaOf, show, type Rgba } from './colors';
import { allControls, labelOf, openForMeasuring } from './controls';
import { colorFunction, drawnShadows } from './css';
import { routes } from '../routes';

// CAP-11, report only: these tests tell Zack whether keyboard focus is visible with the
// current style. They run through `npm run test:controls`, not `npm run verify`.

const MIN_FOCUS_CONTRAST = 3; // WCAG 1.4.11, non-text contrast
const MAX_TABS = 400; // well past the longest article, which has 162 controls

const stylesWeCompare = [
	'outlineStyle',
	'outlineWidth',
	'outlineColor',
	'boxShadow',
	'borderTopColor',
	'borderTopWidth',
	'backgroundColor',
	'color',
	'textDecorationLine',
	'textDecorationColor'
] as const;
type Snapshot = Record<(typeof stylesWeCompare)[number], string>;

const snapshot = (control: Locator): Promise<Snapshot> =>
	control.evaluate((el, props) => {
		const style = getComputedStyle(el) as unknown as Record<string, string>;
		return Object.fromEntries(props.map((p) => [p, style[p]])) as Snapshot;
	}, stylesWeCompare);

type Evidence = { ratio: number; note: string };

// What focus changed on a control, each change with the contrast it gives. An outline or
// shadow is judged against the surroundings; a change of the control's own paint, against
// how the control looked before focus (the WCAG focus-appearance reading).
async function focusEvidence(
	page: Page,
	before: Snapshot,
	after: Snapshot,
	{ surroundings, own }: { surroundings: Rgba; own: Rgba }
): Promise<Evidence[]> {
	const evidence: Evidence[] = [];

	const outlineChanged =
		after.outlineStyle !== before.outlineStyle ||
		after.outlineWidth !== before.outlineWidth ||
		after.outlineColor !== before.outlineColor;
	if (outlineChanged && after.outlineStyle !== 'none' && parseFloat(after.outlineWidth) > 0) {
		const [color] = await rgbaOf(page, [after.outlineColor]);
		evidence.push({ ratio: contrast(color, surroundings, surroundings), note: `outline ${after.outlineWidth} ${show(color)}` });
	}

	// Only shadows that focus added, so a decorative shadow that was always there isn't credited.
	const wasThere = drawnShadows(before.boxShadow);
	for (const shadow of drawnShadows(after.boxShadow).filter((s) => !wasThere.includes(s))) {
		const css = shadow.match(colorFunction)?.[0];
		if (!css) continue;
		const [color] = await rgbaOf(page, [css]);
		if (color[3] === 0) continue;
		evidence.push({ ratio: contrast(color, surroundings, surroundings), note: `shadow ${show(color)}` });
	}

	const paint = ['backgroundColor', 'color'] as const;
	// A border that has no width (or no style) paints nothing, whatever its color.
	const borderPaints = parseFloat(after.borderTopWidth) > 0;
	for (const prop of borderPaints ? [...paint, 'borderTopColor' as const] : paint) {
		if (after[prop] === before[prop]) continue;
		const [now, was] = await rgbaOf(page, [after[prop], before[prop]]);
		evidence.push({ ratio: contrast(now, was, own), note: `${prop} ${show(was)} to ${show(now)}` });
	}

	if (after.textDecorationLine !== before.textDecorationLine && after.textDecorationLine.includes('underline')) {
		const [line] = await rgbaOf(page, [after.textDecorationColor]);
		evidence.push({ ratio: contrast(line, own, own), note: `underline added ${show(line)}` });
	}

	return evidence;
}

for (const route of routes) {
	test(`${route}: keyboard focus is visible on every control`, async ({ page }) => {
		await openForMeasuring(page, route);
		const total = await allControls(page).count();
		test.setTimeout(30_000 + total * 1_000);

		// Tab through the page, marking each stop so it can be found again and a wrap-around noticed.
		const stops: { label: string; control: Locator; focused: Snapshot }[] = [];
		const seen = new Set<string>();
		let ended = false;
		for (let i = 0; i < MAX_TABS && !ended; i++) {
			await page.keyboard.press('Tab');
			const active = page.locator(':focus');
			const tag = (await active.count()) === 1 ? await active.evaluate((el) => el.tagName) : 'BODY';
			const key =
				tag === 'BODY' || tag === 'HTML'
					? null
					: await active.evaluate((el) => {
							if (!el.hasAttribute('data-focus-walk')) el.setAttribute('data-focus-walk', String(Math.random()));
							return el.getAttribute('data-focus-walk')!;
						});
			if (key === null || seen.has(key)) ended = true;
			else {
				seen.add(key);
				const control = page.locator(`[data-focus-walk="${key}"]`);
				stops.push({ label: await labelOf(control), control, focused: await snapshot(control) });
			}
		}
		expect(ended, `the Tab walk hit ${MAX_TABS} stops without finishing, so later controls weren't checked`).toBe(true);

		expect.soft(stops.length, `${route}: Tab reached ${stops.length} of ${total} controls; the rest can't be focused from the keyboard`).toBeGreaterThanOrEqual(total);

		// Blur, then read each control unfocused to see what focus changed.
		await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
		for (const { label, control, focused } of stops) {
			const unfocused = await snapshot(control);
			const bg = await backgrounds(page, control);
			const evidence = await focusEvidence(page, unfocused, focused, bg);
			const best = Math.max(0, ...evidence.map((e) => e.ratio));
			expect.soft(
				best,
				`${route} ${label}: no focus indicator with ${MIN_FOCUS_CONTRAST}:1 contrast (best ${best.toFixed(2)}:1; seen: ${evidence.map((e) => e.note).join('; ') || 'nothing changes on focus'}; surroundings ${show(bg.surroundings)})`
			).toBeGreaterThanOrEqual(MIN_FOCUS_CONTRAST);
		}
	});
}
