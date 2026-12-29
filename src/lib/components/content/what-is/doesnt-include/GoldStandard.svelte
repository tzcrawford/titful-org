<script lang="ts">
    import { resolve } from '$app/paths';
    import Cite from '$lib/components/ui-custom/Cite.svelte';
</script>

<section id="gold-standard" class="scroll-mt-24">
    <h4>What it gets right</h4>
    <p>
        Money should be hard to create for the benefit of whoever is close to the source.
        Under a gold standard, or with Bitcoin, a government can't simply issue more.
    </p>
    <h4>Why TITFUL leaves it out</h4>
    <p>
        A gold standard ties the money supply to how much metal is mined or traded away.
        Bitcoin ties it to a schedule that ends at a predetermined number of coins.<Cite source="nakamoto-2008-bitcoin" />
        Neither responds to how much people are producing.
        When an economy outgrows its money, prices tend to fall and debts get harder to repay.
    </p>
    <p>
        Economists Ben Bernanke and Harold James describe strong circumstantial evidence that deflation, from a badly managed international gold standard, was a major cause of the Great Depression.<Cite source="bernanke-james-1990-gold-standard" />
        Not all deflation does that kind of harm, and the full reserve article covers the milder record.
    </p>
    <p>
        Gold also doesn't stop banks from lending out deposits, so credit expansion can continue on top of it.
    </p>
    <h4>What TITFUL offers instead</h4>
    <p>
        <a href={resolve('/pillars/full-reserve-banking')}>Full reserve banking</a> ends credit expansion by banks and keeps the dollar.
        Which rule should then set the money supply is a question that article leaves open.
    </p>
</section>
