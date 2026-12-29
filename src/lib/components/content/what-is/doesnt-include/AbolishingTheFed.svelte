<script lang="ts">
    import { resolve } from '$app/paths';
    import Cite from '$lib/components/ui-custom/Cite.svelte';
</script>

<section id="abolishing-the-fed" class="scroll-mt-24">
    <h4>What it gets right</h4>
    <p>
        New money helps the people who get it first, and the Fed holds great power with little public view of how it is used.
        TITFUL shares both complaints.
    </p>
    <h4>Why TITFUL leaves it out</h4>
    <p>
        Most money is created by commercial banks when they make loans, not by the central bank.<Cite source="boe-2014-money-creation" />
        Closing the Fed would leave that in place, and remove the institution that can require banks to hold reserves.
    </p>
    <p>
        Someone also has to decide how much money there is.
        Without the Fed that job would pass to Congress, the Treasury, or the banks themselves, and none of them is an obvious improvement.
    </p>
    <h4>What TITFUL offers instead</h4>
    <p>
        <a href={resolve('/pillars/full-reserve-banking')}>Full reserve banking</a> has banks keep every deposit on hand, which ends money creation by lending.
        An independent Fed, as it stands today, is fine to start with.
    </p>
    <p>
        <a href={resolve('/pillars/transparency-rules')}>Transparency rules</a> asks for the Fed to be audited, which shows the public what it did without letting politicians decide what it does next.
    </p>
</section>
