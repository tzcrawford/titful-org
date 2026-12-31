<script lang="ts">
    import { untrack, type Snippet } from 'svelte';
    import { getCitations } from '$lib/citations';
    import { sources, type SourceId } from '$lib/sources';

    // Cites one or more sources (CAP-16). On an article route, CitedArticle sets the citation list and this
    // renders a superscript number linking to the References entry. Embedded content (the home page) has
    // no list, so it links to the source inline: the given text, or the source's publisher in brackets.
    let { source, children }: { source: SourceId | [SourceId, ...SourceId[]]; children?: Snippet } = $props();

    const ids = $derived([...new Set(Array.isArray(source) ? source : [source])]);
    const citations = getCitations();
    // Numbered once, in render order, so each source keeps the number of its first citation. Every
    // article is made anew, on the server or in the browser, so `source` never changes afterwards.
    const numbers = citations ? citations.cite(untrack(() => ids)) : [];
    // Embedded: sources shown as bracketed links (all of them, or the ones after the linked text).
    const bracketed = $derived(children ? ids.slice(1) : ids);
</script>

{#if citations}
    {@render children?.()}<sup>{#each numbers as n, i (n)}{#if i > 0},{/if}<a href="#ref-{n}">{n}</a>{/each}</sup>
{:else}
    {#if children}<a href={sources[ids[0]].url}>{@render children()}</a>{/if}{#each bracketed as id (id)}{' '}(<a href={sources[id].url}>{sources[id].container ?? sources[id].title}</a>){/each}
{/if}
