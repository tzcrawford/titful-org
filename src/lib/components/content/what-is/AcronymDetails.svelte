<script lang="ts">
    import * as Accordion from "$lib/components/ui/accordion/index.js";
    import TransparencyRules from "$lib/components/content/what-is/TransparencyRules.svelte";
    import IntellectualPropertyAbolition from "$lib/components/content/what-is/IntellectualPropertyAbolition.svelte";
    import TrustBusting from "$lib/components/content/what-is/TrustBusting.svelte";
    import FullReserveBanking from "$lib/components/content/what-is/FullReserveBanking.svelte";
    import UniversalBasicIncome from "$lib/components/content/what-is/UniversalBasicIncome.svelte";
    import LaissezFaireBargaining from "$lib/components/content/what-is/LaissezFaireBargaining.svelte";

</script>

<div class="my-4" >
    <Accordion.Root type="single" class="w-[70%] sm:max-w-[50%]" >
        <Accordion.Item value="TITFUL-acronym-1">
            <Accordion.Trigger>Transparency rules</Accordion.Trigger>
            <Accordion.Content>
                <TransparencyRules />
            </Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="TITFUL-acronym-2">
            <Accordion.Trigger>Intellectual property abolition</Accordion.Trigger>
            <Accordion.Content>
                <IntellectualPropertyAbolition />
            </Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="TITFUL-acronym-3">
            <Accordion.Trigger>Trust busting</Accordion.Trigger>
            <Accordion.Content>
                <TrustBusting />
            </Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="TITFUL-acronym-4">
            <Accordion.Trigger>Full reserve banking</Accordion.Trigger>
            <Accordion.Content>
                <FullReserveBanking />
            </Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="TITFUL-acronym-5">
            <Accordion.Trigger>Universal basic income</Accordion.Trigger>
            <Accordion.Content>
                <UniversalBasicIncome />
            </Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="TITFUL-acronym-6">
            <Accordion.Trigger>Laissez-faire (collective) bargaining</Accordion.Trigger>
            <Accordion.Content>
                <LaissezFaireBargaining />
            </Accordion.Content>
        </Accordion.Item>
    </Accordion.Root>
</div>

