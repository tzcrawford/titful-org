<script lang="ts">
    import { resolve } from '$app/paths';
    import ArticleButton from '$lib/components/ui-custom/ArticleButton.svelte';
</script>

<!-- The home-page accordion's summary of FullReserveBanking.svelte. Every claim here is in the article. -->
<section id="full-reserve-banking">
    <p>
        Full reserve banking means a bank keeps every dollar you deposit on hand.
        Today
        <a href="https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy">most money is created by commercial banks making loans</a>:
        <a href="https://www.econlib.org/library/Mises/HmA/msHmA.html?chapter_num=23">credit expansion, in Ludwig von Mises's sense</a>.
    </p>
    <p>
        Credit expansion and central bank rescues
        <a href="https://www.bankofengland.co.uk/-/media/boe/files/quarterly-bulletin/2012/the-distributional-effects-of-asset-purchases.pdf">shift wealth toward people who already hold financial assets</a>,
        because
        <a href="https://www.econlib.org/library/NPDBooks/Cantillon/cntNT.html?chapter_num=25">whoever receives new money first gains before prices adjust</a>.
        <a href="https://www.federalreserve.gov/releases/z1/dataviz/dfa/">Most of those assets belong to older and White households</a>,
        so <a href="https://www.nar.realtor/newsroom/first-time-home-buyer-share-falls-to-historic-low-of-21-median-age-rises-to-40">people who enter the market late</a>,
        often young people and minorities, pay
        <a href="https://www.jchs.harvard.edu/sites/default/files/reports/files/Harvard_JCHS_The_State_of_the_Nations_Housing_2025.pdf">record prices</a>
        for less.
        Credit expansion is a driver of that gap, not the primary cause.
    </p>
    <p>
        Full reserve doesn't end lending.
        People still lend and invest, but on purpose, and banks can organize contracted money pools for long-term loans like mortgages.
        It is also the easiest pillar to work toward, meaning the fewest steps to implement it fully, not the least opposition.
        The Fed already has the tool: a reserve requirement that could rise in stages from the
        <a href="https://www.federalreserve.gov/monetarypolicy/reservereq.htm">0% it has been at since March 2020</a>,
        as of November 2026.
    </p>
    <p>
        <ArticleButton href={resolve('/pillars/full-reserve-banking')}>Read the full article</ArticleButton>
    </p>
</section>
