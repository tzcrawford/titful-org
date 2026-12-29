<script lang="ts">
    import { resolve } from '$app/paths';
    import { doesntInclude } from '$lib/articles';
    import ArticleButton from '$lib/components/ui-custom/ArticleButton.svelte';
    import SectionHeader from '$lib/components/ui-custom/SectionHeader.svelte';
</script>

<!-- The home page's section. The topics themselves are only on /what-titful-doesnt-include. -->
<section id="doesnt-include" class="scroll-mt-24">
    <SectionHeader title={doesntInclude.title} description={doesntInclude.description} />

    <ArticleButton href={resolve('/what-titful-doesnt-include')} aria-label="Read article: {doesntInclude.title}">Read article</ArticleButton>
</section>
