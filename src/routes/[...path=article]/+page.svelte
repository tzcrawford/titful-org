<script lang="ts">
    import { articleComponents } from '$lib/article-components';

    let { data } = $props();

    const article = $derived(data.article);
    const Article = $derived(articleComponents[article.path]);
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
        <Article />
    </div>
</article>
