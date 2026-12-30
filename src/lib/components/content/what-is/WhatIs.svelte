<script lang="ts">
    import { findArticle } from '$lib/articles';
    import SectionHeader from "$lib/components/ui-custom/SectionHeader.svelte"
    import SubSectionHeader from "$lib/components/ui-custom/SubSectionHeader.svelte"

    import BackgroundSummary from '$lib/components/content/what-is/BackgroundSummary.svelte';
    import AcronymDetails from '$lib/components/content/what-is/AcronymDetails.svelte';

    const background = findArticle('background')!;
</script>

<section id="what-is" class="scroll-mt-24">
    <SectionHeader
        title="What is TITFUL?"
        description="TITFUL is an acronym for a set of policies. Read the background or the sections about each of the six components."
    />

    <section id="background" class="mb-12 scroll-mt-24">
        <SubSectionHeader title={background.title} description={background.description} />
        <div class="article-copy max-w-3xl">
            <BackgroundSummary />
        </div>
    </section>

    <div>
        <SubSectionHeader
            title="TITFUL in detail"
            description="Expand each part of the acronym to read more..."
        />
        <AcronymDetails />
    </div>
</section>
