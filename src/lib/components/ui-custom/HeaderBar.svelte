<script lang="ts">
    import { resolve } from "$app/paths"
    import { doesntInclude } from "$lib/articles"
    import HeaderBarLink from "$lib/components/ui-custom/HeaderBarLink.svelte"
</script>

<header class="sticky top-0 z-40 border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
    <div class="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-5 sm:px-8">
        <a href="#top" class="text-sm font-bold tracking-tight text-foreground no-underline hover:text-foreground">
            TITFUL.org
        </a>
        <!-- One row on phones: tighter links below 430px and smaller text below 360px. Sizes are in px, like the
             site's text, so a reader's browser font size doesn't push the links off the screen. -->
        <nav
            aria-label="Main navigation"
            class="flex items-center text-sm whitespace-nowrap max-[430px]:*:px-[6px] max-[360px]:text-xs max-[360px]:*:px-[4px] min-[640px]:gap-1"
        >
            <HeaderBarLink href="/#what-is" text="What is TITFUL" />
            <HeaderBarLink href={resolve('/what-titful-doesnt-include')} text={doesntInclude.title} shortText="Not included" />
            <HeaderBarLink href="/#faqs" text="FAQs" />
        </nav>
    </div>
</header>
