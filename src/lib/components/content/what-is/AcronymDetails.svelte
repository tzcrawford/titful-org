<script lang="ts">
    import { resolve } from '$app/paths';
    import ArticleAccordion from '$lib/components/ui-custom/ArticleAccordion.svelte';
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

<ArticleAccordion items={pillars} name="TITFUL-acronym">
    {#snippet content({ Summary })}
        <Summary />
    {/snippet}
</ArticleAccordion>
