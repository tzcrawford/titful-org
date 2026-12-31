<script lang="ts">
    import { getCitations } from '$lib/citations';
    import { sources, type Source } from '$lib/sources';

    // The References section at the end of an article (CAP-16): every source the article cited, numbered by
    // first citation, in ACS order. Renders nothing when the article cites nothing, or outside an article route.
    // CitedArticle renders this after the body, so every `Cite` has already numbered its sources.
    const citations = getCitations();
    const entries = (citations?.ids ?? []).map((id, index) => ({
        n: index + 1,
        source: sources[id]
    }));

    // Ends a field with a period, unless it already ends with one ("Thomas, R.").
    const sentence = (text: string) => (/[.?!]$/.test(text) ? text : `${text}.`);
    // Everything after the title when the source isn't a journal: "Publisher, 2014, 254–266."
    const tail = (source: Source) =>
        [source.container, source.year, source.volume, source.pages].filter((part) => part !== undefined).join(', ');
</script>

{#if entries.length > 0}
    <!-- scroll-mt-24 keeps a linked entry clear of the sticky header, as on the home page's sections. -->
    <h4 id="references" class="scroll-mt-24">References</h4>
    <!-- Long URLs wrap instead of pushing narrow screens sideways. The number is text, not a list marker. -->
    <ol class="[overflow-wrap:anywhere]">
        {#each entries as { n, source } (n)}
            <li id="ref-{n}" class="scroll-mt-24">
                {n}.
                {#if source.authors?.length}{sentence(source.authors.join('; '))}{/if}
                {sentence(source.title)}
                {#if source.container && source.volume}
                    <!-- A journal, ACS style: Journal Year, Volume, Pages. -->
                    <i>{source.container}</i>
                    {#if source.year}<b>{source.year}</b>,{/if}
                    <i>{source.volume}</i>{#if source.pages}, {source.pages}{/if}.
                {:else if tail(source)}
                    {sentence(tail(source))}
                {/if}
                <a href={source.url}>{source.url}</a>
            </li>
        {/each}
    </ol>
{/if}
