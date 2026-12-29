<script lang="ts">
    import { resolve } from '$app/paths';
    import { findArticle } from '$lib/articles';
    import ArticleAccordion from '$lib/components/ui-custom/ArticleAccordion.svelte';
    import ArticleButton from '$lib/components/ui-custom/ArticleButton.svelte';

    // The accordion on /what-titful-doesnt-include. A topic's title comes from src/lib/articles.ts, and every
    // claim in a summary is in the topic's article. A new topic needs an entry here and in both registry files.
    const summaries = [
        {
            slug: 'minimum-wage',
            summary:
                "A minimum wage aims at reducing income inequality, but the law reaches the wage and nothing else: it can't supply the job, the hours, or the money to pay for them. A universal basic income goes at the same gap more directly."
        }
    ];

    const topics = summaries.map(({ slug, summary }) => {
        const article = findArticle(`what-titful-doesnt-include/${slug}`)!;
        return {
            slug,
            summary,
            title: article.title,
            href: resolve(`/what-titful-doesnt-include/${slug}`)
        };
    });
</script>

<ArticleAccordion items={topics} name="left-out">
    {#snippet content(topic)}
        <section id={topic.slug}>
            <p>{topic.summary}</p>
            <p><ArticleButton href={topic.href}>Read the full article</ArticleButton></p>
        </section>
    {/snippet}
</ArticleAccordion>
