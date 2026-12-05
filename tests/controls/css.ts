export const colorFunction = /(?:rgba?|hsla?|oklch|oklab|lab|lch|color)\([^)]*\)/;

// The box shadows that draw something (a nonzero offset, blur or spread), split on commas
// outside parentheses.
export function drawnShadows(value: string): string[] {
	if (value === 'none') return [];
	const parts: string[] = [];
	let depth = 0;
	let start = 0;
	for (let i = 0; i < value.length; i++) {
		if (value[i] === '(') depth++;
		else if (value[i] === ')') depth--;
		else if (value[i] === ',' && depth === 0) {
			parts.push(value.slice(start, i));
			start = i + 1;
		}
	}
	parts.push(value.slice(start));
	return parts.filter((part) => {
		const lengths = part.replace(colorFunction, '').match(/-?\d*\.?\d+px/g) ?? [];
		return lengths.some((l) => parseFloat(l) !== 0);
	});
}
