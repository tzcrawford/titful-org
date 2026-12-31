<script lang="ts">
    import { resolve } from '$app/paths';
    import ArticleButton from '$lib/components/ui-custom/ArticleButton.svelte';
</script>

<!-- The short answer. The article, WhoCouldImplementThisArticle.svelte, takes the policies one at a time. -->
<section id="who-could-implement-this">
    <p>
        Most likely Congress.
        Most people haven't heard of TITFUL yet, so it will take a concerted push to elect representatives who back it.
        <!-- The "/" matters: .article-copy styles a link that starts with "#" as a reference. -->
        <a href="/#how-to-pursue">How to pursue it</a> says where to start.
    </p>
    <p><ArticleButton href={resolve('/who-could-implement-this')}>Read the full article</ArticleButton></p>
</section>
