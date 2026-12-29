<script lang="ts">
    import { resolve } from '$app/paths';
    import Cite from '$lib/components/ui-custom/Cite.svelte';
</script>

<section id="single-payer-health-care" class="scroll-mt-24">
    <h4>What it gets right</h4>
    <p>
        Nobody should go without care because they lost a job or can't afford a plan.
        One public plan would also be simpler than the patchwork people deal with now.
    </p>
    <h4>Why TITFUL leaves it out</h4>
    <p>
        Price should matter in health care, but under single payer the patient rarely sees it.
        The government becomes the main buyer, so politics decides what is covered and how much is paid.
        Over time, that favors whoever is best organized to lobby, not the patient.
    </p>
    <p>
        It is also a very large commitment: the Congressional Budget Office estimated that five versions of it would raise federal health subsidies in 2030 by $1.5 trillion to $3.0 trillion.<Cite source="cbo-2020-single-payer" />
        Much of that would replace what people and employers pay now: total national spending on health would change by between a $0.7 trillion decrease and a $0.3 trillion increase.<Cite source="cbo-2020-single-payer" />
    </p>
    <h4>What TITFUL offers instead</h4>
    <p>
        <a href={resolve('/pillars/ip-abolition')}>Intellectual property abolition</a> would end the patents that keep drug prices high and pay for research with public money, and <a href={resolve('/pillars/trust-busting')}>Trust busting</a> goes after the barriers that protect large companies from competition.
    </p>
    <p>
        <a href={resolve('/pillars/universal-basic-income')}>Universal basic income</a> sets out two ways to handle today's health subsidies, merging them into the check or keeping them separate, and picks neither.
        Coverage is an open question for TITFUL, not a settled one.
    </p>
</section>
