<script lang="ts">
    import { articleComponents } from '$lib/article-components';
    import { CitationList, setCitations } from '$lib/citations';
    import References from '$lib/components/ui-custom/References.svelte';

    let { data } = $props();

    const article = $derived(data.article);
    const Article = $derived(articleComponents[article.path]);

    // A fresh list per request (CAP-16): the article's Cite components number their sources into it,
    // then References lists them. With csr = false this only ever runs on the server.
    setCitations(new CitationList());
</script>

<svelte:head>
    <title>{article.title} – TITFUL.org</title>
    <meta name="description" content={article.description} />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="TITFUL.org" />
    <meta property="og:title" content="{article.title} – TITFUL.org" />
    <meta property="og:description" content={article.description} />
</svelte:head>

<article data-testid="article">
    <h1 class="text-balance">{article.title}</h1>
    <div class="article-copy mt-6 max-w-3xl">
        {#if article.inProgress}
            <p data-testid="in-progress" class="rounded-lg border border-gray-400 bg-gray-50 px-4 py-3">
                <strong>We're still working on this article.</strong>
                This is a short version.
            </p>
        {/if}
        <Article />
        <References />
    </div>
</article>
