<script lang="ts">
    import { postComponents } from '$lib/post-components';
    import PostArticle from '$lib/components/ui-custom/PostArticle.svelte';

    let { data } = $props();

    const post = $derived(data.post);
</script>

<svelte:head>
    <title>{post.title} – TITFUL.org</title>
    <meta name="description" content={post.summary} />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="TITFUL.org" />
    <meta property="og:title" content="{post.title} – TITFUL.org" />
    <meta property="og:description" content={post.summary} />
</svelte:head>

<!-- Keyed: reached from the home page, a post renders in the browser, and this component is reused from one post to the
     next. Each post needs its own citation list. -->
{#key post.path}
    <PostArticle {post} components={postComponents} />
{/key}
