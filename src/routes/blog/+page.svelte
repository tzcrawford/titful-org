<script lang="ts">
    import { blog, posts } from '$lib/posts';
    import PostList from '$lib/components/ui-custom/PostList.svelte';
</script>

<svelte:head>
    <title>{blog.title} – TITFUL.org</title>
    <meta name="description" content={blog.description} />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="TITFUL.org" />
    <meta property="og:title" content="{blog.title} – TITFUL.org" />
    <meta property="og:description" content={blog.description} />
</svelte:head>

<h1 class="text-balance">{blog.title}</h1>
<div class="article-copy mt-6 max-w-3xl">
    <p>{blog.description}</p>
    <p><a href={blog.feedPath}>Follow by RSS</a></p>
</div>
<PostList {posts} />
