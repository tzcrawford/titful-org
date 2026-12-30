<script lang="ts">
    import emblem from "$lib/assets/emblem.svg"
    import HeaderBarLink from "$lib/components/ui-custom/HeaderBarLink.svelte"
    import HeaderMenu from "$lib/components/ui-custom/HeaderMenu.svelte"
</script>

<!-- Opaque, and the same ivory as the emblem's disc, so the disc never shows against the bar. -->
<header class="sticky top-0 z-40 border-b-2 border-gold bg-background">
    <div class="mx-auto flex h-[56px] w-full max-w-5xl items-center justify-between px-5 sm:px-8">
        <!-- Below 480px the word is hidden from sight only, to leave room for the link and the menu. It still names the link. -->
        <a href="#top" class="flex shrink-0 items-center gap-[8px] text-sm font-bold tracking-tight text-foreground no-underline hover:text-foreground">
            <img src={emblem} alt="" width="40" height="40" class="shrink-0" />
            <span class="max-[480px]:sr-only">TITFUL.org</span>
        </a>
        <!-- The bar's height, gaps and link padding are in px, like the site's text, so a reader's browser font size
             doesn't push the menu button off the screen. -->
        <nav aria-label="Main navigation" class="flex items-center gap-[8px] text-sm whitespace-nowrap [&>a]:px-[12px] [&>a]:py-[8px]">
            <HeaderBarLink href="/#what-is" text="What is TITFUL" />
            <HeaderMenu />
        </nav>
    </div>
</header>
