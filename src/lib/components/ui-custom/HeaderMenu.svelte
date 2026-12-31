<!-- The header's menu button and the menu it opens. The browser's popover does the work, so it also opens and closes
     (a second click, Esc or a click outside) on article pages, which ship no JavaScript. -->
<script lang="ts">
    import { resolve } from "$app/paths"
    import MenuIcon from "@lucide/svelte/icons/menu"
    import { doesntInclude } from "$lib/articles"

    // Every major part of the site, by its full title. Add a link here.
    const links = [
        { href: "/#what-is", text: "What is TITFUL" },
        { href: resolve('/what-titful-doesnt-include'), text: doesntInclude.title },
        { href: "/#how-to-pursue", text: "How to pursue it" },
        { href: "/#faqs", text: "FAQs" },
        { href: resolve('/blog'), text: "Blog" },
        { href: resolve('/contact'), text: "Contact" }
    ];

    let menu: HTMLUListElement;
</script>

<!-- Moving to a section or to another page with JavaScript keeps the header, and so an open menu. Close it when any link
     is followed, in the menu or not, and on Back and Forward. -->
<svelte:window
    onclick={(event) => {
        if ((event.target as Element).closest('a')) menu.hidePopover();
    }}
    onpopstate={() => menu.hidePopover()}
/>

<button
    type="button"
    popovertarget="header-menu"
    aria-label="Menu"
    class="flex size-[40px] shrink-0 items-center justify-center p-0"
>
    <MenuIcon size={24} aria-hidden="true" />
</button>
<!-- Placed against the window, not the bar: just under the 58px bar, its right edge in line with the bar's content.
     Percentages, unlike 100vw, leave out the scrollbar. In a window too short for the menu, it ends 8px above the
     bottom and scrolls; the scroll padding keeps a focused link's ring clear of the edge. -->
<ul
    bind:this={menu}
    id="header-menu"
    popover="auto"
    class="inset-auto top-[62px] right-[1.25rem] max-h-[calc(100%-70px)] scroll-p-[4px] list-none rounded-md border border-gold bg-popover p-[4px] text-popover-foreground sm:right-[max(2rem,50%-30rem)]"
>
    {#each links as { href, text } (href)}
        <li>
            <a
                {href}
                class="block rounded-md px-[12px] py-[10px] text-popover-foreground no-underline transition-colors hover:bg-muted hover:text-foreground"
            >
                {text}
            </a>
        </li>
    {/each}
</ul>
