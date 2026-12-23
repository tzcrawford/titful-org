<script lang="ts">
    import { resolve } from '$app/paths';
    import ArticleButton from "$lib/components/ui-custom/ArticleButton.svelte"
    import SectionHeader from "$lib/components/ui-custom/SectionHeader.svelte"
    import SubSectionHeader from "$lib/components/ui-custom/SubSectionHeader.svelte"
    import CollapsibleSection from "$lib/components/ui-custom/CollapsibleSection.svelte"

    import Background from '$lib/components/content/what-is/Background.svelte';
    import AcronymDetails from '$lib/components/content/what-is/AcronymDetails.svelte';
</script>

<section id="what-is" class="scroll-mt-24">
    <SectionHeader
        title="What is TITFUL?"
        description="TITFUL is an acronym for a set of policies. Read the background or the sections about each of the six components."
    />

    <CollapsibleSection ariaLabel="Toggle Background">
        {#snippet header()}
            <SubSectionHeader
                title="Background"
                description="Why the framework focuses on institutional rules rather than individual office-holders."
            />
        {/snippet}
        {#snippet action()}
            <ArticleButton href={resolve('/background')} aria-label="Read article: Background">Read article</ArticleButton>
        {/snippet}

        <Background />
    </CollapsibleSection>

    <div>
        <SubSectionHeader
            title="TITFUL in detail"
            description="Expand each part of the acronym to read more..."
        />
        <AcronymDetails />
    </div>
</section>
