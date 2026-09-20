<script lang="ts">
    import './layout.css';
    import favicon from '$lib/assets/favicon.svg';

    import HeaderBar from '$lib/components/ui-custom/HeaderBar.svelte';
    import FooterBar from '$lib/components/ui-custom/FooterBar.svelte';

    import type { Snippet } from 'svelte';
    let { children }: { children: Snippet } = $props();
</script>

<svelte:head>
    <link rel="icon" href={favicon} />
</svelte:head>
<div class="min-h-screen bg-background text-foreground">
    <HeaderBar />

    <main id="top" class="mx-auto w-full max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        {@render children()}
    </main>

    <FooterBar />
</div>
