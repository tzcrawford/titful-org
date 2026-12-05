<script lang="ts">
    import Cite from '$lib/components/ui-custom/Cite.svelte';
</script>

<section id="full-reserve-banking">
    <h4>What full reserve banking is</h4>
    <p>
        Full reserve banking means a bank keeps every dollar you deposit on hand, so any money it tells you that you can withdraw at any time is actually there.
        That isn't how banking works today.
        As the Bank of England puts it,
        "the majority of money in the modern economy is created by commercial banks making loans".<Cite source="boe-2014-money-creation" />
        I call that credit expansion: new money that exists because someone borrowed it, not because someone saved it.
        In the US, the share of deposits a bank must hold in reserve has been
        0% since March 2020,<Cite source="fed-reserve-requirements" />
        as of November 2026.
        Full reserve banking would make it 100%.
    </p>

    <h4>Why it matters</h4>
    <p>
        Here is my case in two sentences.
        Credit expansion and central bank rescues
        shift wealth toward people who already hold financial assets.<Cite source="bartscher-2022-bpea-draft" />
        Most of those assets belong to older and White households,<Cite source="fed-distributional-financial-accounts" />
        so people who enter the market late,<Cite source="nar-2025-first-time-buyers" />
        often young people and minorities, pay
        record prices<Cite source="jchs-2025-state-of-housing" />
        for less.
    </p>
    <p>
        Look at who holds the stocks that easy money inflates.
        As of November 2026, the Fed's
        distributional accounts
        for the second quarter of 2026 show baby boomers holding 54.5% of directly held stocks and mutual funds, and millennials 9.3%.<Cite source="fed-distributional-financial-accounts" />
        White households held 86.8%, Black households 0.6% and Hispanic households 0.7%.
        Easy money
        widens the US racial wealth gap
        through those holdings.<Cite source="bartscher-2022-nyfed-sr959" />
        In one study, after a one-point cut in interest rates, White households gained about $18,900 in capital gains over five years, against $3,300 for Black households, while the cut's boost to Black earnings came to
        $134.<Cite source="bartscher-2022-bpea-draft" />
    </p>
    <p>
        Rescues work through the same assets, and they are not small.
        The Fed's emergency lending
        peaked at $710 billion in November 2008,<Cite source="crs-2020-emergency-lending" />
        and after years of asset purchases its balance sheet
        peaked at $8.96 trillion in April 2022.<Cite source="stlfed-2023-balance-sheet" />
        The Bank of England found that its own asset purchases raised household wealth by just over £600 billion, with the gains going to people who held assets, though it also argues
        most people were better off with them than without.<Cite source="boe-2012-asset-purchases" />
    </p>
    <p>
        Then look at who is buying late.
        Expanding mortgage credit
        raised house prices where housing supply is tight.<Cite source="favara-imbs-2015-credit-supply" />
        In 2024 the national home price was
        5.0 times the median household income,
        matching its record high.<Cite source="jchs-2025-state-of-housing" />
        It
        eased to 4.7 in 2025.<Cite source="jchs-2026-state-of-housing" />
        In a November 2025 survey by the National Association of Realtors, a trade group, the median first-time buyer was a
        record 40 years old,
        and first-time buyers made up a record-low 21% of purchases.<Cite source="nar-2025-first-time-buyers" />
    </p>
    <p>
        Two limits, in fairness.
        The main study behind the wealth shift covers
        interest-rate cuts, not rescues.<Cite source="bartscher-2022-bpea-draft" />
        And people who got in early gained: by 2022, millennials who had already bought were
        about 37 to 39% above earlier generations' wealth at the same age,
        mostly through housing.<Cite source="stlfed-2024-millennials" />
    </p>
    <p>
        So I call credit expansion a driver of the gap, not the primary cause.
        It is still the one I think we can do the most about, soonest.
        Of the six pillars, full reserve is the easiest to work toward.
        By easiest I mean the fewest steps to implement it fully, not the least opposition.
        The tool it needs already exists, and the Fed we have today can start the phase-in.
    </p>

    <h4>Background: business cycles and the value of money</h4>
    <h5>Booms and busts</h5>
    <p>
        The biggest fear most people have about the economy is a recession.
        For most of modern history, markets have moved in a boom-bust cycle, and economists have argued about why for centuries.
        Some camps blame swings in demand (Keynesians) or real shocks like natural disasters and resource shortages (real business cycle theory).
        New Keynesians say real shocks matter, but sticky prices, sticky wages and monetary policy decide how hard they hit.
        Three camps, in my rough summary, put money and credit at the center:
    </p>
    <ul>
        <li><b>Monetarist</b>: unstable money and credit conditions, and monetary policy, amplify cycles.</li>
        <li><b>Austrian</b>: artificially cheap credit encourages investment that can't last and eventually has to be liquidated.</li>
        <li><b>Financial-cycle and credit theories</b>: leverage, collateral and lenders turn ordinary shocks into bigger booms and busts.</li>
    </ul>
    <p>
        My simplified version goes like this.
        An economy grows when people trade, invest well and stay productive.
        Trouble starts when people can't meet their agreements: contracts, production, investment or loans.
        Natural shocks happen, but I'd argue the boom-bust cycle is greatly amplified by how we create money.
        Over the 20th century, mortgage lending
        roughly doubled as a share of bank balance sheets,<Cite source="jorda-2014-great-mortgaging" />
        and a Bank of England working paper finds that a credit boom before a downturn (one standard deviation above average) makes the rise in inequality afterward
        about 40% larger.<Cite source="boe-2021-credit-crises-inequality" />
    </p>
    <h5>The value of money</h5>
    <p>
        We often think of money as a tool that saves us from barter.
        But money is also just another asset, one we treat as having a value, and that value can change.
    </p>
    <p>
        As I understand the history, in broad strokes, people pinned money to a material like gold or silver, either as coins or as notes you could exchange for the metal.
        That builds trust, because the metal has always been valued for being scarce, durable, uniform and portable.
        But it also ties the money supply to how much metal gets mined or traded away.
        With too little money in circulation, trade gets hard, because people lack the means of payment while they still owe on their other obligations.
        With more money and no more output, prices rise.
        Either way, purchasing power erodes, long-term contracts and price signals get distorted, and wealth moves between creditors and debtors.
        And states have little control over any of it.
    </p>
    <p>
        Today, as I understand it, we have a "fiat" system: a central authority issues currency without promising to exchange it for anything material.
        Its value comes from the network around it.
        Taxes are collected in it, people price their trade in it, and they expect it to buy goods and services later.
        A productive, growing economy creates demand for its currency.
        But fiat money runs on confidence, and distrust in institutions or the economy can change how it is valued quickly.
    </p>
    <p>
        Here is where credit expansion comes in.
        Under fiat money, the state doesn't create most of the money; commercial banks do,
        by making loans.<Cite source="boe-2014-money-creation" />
        My argument is that this decides who gets new money first.
        It enters through loans and asset purchases, so it reaches people who already own assets or qualify for credit before it reaches anyone else.
    </p>

    <h4>It doesn't end lending</h4>
    <p>
        The first objection I hear is that full reserve kills lending: no mortgages, no business loans, no growth.
        I don't think so.
        It ends banks lending out money they told you that you could withdraw at any time.
        It doesn't stop anyone from lending or investing.
        People invest when they mean to, instead of passively enriching bankers with their deposits.
    </p>
    <p>
        Long-term loans like mortgages still work.
        A bank can organize contracted money pools: savers who agree to commit their money for years, matched with borrowers who need it for years.
        The bank arranges the deal; it doesn't have to promise everyone their money back tomorrow.
        Proposals already look like this.
        Laurence Kotlikoff's Limited Purpose Banking turns checking accounts into cash mutual funds, which amounts to 100% reserves, and has a new federal authority
        rate securities and verify borrowers.<Cite source="kotlikoff-goodman-2009-back-to-basics" />
        A version of it appeared in the
        <i>American Economic Review</i> in 2012.<Cite source="chamley-2012-limited-purpose-banking" />
    </p>
    <p>
        There is a real cost.
        Today a bank lets you withdraw at any time while it lends your money out for 30 years.
        Economists call that liquidity insurance, and in the standard model of bank runs,
        narrow banking removes it.<Cite source="wallace-1996-narrow-banking" />
        Under full reserve, money you can pull at any time sits still, and money that earns a return is committed for a term.
        I think that trade is worth making, and it is honest about what a deposit is.
    </p>

    <h4>How it could phase in</h4>
    <p>
        The reserve requirement is an
        existing statutory tool<Cite source="fed-reserve-requirements" />:
        the share of deposits a bank must hold in reserve.
        Before 2020 it ran in three tranches, at 0%, 3% and 10%, and as of November 2026 it has been
        0% since March 2020.<Cite source="fed-reserve-requirements" />
        The Fed said that under its "ample reserves" framework, reserve requirements
        "do not play a significant role".<Cite source="fed-2020-ample-reserves" />
        As of November 2026, the latest word is a May 2026 Fed proposal stating that reserve requirement ratios
        "would remain zero".<Cite source="fed-2026-regulation-d-proposal" />
    </p>
    <p>
        So full reserve doesn't need a new institution to begin.
        I'd phase it in, either by requiring full reserves on new transactions while old loans run off, or by raising the requirement in stages, and let the market fill the gap.
        Either way, the gap between what banks hold and 100% never needs funding up front.
        Compare a one-shot switch: an IMF working paper modeling the 1930s Chicago Plan has banks
        borrow reserves equal to 184% of GDP from the treasury
        in a single period.<Cite source="imf-2012-chicago-plan-revisited" />
        Gradual designs exist too.
        Positive Money has banks
        pay down a "Conversion Liability"
        as their loans are repaid,<Cite source="positive-money-2013-proposal" /> and Kotlikoff
        winds legacy assets down gradually.<Cite source="kotlikoff-goodman-2009-back-to-basics" />
    </p>
    <p>
        Banks already hold large reserves under the
        ample-reserves framework,<Cite source="fed-2020-ample-reserves" />
        which I expect makes a gradual rise from zero easier, though I know of no study that has assessed it.
        And an independent Fed, as it stands today, is fine to start with.
    </p>

    <h4>Questions left open</h4>
    <p>
        I'm deliberately not settling three things: the design, the rule for new money, and the phase-in schedule.
        People with more expertise in monetary policy should decide those, and the schedule depends on the other two.
        Here are the options as I understand them.
    </p>
    <h5>Which design</h5>
    <p>
        <b>Deposit-only full reserve</b> backs ordinary deposits 100%.
        It is the simpler change, and it is
        what the Swiss voted on in 2018<Cite source="wikipedia-swiss-sovereign-money-initiative" />
        and
        what the Chicago Plan proposed.<Cite source="phillips-1992-chicago-plan" />
        Its weak spot: the 2008 runs
        hit wholesale funding, not deposits,<Cite source="bacchetta-2018-sovereign-money" />
        and regulation tends to push activity to
        less regulated shadow banks.<Cite source="farhi-tirole-2017-shadow-banking" />
    </p>
    <p>
        <b>Run-free banking</b>, John Cochrane's design, backs fixed-value debt 100% with Treasury or Fed securities and
        taxes run-prone short-term debt wherever it's issued.<Cite source="cochrane-2014-run-free" />
        That answers the wholesale-run critique, because it covers more than bank deposits.
        The cost, as I see it, is a bigger change, with a tax that reaches beyond banks.
    </p>
    <h5>The rule for new money</h5>
    <p>
        If banks stop creating money by lending, something has to decide how new money enters the economy.
        Proposals fall into five families.
        They trade rules against discretion, and they differ on who decides where new money goes.
        Since no modern economy has run full reserve at scale, none of them has a track record under it.
    </p>
    <div class="overflow-x-auto">
        <table class="my-4 w-full text-left text-sm">
            <thead>
                <tr class="border-b border-border">
                    <th class="py-2 pr-4 align-bottom font-semibold">Option</th>
                    <th class="py-2 pr-4 align-bottom font-semibold">Who decides</th>
                    <th class="py-2 align-bottom font-semibold">Trade-off</th>
                </tr>
            </thead>
            <tbody>
                <tr class="border-b border-border align-top">
                    <td class="py-2 pr-4">
                        Fixed growth
                        (Milton Friedman)<Cite source="wikipedia-program-for-monetary-stability" />: the central bank adds money at a preset annual rate.
                    </td>
                    <td class="py-2 pr-4">The rule, once it is set.</td>
                    <td class="py-2">
                        The most rule-bound option.
                        Its weak spot is money substitutes that escape the reserve requirement, a worry Henry Simons
                        raised in the 1930s.<Cite source="imf-2012-chicago-plan-revisited" />
                    </td>
                </tr>
                <tr class="border-b border-border align-top">
                    <td class="py-2 pr-4">
                        A committee with a published target
                        (Positive Money)<Cite source="positive-money-2013-proposal" />: a money creation committee meets monthly and targets inflation.
                    </td>
                    <td class="py-2 pr-4">
                        The committee sets the amount, and the government spends or distributes it.
                        Iceland's report split it the same way:
                        the central bank decides how much, and Parliament decides where it goes.<Cite source="sigurjonsson-2015-monetary-reform" />
                    </td>
                    <td class="py-2">
                        A public target limits discretion over the amount.
                        The Swiss National Bank warns that this
                        politicizes the central bank and mixes monetary and fiscal policy.<Cite source="snb-2018-jordan-vollgeld" />
                    </td>
                </tr>
                <tr class="border-b border-border align-top">
                    <td class="py-2 pr-4">
                        Distribution to government or citizens
                        (Swiss Vollgeld)<Cite source="wikipedia-swiss-sovereign-money-initiative" />: new money is paid out debt-free, or lent interest-free to banks.
                    </td>
                    <td class="py-2 pr-4">The central bank sets the amount; it goes to the government, to citizens or to banks.</td>
                    <td class="py-2">
                        I'd argue new money reaches people directly instead of reaching asset holders first.
                        The Swiss National Bank says debt-free payouts are unsustainable:
                        "the SNB does not become a golden goose".<Cite source="snb-2018-jordan-vollgeld" />
                    </td>
                </tr>
                <tr class="border-b border-border align-top">
                    <td class="py-2 pr-4">
                        Central bank discretion
                        (Kotlikoff)<Cite source="chamley-kotlikoff-2009-limited-purpose-banking" />: the Fed gains full control of the money supply and expands it by buying Treasuries.
                    </td>
                    <td class="py-2 pr-4">The Fed, with no numeric rule.</td>
                    <td class="py-2">The closest to today and the most flexible, but it keeps the discretion that rules are meant to limit.</td>
                </tr>
                <tr class="align-top">
                    <td class="py-2 pr-4">
                        No separate rule
                        (Cochrane)<Cite source="cochrane-2014-run-free" />: the money supply follows Treasury issuance and the Fed's balance sheet.
                    </td>
                    <td class="py-2 pr-4">The Treasury and the Fed, through what they issue and hold.</td>
                    <td class="py-2">The smallest change from today. As I read it, the amount is left to whoever sets federal borrowing and the Fed's holdings.</td>
                </tr>
            </tbody>
        </table>
    </div>

    <h4>The strongest objection</h4>
    <p>
        No modern economy has run full reserve at scale.<Cite source="bacchetta-2018-sovereign-money" />
        When Switzerland voted on its
        sovereign money initiative
        in 2018,<Cite source="wikipedia-swiss-sovereign-money-initiative" /> voters
        rejected it
        75.7% to 24.3%.<Cite source={['reuters-2018-swiss-vote', 'bloomberg-2018-swiss-vote']} />
        The Swiss National Bank called it
        "an unnecessary and dangerous experiment".<Cite source="snb-2018-jordan-vollgeld" />
        The sharpest academic critique, by Bacchetta in the
        <i>Swiss Journal of Economics and Statistics</i>,<Cite source="bacchetta-2018-sovereign-money" />
        finds that money and credit are uncorrelated in Swiss data, that the 2008 runs hit wholesale funding, and that the plan would cost about 0.4% of GDP.
        That figure is a single author's lower bound, based on Swiss parameters.
        And activity may move to shadow banks, in a
        game of whack-a-mole
        with regulators.<Cite source="hanson-2016-banking-regulation" />
    </p>
    <p>
        Here is my answer.
        Shadow banking is the gap a deposit-only design leaves open, and run-free banking closes it by
        taxing run-prone debt wherever it's issued.<Cite source="cochrane-2014-run-free" />
        Bacchetta himself concedes that full reserve ends deposit runs,
        "a major advantage".<Cite source="bacchetta-2018-sovereign-money" />
        And the US came close once: the 1930s Chicago Plan reached a bill in the Senate, and it was defeated by politics, not on technical grounds, or as Phillips puts it,
        "pure political expediency".<Cite source="phillips-1992-chicago-plan" />
        That no country has run full reserve yet is a reason to phase it in carefully, starting from a tool the Fed already has.
        It isn't a reason never to start.
    </p>
</section>
