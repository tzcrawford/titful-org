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
    <h1 class="text-balance">
        {title}
    </h1>
    <p class="mt-5 text-lg leading-8 text-muted-foreground">
        {description}
    </p>
</div>
