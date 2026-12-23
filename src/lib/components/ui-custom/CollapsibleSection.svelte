<!-- CollapsibleSection.svelte -->
<script lang="ts">
    import type { Snippet } from 'svelte';
    import * as Collapsible from '$lib/components/ui/collapsible/index.js';
    import { buttonVariants } from '$lib/components/ui/button/index.js';
    import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';

    let {
        header,
        action,
        children,
        ariaLabel
    }: {
        header: Snippet;
        /** A link or button shown beside the toggle, or under the header on a phone. */
        action?: Snippet;
        children: Snippet;
        ariaLabel: string;
    } = $props();
</script>

<Collapsible.Root class="group/collapsible">
    <div class="flex flex-wrap items-center justify-between gap-x-3 sm:flex-nowrap">
        <div class="min-w-0 flex-1">
            {@render header()}
        </div>

        <Collapsible.Trigger
            class={buttonVariants({
                variant: 'ghost',
                size: 'sm',
                class: 'h-9 w-9 shrink-0 p-0'
            })}
            aria-label={ariaLabel}
        >
            <ChevronDownIcon
                class="size-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-180"
            />
        </Collapsible.Trigger>

        {#if action}
            <div class="mb-4 basis-full sm:mb-0 sm:basis-auto">
                {@render action()}
            </div>
        {/if}
    </div>

    <Collapsible.Content class="border-t px-5 py-5 sm:px-6 sm:py-6">
        <div class="article-copy max-w-3xl">
            {@render children()}
        </div>
    </Collapsible.Content>
</Collapsible.Root>
