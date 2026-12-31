<!-- The home page's Blog section: the newest post, whole. With no citation list, its sources are inline links. -->
<script lang="ts">
    import type { Component } from 'svelte';
    import { resolve } from '$app/paths';
    import { blog, formatDate, newestFirst, type Post } from '$lib/posts';
    import ArticleButton from '$lib/components/ui-custom/ArticleButton.svelte';
    import SectionHeader from '$lib/components/ui-custom/SectionHeader.svelte';

    let { posts, components }: { posts: readonly Post[]; components: Record<string, Component> } = $props();

    const post = $derived(newestFirst(posts)[0]);
    const Body = $derived(components[post.path]);
</script>

<section id="blog" class="scroll-mt-24">
    <SectionHeader title={blog.title} description={blog.description} />

    <!-- The post's title is an h3 and its own headings h4 and lower, so they rank below "Blog". -->
    <article class="article-copy mb-6 max-w-3xl rounded-lg border border-gold bg-secondary px-5 py-5 sm:px-7 sm:py-6">
        <h3 class="mt-0 mb-2 text-foreground">{post.title}</h3>
        <p class="mt-0 text-sm text-muted-foreground"><time datetime={post.date}>{formatDate(post.date)}</time></p>
        <Body />
    </article>
    <ArticleButton href={resolve('/blog')}>All posts</ArticleButton>
</section>
