<script lang="ts">
    let {
        href,
        text
    }: {
        href: string;
        text: string;
    } = $props();
</script>

<a class="rounded-md px-3 py-2 text-muted-foreground no-underline transition-colors hover:bg-muted hover:text-foreground" href={href}>
    {text}
</a>
