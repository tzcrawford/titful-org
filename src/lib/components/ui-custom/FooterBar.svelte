<script lang="ts">
    import { resolve } from "$app/paths"
    import ContactLinks from "$lib/components/ui-custom/ContactLinks.svelte"
    import HeaderBarLink from "$lib/components/ui-custom/HeaderBarLink.svelte"
</script>

<footer class="border-t">
    <div class="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-muted-foreground sm:px-8">
        <p class="m-0">
            <a class="no-underline text-muted-foreground hover:text-foreground" href="/">
                TITFUL.org
            </a>
        </p>
        <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a class="inline-block py-[4px] no-underline text-muted-foreground transition-colors hover:text-foreground" href={resolve('/contact')}>
                Contact
            </a>
            <ContactLinks />
        </div>
        <!-- Stays at the right end on a phone, where it gets a line to itself. -->
        <div class="flex max-sm:ml-auto">
            <HeaderBarLink href="#top" text="Back to top" />
        </div>
    </div>
</footer>
