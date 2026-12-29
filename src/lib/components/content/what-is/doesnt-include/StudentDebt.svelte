<script lang="ts">
    import { resolve } from '$app/paths';
    import Cite from '$lib/components/ui-custom/Cite.svelte';
</script>

<section id="student-debt" class="scroll-mt-24">
    <h4>What it gets right</h4>
    <p>
        Learning a skill shouldn't leave someone in debt for decades.
        The price of college is a real problem, and so is the debt it has left behind.
    </p>
    <h4>Why TITFUL leaves it out</h4>
    <p>
        Money that can only be spent on college raises what students can pay without raising the number of places, so colleges can charge more.
        One study of federal student loans found that raising the limit on subsidized loans raised tuition by about 60 cents on the dollar, and raising the limit on unsubsidized loans raised it by about 20 cents.<Cite source="lucca-nadauld-shen-2019-college-tuition" />
    </p>
    <p>
        Forgiveness pays off yesterday's loans and leaves tomorrow's price alone.
        Free college takes the price away from students but not the cost: the public pays it, including people who never went.
        Both help one path into adult life and pass over the others, such as a trade, a business, or raising a family.
    </p>
    <h4>What TITFUL offers instead</h4>
    <p>
        <a href={resolve('/pillars/universal-basic-income')}>Universal basic income</a> gives every adult the same check, to spend on a degree, on something else, or on nothing in particular.
        It isn't enough to cover tuition by itself, but it doesn't favor one choice, so it gives no single seller a reason to raise prices.
    </p>
</section>
