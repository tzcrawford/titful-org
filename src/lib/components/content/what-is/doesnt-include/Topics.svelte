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
        },
        {
            slug: 'gold-standard',
            summary:
                'Both would stop governments from creating money at will, which is a fair aim. But they tie the money supply to a mine or a formula rather than to the economy, and full reserve banking reaches the aim more directly.'
        },
        {
            slug: 'abolishing-the-fed',
            summary:
                "Commercial banks create most money, so closing the Fed wouldn't stop credit expansion. TITFUL changes the rule the banks work under, and opens the Fed to audits."
        },
        {
            slug: 'electoral-college',
            summary:
                "The founders intended a federal republic, with the Electoral College as a barrier against mob rule. A direct election would let the states with the most people override the smaller ones, and it wouldn't touch corruption. If large states feel they have too little say, the better explanation is that the federal government has expanded its responsibilities well beyond what the Tenth Amendment intended. Many of them could shift to each state."
        },
        {
            slug: 'term-limits',
            summary:
                'Term limits change who holds an office, not what the office can do. For the Supreme Court they would do harm, by tying seats on the Court to every presidential election.'
        },
        {
            slug: 'single-payer-health-care',
            summary:
                'Everyone should be able to get care, but single payer makes the government the one buyer and hides the price from the patient. TITFUL works on what makes care expensive, and leaves open how coverage is paid for.'
        },
        {
            slug: 'student-debt',
            summary:
                "A subsidy tied to one purchase tends to raise that purchase's price, and forgiving old loans leaves the price of the next degree where it was. A universal basic income helps people whether or not they go to college."
        }
    ];

    const topics = summaries.map(({ slug, summary }) => {
        const article = findArticle(`what-titful-doesnt-include/${slug}`)!;
        return {
            slug,
            summary,
            title: article.title,
            inProgress: article.inProgress,
            href: resolve(`/what-titful-doesnt-include/${slug}`)
        };
    });
</script>

<ArticleAccordion items={topics} name="left-out">
    {#snippet content(topic)}
        <section id={topic.slug}>
            <p>{topic.summary}</p>
            {#if topic.inProgress}
                <p><em>We're still working on this article. For now it is a short version.</em></p>
            {/if}
            <p><ArticleButton href={topic.href}>{topic.inProgress ? 'Read the short version' : 'Read the full article'}</ArticleButton></p>
        </section>
    {/snippet}
</ArticleAccordion>
