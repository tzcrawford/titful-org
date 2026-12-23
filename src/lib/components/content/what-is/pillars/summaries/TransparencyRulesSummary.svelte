<script lang="ts">
    import { resolve } from '$app/paths';
    import ArticleButton from '$lib/components/ui-custom/ArticleButton.svelte';
</script>

<!-- The home-page accordion's summary of TransparencyRules.svelte. Every claim here is in the article. -->
<section id="transparency-rules">
    <p>
        Transparency rules mean mandated disclosure in government, the central bank, corporate investment, political money, and the use of data, including AI training.
        People carry risks that powerful institutions take, often without being able to see them.
        The more power an actor holds, and the more risk it puts on others, the more it should have to disclose.
    </p>
    <p>
        AI companies are a current example.
        A chip maker may invest in a customer that spends the money on its chips, or guarantee the loans that pay for them, so
        <a href="https://www.bis.org/publications/bulletin-137-circular-relationships-among-ai-firms.pdf">the seller is paying for part of its own demand</a>.
        If the revenue doesn't follow, the losses could spread, and the Federal Reserve warns that the largest technology firms' exposure to a downturn
        <a href="https://www.federalreserve.gov/publications/files/financial-stability-report-20261113.pdf">"may be substantially larger than suggested by their on-balance-sheet liabilities"</a>.
        Today's rules require companies to disclose a good deal, but they weren't written for deals like these: for example, they let a company
        <a href="https://viewpoint.pwc.com/dt/us/en/pwc/accounting_guides/financial_statement_/financial_statement___18_US/chapter_25_segment_r_US/257a_segment_asu_23_07.html">leave a major customer unnamed</a>,
        and they don't show how the ties add up.
        Transparency rules would follow the risk, whatever form the deal takes.
    </p>
    <p>
        The same reasoning reaches the central bank's private deliberations, the anonymous money behind campaigns, and the companies that collect data on people who can't realistically opt out.
    </p>
    <p>
        The strongest objection is that disclosure often changes nothing: the warning is published, and nobody acts on it.
        Disclosing the wrong thing can even do harm, as when
        <a href="https://ideas.repec.org/a/bla/jindec/v45y1997i4p429-443.html">publishing individual firms' prices let competitors raise them</a>.
        The answer is to attach consequences, so that a regulator, a court, or a voter has to act on what comes out, and to publish where the risks sit rather than what each firm charges.
    </p>
    <p>
        <ArticleButton href={resolve('/pillars/transparency-rules')}>Read the full article</ArticleButton>
    </p>
</section>
