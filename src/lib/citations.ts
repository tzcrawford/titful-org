import { getContext, setContext } from 'svelte';
import type { SourceId } from './sources';

// An article's citations, numbered in the order of first citation (CAP-16). The article route makes one
// per request; server rendering runs top-down, so every `Cite` has numbered its sources before
// `References` reads the list.
export class CitationList {
	/** Cited sources in order of first citation: the source of reference n is at index n - 1. */
	readonly ids: SourceId[] = [];

	/** The reference number of a source, assigned on its first citation. */
	number(id: SourceId): number {
		const index = this.ids.indexOf(id);
		if (index !== -1) return index + 1;
		this.ids.push(id);
		return this.ids.length;
	}

	/** Registers one citation point: the numbers of its sources, each once, ascending. */
	cite(ids: readonly SourceId[]): number[] {
		return [...new Set(ids.map((id) => this.number(id)))].sort((a, b) => a - b);
	}
}

// A module key, not createContext: its getter throws when no parent set the context, and embedded
// content (the home page) has to detect exactly that. Exported for tests/cite-render.spec.ts, which
// passes it to svelte/server's render as the context.
export const citationsKey = Symbol('citations');

export function setCitations(list: CitationList): CitationList {
	return setContext(citationsKey, list);
}

/** The article route's citation list, or undefined in embedded content. */
export function getCitations(): CitationList | undefined {
	return getContext<CitationList | undefined>(citationsKey);
}
