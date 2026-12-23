<script lang="ts">
    import { resolve } from '$app/paths';
    import ArticleButton from '$lib/components/ui-custom/ArticleButton.svelte';
    import * as Accordion from '$lib/components/ui/accordion/index.js';
    import TransparencyRulesSummary from '$lib/components/content/what-is/pillars/summaries/TransparencyRulesSummary.svelte';
    import IntellectualPropertyAbolitionSummary from '$lib/components/content/what-is/pillars/summaries/IntellectualPropertyAbolitionSummary.svelte';
    import TrustBustingSummary from '$lib/components/content/what-is/pillars/summaries/TrustBustingSummary.svelte';
    import FullReserveBankingSummary from '$lib/components/content/what-is/pillars/summaries/FullReserveBankingSummary.svelte';
    import UniversalBasicIncomeSummary from '$lib/components/content/what-is/pillars/summaries/UniversalBasicIncomeSummary.svelte';
    import LaissezFaireBargainingSummary from '$lib/components/content/what-is/pillars/summaries/LaissezFaireBargainingSummary.svelte';

    const pillars = [
        { title: 'Transparency rules', Summary: TransparencyRulesSummary, href: resolve('/pillars/transparency-rules') },
        { title: 'Intellectual property abolition', Summary: IntellectualPropertyAbolitionSummary, href: resolve('/pillars/ip-abolition') },
        { title: 'Trust busting', Summary: TrustBustingSummary, href: resolve('/pillars/trust-busting') },
        { title: 'Full reserve banking', Summary: FullReserveBankingSummary, href: resolve('/pillars/full-reserve-banking') },
        { title: 'Universal basic income', Summary: UniversalBasicIncomeSummary, href: resolve('/pillars/universal-basic-income') },
        { title: 'Laissez-faire (collective) bargaining', Summary: LaissezFaireBargainingSummary, href: resolve('/pillars/laissez-faire-bargaining') }
    ];
</script>

<div>
    <Accordion.Root type="single" class="w-full">
        {#each pillars as { title, Summary, href }, i (title)}
            <Accordion.Item value="TITFUL-acronym-{i + 1}">
                <!-- The button sits beside the trigger, not in it: a link can't be nested in a button. -->
                <div class="flex items-center bg-gray-200">
                    <div class="min-w-0 flex-1">
                        <Accordion.Trigger class="text-base">{title}</Accordion.Trigger>
                    </div>
                    <div class="px-3">
                        <ArticleButton {href} aria-label="Read article: {title}">
                            <span>Read<span class="hidden sm:inline">&nbsp;article</span></span>
                        </ArticleButton>
                    </div>
                </div>
                <Accordion.Content><div class="article-copy pb-2"><Summary /></div></Accordion.Content>
            </Accordion.Item>
        {/each}
    </Accordion.Root>
</div>
