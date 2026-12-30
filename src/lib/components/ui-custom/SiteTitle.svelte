<script lang="ts">
    import emblem from '$lib/assets/emblem.svg';

    let {
        title,
        description
    }: {
        title: string;
        description: string;
    } = $props();
</script>

<!-- The emblem is left of the title, or above it below 640px. Beside the title, it grows with the screen up to
     960px, so that the title keeps its room. -->
<div class="mb-3 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
    <img
        src={emblem}
        alt="The TITFUL emblem: Lady Liberty raising her torch, held up by an open hand"
        width="312"
        height="312"
        class="w-[192px] shrink-0 sm:w-[clamp(208px,32.5vw,312px)]"
    />
    <div class="max-w-3xl min-w-0">
        <h1 class="text-balance">
            {title}
        </h1>
        <p class="mt-5 text-lg leading-8 text-muted-foreground">
            {description}
        </p>
    </div>
</div>
