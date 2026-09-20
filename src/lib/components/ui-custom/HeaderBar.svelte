<script lang="ts">
    import HeaderBarLink from "$lib/components/ui-custom/HeaderBarLink.svelte"
</script>

<header class="sticky top-0 z-40 border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
    <div class="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-5 sm:px-8">
        <a href="#top" class="text-sm font-bold tracking-tight text-foreground no-underline hover:text-foreground">
            TITFUL.org
        </a>
        <nav aria-label="Main navigation" class="flex items-center gap-1 text-sm">
            <HeaderBarLink href="/#what-is" text="What is TITFUL" />
            <HeaderBarLink href="/#faqs" text="FAQs" />
        </nav>
    </div>
</header>
