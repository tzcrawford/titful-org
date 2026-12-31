<script lang="ts">
    import CitedArticle from '$lib/components/ui-custom/CitedArticle.svelte';

    let { data } = $props();

    const article = $derived(data.article);
</script>

<svelte:head>
    <title>{article.title} – TITFUL.org</title>
    <meta name="description" content={article.description} />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="TITFUL.org" />
    <meta property="og:title" content="{article.title} – TITFUL.org" />
    <meta property="og:description" content={article.description} />
</svelte:head>

<!-- Moving from one article to another in the browser reuses this page. The key makes the article again, with its own
     citation list. -->
{#key article.path}
    <CitedArticle {article} />
{/key}
