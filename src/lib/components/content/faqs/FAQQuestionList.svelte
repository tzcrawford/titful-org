<script lang="ts">
    import * as Accordion from "$lib/components/ui/accordion/index.js";
    import IsThisSocialism from "$lib/components/content/faqs/IsThisSocialism.svelte";

</script>

<h2 id="faqs" >
    FAQs
</h2>
<div>
    <Accordion.Root type="single" class="w-[70%] sm:max-w-[50%]" >
        <Accordion.Item value="IsThisSocialism">
            <Accordion.Trigger>Is this Socialism?</Accordion.Trigger>
            <Accordion.Content>
                <IsThisSocialism />
            </Accordion.Content>
        </Accordion.Item>
    </Accordion.Root>
</div>

