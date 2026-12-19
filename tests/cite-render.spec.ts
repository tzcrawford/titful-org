import { test, expect } from '@playwright/test';
import { createServer, type ViteDevServer } from 'vite';
import type { SourceId } from '../src/lib/sources';

// CAP-16: Cite.svelte's two modes and References.svelte, server-rendered directly (no browser, no public route).
// Embedded content has no citation list in context and links inline; an article route sets the list and gets
// superscripts and References. Vite loads the components, svelte/server and $lib/citations, so they share one
// Svelte runtime and one context key.
test.describe.configure({ mode: 'serial' });

let vite: ViteDevServer;
let render: typeof import('svelte/server').render;
let createRawSnippet: typeof import('svelte').createRawSnippet;
let Cite: typeof import('../src/lib/components/ui-custom/Cite.svelte').default;
let References: typeof import('../src/lib/components/ui-custom/References.svelte').default;
let CitationList: typeof import('../src/lib/citations').CitationList;
let citationsKey: typeof import('../src/lib/citations').citationsKey;
let sources: typeof import('../src/lib/sources').sources;

test.beforeAll(async () => {
	vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
	({ render } = await vite.ssrLoadModule('svelte/server'));
	({ createRawSnippet } = await vite.ssrLoadModule('svelte'));
	({ default: Cite } = await vite.ssrLoadModule('/src/lib/components/ui-custom/Cite.svelte'));
	({ default: References } = await vite.ssrLoadModule('/src/lib/components/ui-custom/References.svelte'));
	({ CitationList, citationsKey } = await vite.ssrLoadModule('/src/lib/citations.ts'));
	({ sources } = await vite.ssrLoadModule('/src/lib/sources.ts'));
});

test.afterAll(async () => {
	await vite?.close();
});

// Rendered HTML without Svelte's hydration markers.
const html = (body: string) => body.replace(/<!--[^]*?-->/g, '');
// Rendered text, as a reader sees it.
const text = (body: string) => html(body).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const claim = () => createRawSnippet(() => ({ render: () => 'claim' }));

test('embedded, with text: the text links to the source, with no superscript', () => {
	const { body } = render(Cite, { props: { source: 'boe-2014-money-creation', children: claim() } });
	expect(html(body)).toBe(`<a href="${sources['boe-2014-money-creation'].url}">claim</a>`);
});

test('embedded, no text: the publisher links to the source in brackets', () => {
	const { body } = render(Cite, { props: { source: 'fed-reserve-requirements' } });
	const { url, container } = sources['fed-reserve-requirements'];
	expect(html(body)).toBe(` (<a href="${url}">${container}</a>)`);
});

test('embedded, several sources: one bracketed link each', () => {
	const { body } = render(Cite, { props: { source: ['bloomberg-2018-swiss-vote', 'reuters-2018-swiss-vote'] } });
	const link = (id: SourceId) =>
		` (<a href="${sources[id].url}">${sources[id].container}</a>)`;
	expect(html(body)).toBe(link('bloomberg-2018-swiss-vote') + link('reuters-2018-swiss-vote'));
});

test('on an article route: superscripts numbered by first citation, ascending, each linked', () => {
	const list = new CitationList();
	const context = new Map([[citationsKey, list]]);
	const cite = (source: SourceId | [SourceId, ...SourceId[]]) =>
		html(render(Cite, { props: { source }, context }).body);

	expect(cite('boe-2014-money-creation')).toBe('<sup><a href="#ref-1">1</a></sup>');
	// A repeat keeps its number and adds no entry.
	expect(cite('boe-2014-money-creation')).toBe('<sup><a href="#ref-1">1</a></sup>');
	// Several sources: new ones numbered in order, all listed ascending.
	expect(cite(['bloomberg-2018-swiss-vote', 'boe-2014-money-creation', 'reuters-2018-swiss-vote'])).toBe(
		'<sup><a href="#ref-1">1</a>,<a href="#ref-2">2</a>,<a href="#ref-3">3</a></sup>'
	);
	expect(list.ids).toEqual(['boe-2014-money-creation', 'bloomberg-2018-swiss-vote', 'reuters-2018-swiss-vote']);
	// Given text, the claim stays plain text before the superscript.
	expect(html(render(Cite, { props: { source: 'reuters-2018-swiss-vote', children: claim() }, context }).body)).toBe(
		'claim<sup><a href="#ref-3">3</a></sup>'
	);
});

test('References: entry n is the source cited as n, in ACS form', () => {
	const list = new CitationList();
	list.cite(['boe-2014-money-creation']);
	list.cite(['cochrane-2014-run-free', 'favara-imbs-2015-credit-supply']);
	const body = html(render(References, { context: new Map([[citationsKey, list]]) }).body);

	expect(body).toContain('<h4 id="references" class="scroll-mt-24">References</h4>');
	const entries = [...body.matchAll(/<li id="ref-(\d+)" class="scroll-mt-24">([^]*?)<\/li>/g)];
	expect(entries.map(([, n]) => Number(n))).toEqual([1, 2, 3]);
	entries.forEach(([, n, entry]) => {
		const { url } = sources[list.ids[Number(n) - 1]];
		expect(entry, `link of entry ${n}`).toMatch(new RegExp(`<a href="${url}">${url}</a>\\s*$`));
	});

	// A source that is not a journal: Authors. Title. Year. URL
	expect(text(entries[1][2])).toBe('2. Cochrane, J. H. Toward a run-free financial system. 2014. https://www.johnhcochrane.com/s/run_free.pdf');
	// A journal: Authors. Title. Journal Year, Volume, Pages. URL, with journal and volume in italics, year in bold.
	expect(text(entries[2][2])).toBe(
		'3. Favara, G.; Imbs, J. Credit Supply and the Price of Housing. American Economic Review 2015, 105, 958–992. ' +
			'https://econpapers.repec.org/RePEc:aea:aecrev:v:105:y:2015:i:3:p:958-92'
	);
	expect(entries[2][2]).toMatch(/<i>American Economic Review<\/i>\s*<b>2015<\/b>,\s*<i>105<\/i>/);
});

test('References: nothing when nothing is cited, or outside an article route', () => {
	expect(html(render(References, { context: new Map([[citationsKey, new CitationList()]]) }).body).trim()).toBe('');
	expect(html(render(References).body).trim()).toBe('');
});
