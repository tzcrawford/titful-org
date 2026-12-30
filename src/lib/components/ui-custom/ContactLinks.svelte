<!-- The enabled contacts. The footer shows the email address and each account's icon. With `named`, for the
     Contact page, each entry also shows its name. -->
<script lang="ts">
    import { contacts, enabled, type Contact } from '$lib/contact';

    let { list = contacts, named = false }: { list?: Contact[]; named?: boolean } = $props();

    const quiet = 'text-muted-foreground no-underline transition-colors hover:text-foreground';
</script>

{#snippet mark(path: string)}
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="size-[18px] shrink-0">
        <path d={path} />
    </svg>
{/snippet}

<ul class={named ? 'list-none pl-0' : 'm-0 flex list-none flex-wrap items-center gap-[4px] p-0'}>
    {#each enabled(list) as { name, address, icon } (name)}
        <li>
            {#if icon && named}
                <a href={address} class="flex w-fit items-center gap-[8px]">{@render mark(icon)}{name}</a>
            {:else if icon}
                <a href={address} aria-label={name} class="flex size-[32px] items-center justify-center rounded-md hover:bg-muted {quiet}">
                    {@render mark(icon)}
                </a>
            {:else if named}
                {name}: <a href={address}>{address.replace('mailto:', '')}</a>
            {:else}
                <a href={address} class="inline-block py-[4px] {quiet}">{address.replace('mailto:', '')}</a>
            {/if}
        </li>
    {/each}
</ul>
