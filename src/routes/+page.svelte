<script lang="ts">
    import SiteTitle from "$lib/components/ui-custom/SiteTitle.svelte"

    import WhatIs from '$lib/components/content/what-is/WhatIs.svelte';
    import DoesntInclude from '$lib/components/content/what-is/doesnt-include/DoesntInclude.svelte';
    import FAQQuestionList from '$lib/components/content/faqs/FAQQuestionList.svelte';
</script>

<svelte:head>
    <title>TITFUL.org</title>
    <meta
        name="description"
        content="A political platform for saving America."
    />
</svelte:head>

<section id="site-title" class="border-b pb-6">
    <SiteTitle
        title="TITFUL.org"
        description="An organization promoting a specific structural-policy framework built around transparency, competition, monetary rules, income support, and bargaining freedom."
    />
</section>

<div class="space-y-16 py-12 sm:space-y-20 sm:py-16">
    <WhatIs />
    <DoesntInclude />
    <FAQQuestionList />
</div>

