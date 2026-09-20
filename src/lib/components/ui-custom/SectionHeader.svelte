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
    <h2>{title}</h2>
    <p class="mt-3 text-lg leading-8 text-muted-foreground">
        {description}
    </p>
</div>

