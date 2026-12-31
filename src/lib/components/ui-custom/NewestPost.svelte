<!-- The home page's Blog section: the newest post, whole. With no citation list, its sources are inline links. -->
<script lang="ts">
    import type { Component } from 'svelte';
    import { resolve } from '$app/paths';
    import { blog, formatDate, newestFirst, type Post } from '$lib/posts';
    import SectionHeader from '$lib/components/ui-custom/SectionHeader.svelte';

    let { posts, components }: { posts: readonly Post[]; components: Record<string, Component> } = $props();

    const post = $derived(newestFirst(posts)[0]);
    const Body = $derived(components[post.path]);
</script>

<section id="blog" class="scroll-mt-24">
    <SectionHeader title={blog.title} description={blog.description} />

    <!-- The post's title is an h3 and its own headings h4 and lower, so they rank below "Blog". -->
    <article class="article-copy max-w-3xl">
        <h3><a href={resolve(`/${post.path}`)} class="[font-weight:inherit]">{post.title}</a></h3>
        <p class="text-sm text-muted-foreground"><time datetime={post.date}>{formatDate(post.date)}</time></p>
        <Body />
        <p><a href={resolve('/blog')}>All posts</a></p>
    </article>
</section>
