<script lang="ts">
    import { resolve } from '$app/paths';
    import ArticleButton from '$lib/components/ui-custom/ArticleButton.svelte';
</script>

<!-- The home-page accordion's summary of LaissezFaireBargaining.svelte. Every claim here is in the article. -->
<section id="laissez-faire-bargaining">
    <p>
        Laissez-faire bargaining means that workers and employers bargain, and workers unionize, with no government restrictions on either side and no mandated procedure.
        Workers may strike, and employers may lock workers out, fire strikers, and hire replacements.
        The argument is symmetric, not pro-union, and it promises nothing about which way wages move.
    </p>
    <p>
        Today's rules, such as strike bans, cooling-off periods, and limits on lockouts, block both sides.
        The case for removing the rules is that they hide costs: they keep each side's leverage from being tested, so the price of labor is never found.
    </p>
    <p>
        The strongest objection is that in concentrated labor markets,
        <a href="https://jhr.uwpress.org/content/57/s/s167.full.pdf">where posted wages run lower</a>,
        employers hold wage-setting power.
        The remedy for concentrated employers is <a href={resolve('/pillars/trust-busting')}>Trust busting</a>, and laissez-faire bargaining is meant to work alongside it.
        It also removes the machinery on both sides, the rules that favor employers as well as those that bind them, so leverage reflects real market power.
    </p>
    <p>
        <ArticleButton href={resolve('/pillars/laissez-faire-bargaining')}>Read the full article</ArticleButton>
    </p>
</section>
