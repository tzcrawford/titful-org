<script lang="ts">
    import Contact from '$lib/components/content/contact/Contact.svelte';

    const description = 'How to contact TITFUL, and who made the website.';
</script>

<svelte:head>
    <title>Contact – TITFUL.org</title>
    <meta name="description" content={description} />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="TITFUL.org" />
    <meta property="og:title" content="Contact – TITFUL.org" />
    <meta property="og:description" content={description} />
</svelte:head>

<Contact />
