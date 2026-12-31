<!-- A whole article on its own route: heading, the notice on a stub, body, and References (CAP-16). -->
<script lang="ts">
    import type { Article } from '$lib/articles';
    import { articleComponents } from '$lib/article-components';
    import { CitationList, setCitations } from '$lib/citations';
    import References from '$lib/components/ui-custom/References.svelte';

    let { article }: { article: Article } = $props();

    const Body = $derived(articleComponents[article.path]);

    // The body's Cite components number their sources into this list, then References lists them. It's made once
    // per component, so the route keys this component on the article: each article gets its own list.
    setCitations(new CitationList());
</script>

<article data-testid="article">
    <h1 class="text-balance">{article.title}</h1>
    <div class="article-copy mt-6 max-w-3xl">
        {#if article.inProgress}
            <p data-testid="in-progress" class="rounded-lg border border-gold bg-card px-4 py-3">
                <strong>We're still working on this article.</strong>
                This is a short version.
            </p>
        {/if}
        <Body />
        <References />
    </div>
</article>
