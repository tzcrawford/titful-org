<script lang="ts">
    import { resolve } from '$app/paths';
    import { doesntInclude as page } from '$lib/articles';
    import Topics from '$lib/components/content/what-is/doesnt-include/Topics.svelte';
</script>

<svelte:head>
    <title>{page.title} – TITFUL.org</title>
    <meta name="description" content={page.description} />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="TITFUL.org" />
    <meta property="og:title" content="{page.title} – TITFUL.org" />
    <meta property="og:description" content={page.description} />
</svelte:head>

<!-- Not in the [...path=article] route: those pages ship no JavaScript, and this accordion needs it. -->
<div id="left-out">
    <h1 class="text-balance">{page.title}</h1>
    <div class="article-copy mt-6 mb-8 max-w-3xl">
        <h4>Why some policies are left out</h4>
        <p>
            TITFUL is six policies:
            <a href={resolve('/pillars/transparency-rules')}>transparency rules</a>,
            <a href={resolve('/pillars/ip-abolition')}>intellectual property abolition</a>,
            <a href={resolve('/pillars/trust-busting')}>trust busting</a>,
            <a href={resolve('/pillars/full-reserve-banking')}>full reserve banking</a>,
            <a href={resolve('/pillars/universal-basic-income')}>universal basic income</a>, and
            <a href={resolve('/pillars/laissez-faire-bargaining')}>laissez-faire bargaining</a>.
            A good aim isn't enough to join them.
            A policy also has to do what it sets out to do once employers, customers, and workers have all responded to it.
        </p>
        <p>
            These are the policies readers are most likely to miss.
            Most of them aim at something worth having, and each one has its own article on why it was left out.
        </p>
    </div>
    <Topics />
</div>
