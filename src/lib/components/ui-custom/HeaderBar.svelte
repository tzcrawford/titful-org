<script lang="ts">
    import { resolve } from "$app/paths"
    import emblem from "$lib/assets/emblem.svg"
    import { doesntInclude } from "$lib/articles"
    import HeaderBarLink from "$lib/components/ui-custom/HeaderBarLink.svelte"
</script>

<!-- Opaque, and the same ivory as the emblem's disc, so the disc never shows against the bar. -->
<header class="sticky top-0 z-40 border-b-2 border-gold bg-background">
    <div class="mx-auto flex h-[56px] w-full max-w-5xl items-center justify-between px-5 sm:px-8">
        <!-- Below 480px there's no room for the word beside the links. It's hidden from sight only, and still names the link. -->
        <a href="#top" class="flex shrink-0 items-center gap-[8px] text-sm font-bold tracking-tight text-foreground no-underline hover:text-foreground">
            <img src={emblem} alt="" width="40" height="40" class="shrink-0" />
            <span class="max-[480px]:sr-only">TITFUL.org</span>
        </a>
        <!-- One row on phones: tighter links below 430px and smaller text below 360px. The bar's height, gaps and link
             padding are in px, like the site's text, so a reader's browser font size doesn't push the links off
             the screen. -->
        <nav
            aria-label="Main navigation"
            class="flex items-center text-sm whitespace-nowrap *:px-[12px] *:py-[8px] max-[430px]:*:px-[6px] max-[360px]:text-xs max-[360px]:*:px-[4px] min-[640px]:gap-[4px]"
        >
            <HeaderBarLink href="/#what-is" text="What is TITFUL" />
            <HeaderBarLink href={resolve('/what-titful-doesnt-include')} text={doesntInclude.title} shortText="Not included" />
            <HeaderBarLink href="/#faqs" text="FAQs" />
        </nav>
    </div>
</header>
