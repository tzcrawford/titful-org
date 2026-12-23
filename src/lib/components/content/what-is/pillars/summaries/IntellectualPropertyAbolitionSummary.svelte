<script lang="ts">
    import { resolve } from '$app/paths';
    import ArticleButton from '$lib/components/ui-custom/ArticleButton.svelte';
</script>

<!-- The home-page accordion's summary of IntellectualPropertyAbolition.svelte. Every claim here is in the article. -->
<section id="ip-abolition">
    <p>
        Intellectual property abolition means ending patents and copyright.
        The objection is to owning an idea and collecting rent on it in perpetuity.
        Trademarks stay, to prevent fraud, as expirable agreements with the government rather than property,
        and trade secrets are protected only by contracts and nondisclosure agreements.
    </p>
    <p>
        <a href="https://www.nber.org/papers/w7552">In most industries, patents aren't the main way firms protect inventions</a>,
        and <a href="https://www.nber.org/papers/w8977">strengthening them has had small effects</a>.
        <a href="https://www.nber.org/papers/w7552">Firms also patent to block rivals</a>,
        and the case for abolition holds that IP is an easy route to litigation against competition, one that favors people with money over small businesses and startups.
        People create without rents: they want to make a name for themselves, creators already earn from their audiences directly, and whoever first makes what people want keeps an advantage.
        As AI spreads, the argument goes, IP would turn access to computing power into leverage over the market.
    </p>
    <p>
        <a href="https://www.brookings.edu/wp-content/uploads/1987/12/1987c_bpea_levin_klevorick_nelson_winter_gilbert_griliches.pdf">Medicine is where patents matter most</a>,
        so the proposal there is to fund basic research and clinical trials publicly, as infrastructure: built once and open to everyone who builds on it.
        Published criteria guide the money, and private funding continues alongside.
        Getting there is slow, because
        <a href="https://www.wto.org/english/docs_e/legal_e/27-trips_04c_e.htm">trade treaties require patents</a>
        and copyright.
        The full article sets out the legal paths and the strongest objection.
    </p>
    <p>
        <ArticleButton href={resolve('/pillars/ip-abolition')}>Read the full article</ArticleButton>
    </p>
</section>
