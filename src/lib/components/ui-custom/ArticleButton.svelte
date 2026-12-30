<!-- A link to a full article, styled as a button with a gold outline, not in the blue of page links in the text. -->
<script lang="ts">
    import type { Snippet } from 'svelte';
    import type { HTMLAnchorAttributes } from 'svelte/elements';
    import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';

    let { href, children, ...rest }: Omit<HTMLAnchorAttributes, 'class'> & { href: string; children: Snippet } = $props();
</script>

<a
    {href}
    data-slot="article-button"
    class="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-gold bg-card px-3 py-1 text-base leading-6 font-medium whitespace-nowrap text-foreground no-underline! transition-colors hover:bg-control-hover hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:bg-control-hover"
    {...rest}
>
    {@render children()}
    <ArrowRightIcon class="size-4 shrink-0" aria-hidden="true" />
</a>
