<!-- The Blog page's list: every post, newest first, with its date and summary. Each entry is a card with a button to its post. -->
<script lang="ts">
    import { resolve } from '$app/paths';
    import { formatDate, newestFirst, type Post } from '$lib/posts';
    import ArticleButton from '$lib/components/ui-custom/ArticleButton.svelte';

    let { posts }: { posts: readonly Post[] } = $props();
</script>

<div class="article-copy mt-8 max-w-3xl space-y-6">
    {#each newestFirst(posts) as { path, title, date, summary } (path)}
        <article class="rounded-lg border border-gold bg-secondary px-5 py-5 sm:px-7 sm:py-6">
            <h2 class="mt-0 mb-2 text-foreground">{title}</h2>
            <p class="mt-0 text-sm text-muted-foreground"><time datetime={date}>{formatDate(date)}</time></p>
            <p>{summary}</p>
            <ArticleButton href={resolve(`/${path}`)} aria-label="Read the full article: {title}">Read the full article</ArticleButton>
        </article>
    {/each}
</div>
