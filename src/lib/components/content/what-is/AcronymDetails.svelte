<script lang="ts">
    import * as Accordion from '$lib/components/ui/accordion/index.js';
    import TransparencyRulesSummary from '$lib/components/content/what-is/pillars/summaries/TransparencyRulesSummary.svelte';
    import IntellectualPropertyAbolitionSummary from '$lib/components/content/what-is/pillars/summaries/IntellectualPropertyAbolitionSummary.svelte';
    import TrustBusting from '$lib/components/content/what-is/pillars/TrustBusting.svelte';
    import FullReserveBankingSummary from '$lib/components/content/what-is/pillars/summaries/FullReserveBankingSummary.svelte';
    import UniversalBasicIncomeSummary from '$lib/components/content/what-is/pillars/summaries/UniversalBasicIncomeSummary.svelte';
    import LaissezFaireBargainingSummary from '$lib/components/content/what-is/pillars/summaries/LaissezFaireBargainingSummary.svelte';
</script>

<div>
    <Accordion.Root type="single" class="w-full">
        <Accordion.Item value="TITFUL-acronym-1">
            <Accordion.Trigger class="text-base">Transparency rules</Accordion.Trigger>
            <Accordion.Content><div class="article-copy pb-2"><TransparencyRulesSummary /></div></Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="TITFUL-acronym-2">
            <Accordion.Trigger class="text-base">Intellectual property abolition</Accordion.Trigger>
            <Accordion.Content><div class="article-copy pb-2"><IntellectualPropertyAbolitionSummary /></div></Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="TITFUL-acronym-3">
            <Accordion.Trigger class="text-base">Trust busting</Accordion.Trigger>
            <Accordion.Content><div class="article-copy pb-2"><TrustBusting /></div></Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="TITFUL-acronym-4">
            <Accordion.Trigger class="text-base">Full reserve banking</Accordion.Trigger>
            <Accordion.Content><div class="article-copy pb-2"><FullReserveBankingSummary /></div></Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="TITFUL-acronym-5">
            <Accordion.Trigger class="text-base">Universal basic income</Accordion.Trigger>
            <Accordion.Content><div class="article-copy pb-2"><UniversalBasicIncomeSummary /></div></Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="TITFUL-acronym-6">
            <Accordion.Trigger class="text-base">Laissez-faire (collective) bargaining</Accordion.Trigger>
            <Accordion.Content><div class="article-copy pb-2"><LaissezFaireBargainingSummary /></div></Accordion.Content>
        </Accordion.Item>
    </Accordion.Root>
</div>
