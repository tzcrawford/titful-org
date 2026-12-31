<!-- A whole post on its own route (CAP-22): heading, date, body, and References, then the way to every post. -->
<script lang="ts">
    import type { Component } from 'svelte';
    import { resolve } from '$app/paths';
    import { CitationList, setCitations } from '$lib/citations';
    import { formatDate, type Post } from '$lib/posts';
    import ArticleButton from '$lib/components/ui-custom/ArticleButton.svelte';
    import References from '$lib/components/ui-custom/References.svelte';

    let { post, components }: { post: Post; components: Record<string, Component> } = $props();

    const Body = $derived(components[post.path]);

    // As on an article route (CAP-16): the body's Cite components number their sources into this list, then
    // References lists them. One list per post: the route keys this component on the post.
    setCitations(new CitationList());
</script>

<article data-testid="post">
    <h1 class="text-balance">{post.title}</h1>
    <div class="article-copy mt-6 max-w-3xl">
        <p class="text-sm text-muted-foreground"><time datetime={post.date}>{formatDate(post.date)}</time></p>
        <Body />
        <References />
        <p><ArticleButton href={resolve('/blog')}>All posts</ArticleButton></p>
    </div>
</article>
