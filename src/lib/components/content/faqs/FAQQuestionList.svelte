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
        <!-- The accordion clips whatever is outside its rounded box, so the focus rings are drawn inside the rows,
             and the first and last follow the box's corners. -->
        <Accordion.Root type="single" class="w-full">
            <Accordion.Item value="IsThisSocialism">
                <Accordion.Trigger class="rounded-t-2xl text-base focus:ring-inset">Is this socialism?</Accordion.Trigger>
                <Accordion.Content>
                    <IsThisSocialism />
                </Accordion.Content>
            </Accordion.Item>
            <Accordion.Item value="IsThisCapitalism" >
                <Accordion.Trigger class="text-base focus:ring-inset">Is this capitalism?</Accordion.Trigger>
                <Accordion.Content>
                    <div>
                    </div>
                </Accordion.Content>
            </Accordion.Item>
            <Accordion.Item value="WhoCouldImplementThisPolicy" >
                <Accordion.Trigger class="text-base focus:ring-inset aria-[expanded=false]:rounded-b-2xl">Who could implement this policy?</Accordion.Trigger>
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

