<script lang="ts">
    let {
        href,
        text,
        shortText
    }: {
        href: string;
        text: string;
        /** Shown instead of `text` below 640px, where the full label doesn't fit. */
        shortText?: string;
    } = $props();
</script>

<a class="rounded-md px-3 py-2 text-muted-foreground no-underline transition-colors hover:bg-muted hover:text-foreground" href={href}>
    {#if shortText}
        <span class="min-[640px]:hidden">{shortText}</span><span class="hidden min-[640px]:inline">{text}</span>
    {:else}
        {text}
    {/if}
</a>
