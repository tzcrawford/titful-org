<script lang="ts">
    import './layout.css';
    import emblem from '$lib/assets/emblem.svg';
    import { blog } from '$lib/posts';

    import HeaderBar from '$lib/components/ui-custom/HeaderBar.svelte';
    import FooterBar from '$lib/components/ui-custom/FooterBar.svelte';

    import type { Snippet } from 'svelte';
    let { children }: { children: Snippet } = $props();
</script>

<svelte:head>
    <link rel="icon" href={emblem} />
    <link rel="alternate" type="application/rss+xml" title={blog.feedTitle} href={blog.feedPath} />
</svelte:head>
<div class="min-h-screen bg-background text-foreground">
    <HeaderBar />

    <main id="top" class="mx-auto w-full max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        {@render children()}
    </main>

    <FooterBar />
</div>
