<script lang="ts">
    import { resolve } from '$app/paths';
    import ArticleButton from '$lib/components/ui-custom/ArticleButton.svelte';
</script>

<!-- The home-page accordion's summary of UniversalBasicIncome.svelte. Every claim here is in the article. -->
<section id="universal-basic-income">
    <p>
        Universal basic income (UBI) is a regular check from the government to every adult, and proposals for it differ in how large the check is, how it is taxed, and what it replaces.
        The version argued for here is that every adult gets the same check, and a progressive income tax takes it back as income rises:
        <a href="https://www.nber.org/papers/w25538">a negative income tax</a>
        made universal.
        Supporters of UBI can reasonably disagree with this version.
        It isn't meant to be enough to live on without working.
        The case for this version is that it redistributes wealth without distorting prices, unlike targeted subsidies, and that it levels the field somewhat between people who can afford to fail and people who can't.
    </p>
    <p>
        It is paid for with a balanced budget: tax increases plus replacing targeted programs, not borrowing, because a deficit-funded UBI would be
        <a href={resolve('/pillars/full-reserve-banking')}>credit expansion</a>.
        <a href="https://www.nber.org/papers/w25538">The programs it could replace cover only about a fifth of the cost</a>,
        so taxes do most of the work, but
        <a href="https://www.degruyterbrill.com/document/doi/10.1515/bis-2025-0024/pdf">its net cost is about one-sixth of its gross cost</a>.
        <a href="https://www.nber.org/papers/w32719">Work falls modestly</a>,
        and <a href="https://econpapers.repec.org/RePEc:aea:aejpol:v:14:y:2022:i:2:p:315-40">Alaska's universal dividend didn't reduce employment</a>.
        The amount, how health coverage fits in, how the clawback is collected, and which programs it replaces are left open.
    </p>
    <p>
        <ArticleButton href={resolve('/pillars/universal-basic-income')}>Read the full article</ArticleButton>
    </p>
</section>
