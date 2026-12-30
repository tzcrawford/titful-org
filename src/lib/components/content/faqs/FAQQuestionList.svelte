<script lang="ts">
    import * as Accordion from '$lib/components/ui/accordion/index.js';
    import SectionHeader from "$lib/components/ui-custom/SectionHeader.svelte"
    import IsThisSocialism from '$lib/components/content/faqs/IsThisSocialism.svelte';
    import IsThisCapitalism from '$lib/components/content/faqs/IsThisCapitalism.svelte';
    import WhoCouldImplementThis from '$lib/components/content/faqs/WhoCouldImplementThis.svelte';

    const faqs = [
        { question: 'Is this socialism?', Answer: IsThisSocialism },
        { question: 'Is this capitalism?', Answer: IsThisCapitalism },
        { question: 'Who could implement this?', Answer: WhoCouldImplementThis }
    ];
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
            {#each faqs as { question, Answer }, i (question)}
                <Accordion.Item value="faq-{i + 1}">
                    <Accordion.Trigger
                        class={[
                            'text-base focus:ring-inset',
                            i === 0 && 'rounded-t-2xl',
                            i === faqs.length - 1 && 'aria-[expanded=false]:rounded-b-2xl'
                        ]}
                    >
                        {question}
                    </Accordion.Trigger>
                    <Accordion.Content><div class="article-copy pb-2"><Answer /></div></Accordion.Content>
                </Accordion.Item>
            {/each}
        </Accordion.Root>
    </div>
</section>

