<script lang="ts">
    import photo from '$lib/assets/zack-photo.jpg';
    import ContactLinks from '$lib/components/ui-custom/ContactLinks.svelte';
</script>

<h1 class="text-balance">Contact</h1>
<div class="article-copy mt-6 max-w-3xl">
    <p>How to reach TITFUL.</p>
    <ContactLinks named />
</div>

<!-- The only place on the site that names Zack. -->
<h2>Who made this website?</h2>
<div class="article-copy mt-6 max-w-3xl">
    <img
        src={photo}
        alt="T. Zack Crawford holding a marker at a whiteboard covered in equations"
        width="2048"
        height="1365"
        class="h-auto w-full"
    />
    <p>
        T. Zack Crawford made this website. Crawford is based in Arizona, has a graduate degree in chemistry, and works in
        the data industry.
    </p>
    <p>
        The site comes from dissatisfaction with current political discourse and with what gets emphasized in policy,
        debates, and online discussion. The culture wars don't help, and they distract from the issues that matter to
        people. Liberal politicians push economic policy that is well-intentioned but underbaked and generally poor.
        Conservatives push policy aimed at problems that matter little by comparison. The hope is to push the Overton
        window toward policy that could actually help, and TITFUL includes some points that don't get enough attention.
    </p>
</div>
