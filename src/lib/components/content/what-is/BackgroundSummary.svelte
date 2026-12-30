<script lang="ts">
    import { resolve } from '$app/paths';
    import ArticleButton from '$lib/components/ui-custom/ArticleButton.svelte';
</script>

<!-- The home page's short version of Background.svelte, always visible. Zack approved this text word for word.
     Every claim here is in the article. -->
<p>
    As of September 2026, the richest tenth of American households
    <a href="https://www.federalreserve.gov/releases/z1/dataviz/dfa/">hold about two-thirds of the country's wealth</a>.
    The bottom half, all of it together, holds 2.5%.
    Income is no better at letting people climb.
    About 90% of children born in 1940 grew up to earn more than their parents, but only half of those born in the 1980s did, and the researchers who measured it
    <a href="https://economics.mit.edu/sites/default/files/2023-07/abs_mobility_summary.pdf">put most of the blame on rising inequality</a>.
</p>
<p>
    That gap protects itself.
    <a href="https://econpapers.repec.org/RePEc:wly:amposc:v:60:y:2016:i:3:p:545-558">Money buys access to lawmakers</a>,
    <a href="https://ideas.repec.org/a/wly/amposc/v53y2009i4p893-909.html">access shapes the rules</a>, and
    <a href="https://academic.oup.com/ser/article/17/2/231/4096441">the rules make the same people richer</a>.
    Voters around the world
    <a href="https://www.pewresearch.org/global/2024/12/11/global-elections-in-2024-what-we-learned-in-a-year-of-political-disruption/">keep turning to outsiders</a>,
    but the gap outlasts whoever wins, because the rules behind it don't change.
</p>
<p>
    Meanwhile, people control less of their own lives.
    Daily life asks them to be responsible for very little.
    AI could ask even less of them, while handing more power to whoever owns the computers and the data.
    It shows most in young adults.
    As of 2026, new graduates
    <a href="https://www.newyorkfed.org/research/college-labor-market">face higher unemployment than the average worker</a>.
    <a href="https://www.nar.realtor/newsroom/first-time-home-buyer-share-inches-up-to-22-median-age-remains-at-record-high-of-40">The typical first-time home buyer is 40</a>,
    <a href="https://www.nar.realtor/sites/default/files/documents/2021-highlights-from-the-profile-of-home-buyers-and-sellers-11-11-2021.pdf">up from 29 in 1981</a>,
    and Americans first marry
    <a href="https://www.census.gov/data/tables/time-series/demo/families/marital.html">about seven years later than in 1975</a>.
    A country that makes adults wait this long to run their own lives is babying them.
</p>
<p>
    TITFUL is six policies that give that control back.
    None of them tells people how to spend or invest, and together they remove protections that keep the wealthy from having to compete.
</p>
<p>
    <ArticleButton href={resolve('/background')} aria-label="Read the full article: Background">Read the full article</ArticleButton>
</p>
