<script lang="ts">
    let {
        title,
        description
    }: {
        title: string;
        description: string;
    } = $props();
</script>

<div class="mb-3 max-w-3xl">
    <h3>{title}</h3>
    <p class="mt-0 text-sm text-muted-foreground">
        {description}
    </p>
</div>

