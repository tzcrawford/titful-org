<script lang="ts">
    import SiteTitle from "$lib/components/ui-custom/SiteTitle.svelte"

    import WhatIs from '$lib/components/content/what-is/WhatIs.svelte';
    import DoesntInclude from '$lib/components/content/what-is/doesnt-include/DoesntInclude.svelte';
    import HowToPursue from '$lib/components/content/how-to-pursue/HowToPursue.svelte';
    import FAQQuestionList from '$lib/components/content/faqs/FAQQuestionList.svelte';
    import NewestPost from '$lib/components/ui-custom/NewestPost.svelte';
    import { postComponents } from '$lib/post-components';
    import { posts } from '$lib/posts';
</script>

<svelte:head>
    <title>TITFUL.org</title>
    <meta
        name="description"
        content="A political platform for saving America."
    />
</svelte:head>

<section id="site-title" class="border-b-3 border-gold pb-6">
    <SiteTitle
        title="TITFUL.org"
        description="Six policies for fair play: the same rules for everyone, with no special protection for the wealthy."
    />
</section>

<div class="space-y-16 py-12 sm:space-y-20 sm:py-16">
    <WhatIs />
    <DoesntInclude />
    <HowToPursue />
    <FAQQuestionList />
    <NewestPost {posts} components={postComponents} />
</div>

