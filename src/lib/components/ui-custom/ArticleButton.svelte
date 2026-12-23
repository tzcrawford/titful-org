<!-- A link to a full article, styled in the greys of the site's controls, not the blue of page links in the text. -->
<script lang="ts">
    import type { Snippet } from 'svelte';
    import type { HTMLAnchorAttributes } from 'svelte/elements';
    import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';

    let { href, children, ...rest }: Omit<HTMLAnchorAttributes, 'class'> & { href: string; children: Snippet } = $props();
</script>

<a
    {href}
    data-slot="article-button"
    class="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-gray-400 bg-gray-50 px-3 py-1 text-base leading-6 font-medium whitespace-nowrap text-gray-900 no-underline! transition-colors hover:border-gray-500 hover:bg-gray-300 hover:text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 active:bg-gray-400"
    {...rest}
>
    {@render children()}
    <ArrowRightIcon class="size-4 shrink-0" aria-hidden="true" />
</a>
