<script lang="ts">
    import { resolve } from '$app/paths';
    import ArticleButton from '$lib/components/ui-custom/ArticleButton.svelte';
</script>

<!-- The home-page accordion's summary of TrustBusting.svelte. Every claim here is in the article. -->
<section id="trust-busting">
    <p>
        Trust busting means breaking up monopolies and oligopolies, and removing the entry barriers that protect them.
        The principle is one company, one job: Amazon's marketplace, its cloud business, and its artificial intelligence division, for example, would be separate companies with separate leadership.
    </p>
    <p>
        The harm is one of power, whatever happens to prices.
        A company that owns the store and also sells in it competes with the sellers who depend on it, and one study finds that Amazon
        <a href="https://www.nber.org/system/files/working_papers/w30894/w30894.pdf">ranks its own brands higher than similar products</a>.
        Fining a company for favoring itself leaves that conflict of interest in place, so trust busting separates the businesses.
        Congress took that approach in 1906, when it
        <a href="https://columbialawreview.org/content/the-separation-of-platforms-and-commerce/">barred railroads from carrying most goods they owned</a>.
        Parts of the proposal are already law in the US, Israel, and Germany, but a general rule for every industry would be new.
    </p>
    <p>
        The strongest objection is that companies may be big because they are better, and that researchers
        <a href="https://bfi.uchicago.edu/wp-content/uploads/2023/04/100-Years-of-Rising-Corporate-Concentrationv2.pdf">attribute the long rise in concentration mainly to economies of scale</a>.
        But how a company became powerful doesn't settle what it can do with the power.
        And because regulation often protects the companies already in a market, the barriers have to go too: the clearest successes came where rivals could enter, as when
        <a href="https://cepr.org/publications/dp17635">AT&T's breakup spurred innovation outside the Bell System</a>.
    </p>
    <p>
        <ArticleButton href={resolve('/pillars/trust-busting')}>Read the full article</ArticleButton>
    </p>
</section>
