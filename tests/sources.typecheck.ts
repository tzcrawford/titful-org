// Type-level checks for CAP-16, run by `npm run check` (svelte-check covers tests/ through the generated
// tsconfig). Playwright ignores this file: it isn't a .spec.ts. An unknown source id, or a citation with no
// source, must be a type error; if one stops being an error, its @ts-expect-error becomes unused and the check fails.
import type { ComponentProps } from 'svelte';
import type Cite from '../src/lib/components/ui-custom/Cite.svelte';
import type { SourceId } from '../src/lib/sources';

type CiteSource = ComponentProps<typeof Cite>['source'];

// @ts-expect-error 'nope' is not a source id.
export const unknownId: SourceId = 'nope';
// @ts-expect-error <Cite source="nope" /> is rejected.
export const unknownCite: CiteSource = 'nope';
// @ts-expect-error <Cite source={['boe-2014-money-creation', 'nope']} /> is rejected.
export const unknownInList: CiteSource = ['boe-2014-money-creation', 'nope'];
// @ts-expect-error <Cite source={[]} /> cites nothing, so it is rejected.
export const noSource: CiteSource = [];
