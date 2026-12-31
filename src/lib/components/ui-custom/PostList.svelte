<!-- The Blog page's list: every post, newest first, with its date and summary. The titles link to the posts. -->
<script lang="ts">
    import { resolve } from '$app/paths';
    import { formatDate, newestFirst, type Post } from '$lib/posts';

    let { posts }: { posts: readonly Post[] } = $props();
</script>

<!-- Inside .article-copy, which keeps a page link blue once visited. The link takes the heading's weight. -->
<div class="article-copy mt-8 max-w-3xl">
    {#each newestFirst(posts) as { path, title, date, summary } (path)}
        <article>
            <h2><a href={resolve(`/${path}`)} class="[font-weight:inherit]">{title}</a></h2>
            <p class="text-sm text-muted-foreground"><time datetime={date}>{formatDate(date)}</time></p>
            <p>{summary}</p>
        </article>
    {/each}
</div>
