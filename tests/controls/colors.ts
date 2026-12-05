import type { Locator, Page } from '@playwright/test';

export type Rgba = [number, number, number, number];

// Chromium reports computed colors as oklch(), color(srgb ...) and so on, so let the
// browser's own canvas turn any CSS color into 8-bit RGBA.
export async function rgbaOf(page: Page, css: string[]): Promise<Rgba[]> {
	return page.evaluate((list) => {
		const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
		return list.map((color) => {
			ctx.clearRect(0, 0, 1, 1);
			ctx.fillStyle = '#000';
			ctx.fillStyle = color;
			ctx.fillRect(0, 0, 1, 1);
			const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
			return [r, g, b, a / 255] as Rgba;
		});
	}, css);
}

const over = (top: Rgba, bottom: Rgba): Rgba => {
	const a = top[3] + bottom[3] * (1 - top[3]);
	if (a === 0) return [0, 0, 0, 0];
	const mix = (i: number) => (top[i] * top[3] + bottom[i] * bottom[3] * (1 - top[3])) / a;
	return [mix(0), mix(1), mix(2), a];
};

// The background around a control (its ancestors', composited from the root down on white)
// and the control's own paint on top of it.
export async function backgrounds(page: Page, target: Locator): Promise<{ surroundings: Rgba; own: Rgba }> {
	const layers = await target.evaluate((el) => {
		const out: string[] = [];
		for (let node: Element | null = el; node; node = node.parentElement) {
			out.push(getComputedStyle(node).backgroundColor);
		}
		return out;
	});
	const [self, ...ancestors] = await rgbaOf(page, layers);
	const surroundings = ancestors.reduceRight((below, layer) => over(layer, below), [255, 255, 255, 1] as Rgba);
	return { surroundings, own: over(self, surroundings) };
}

const channel = (v: number) => {
	const s = v / 255;
	return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};
const luminance = ([r, g, b]: Rgba) => 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);

// WCAG contrast ratio. Both colors are flattened onto `onto` first, so a translucent color is judged as seen.
export function contrast(a: Rgba, b: Rgba, onto: Rgba = [255, 255, 255, 1]): number {
	const la = luminance(over(a, onto));
	const lb = luminance(over(b, onto));
	return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

export const show = ([r, g, b, a]: Rgba) => `rgb(${Math.round(r)} ${Math.round(g)} ${Math.round(b)}${a < 1 ? ` / ${a.toFixed(2)}` : ''})`;
