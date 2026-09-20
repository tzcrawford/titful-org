<script lang="ts">
    import * as Accordion from '$lib/components/ui/accordion/index.js';
    import SectionHeader from "$lib/components/ui-custom/SectionHeader.svelte"
    import IsThisSocialism from '$lib/components/content/faqs/IsThisSocialism.svelte';
</script>

<section id="faqs" class="scroll-mt-24">
    <SectionHeader
        title="FAQs"
        description="Short answers to likely questions about classification, implementation, and scope."
    />

    <div>
        <Accordion.Root type="single" class="w-full">
            <Accordion.Item value="IsThisSocialism">
                <Accordion.Trigger class="text-base">Is this socialism?</Accordion.Trigger>
                <Accordion.Content>
                    <IsThisSocialism />
                </Accordion.Content>
            </Accordion.Item>
            <Accordion.Item value="IsThisCapitalism" >
                <Accordion.Trigger class="text-base">Is this capitalism?</Accordion.Trigger>
                <Accordion.Content>
                    <div>
                        <p>Answer in progress.</p>
                    </div>
                </Accordion.Content>
            </Accordion.Item>
            <Accordion.Item value="WhoCouldImplementThisPolicy" >
                <Accordion.Trigger class="text-base">Who could implement this policy?</Accordion.Trigger>
                <Accordion.Content>
                    <div>
                        <p>
                            Most likely the legislative branch. It may require constitutional amendments.
                        </p>
                    </div>
                </Accordion.Content>
            </Accordion.Item>
        </Accordion.Root>
    </div>
</section>

