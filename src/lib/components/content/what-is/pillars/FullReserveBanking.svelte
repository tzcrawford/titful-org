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
        This article calls that credit expansion, using the term in Ludwig von Mises's sense: the issue of bank money beyond the reserves that back it.<Cite source="mises-1949-human-action" />
        It is new money that exists because someone borrowed it, not because someone saved it.
        In the US, the share of deposits a bank must hold in reserve has been
        0% since March 2020,<Cite source="fed-reserve-requirements" />
        as of November 2026.
        Full reserve banking would make it 100%.
    </p>

    <h4>Where the idea comes from</h4>
    <p>
        The plan this article builds on comes from the Great Depression.
        On 16 March 1933, a memorandum backed by eight University of Chicago economists, among them Frank Knight and Henry Simons, began circulating, and Agriculture Secretary Henry Wallace passed it to President Roosevelt.<Cite source="phillips-1992-chicago-plan" />
        It became known as the Chicago Plan.
        Demand deposits would be backed 100% by cash or deposits at the Federal Reserve Banks, and savings would go through investment trusts.<Cite
            source={['phillips-1992-chicago-plan', 'imf-2012-chicago-plan-revisited']}
        />
    </p>
    <p>
        In June 1934, Senator Bronson Cutting and Representative Wright Patman introduced bills requiring 100% reserves on demand deposits.
        Both failed, and the Banking Act of 1935 capped reserve requirements at twice their existing level, which ruled 100% out.<Cite source="phillips-1992-chicago-plan" />
        Irving Fisher took the idea up in his book <i>100% Money</i> (1935),
        and in 1936 he summarized its main advantages as better control of credit cycles, an end to bank runs, and large cuts in both public and private debt.<Cite source="imf-2012-chicago-plan-revisited" />
    </p>
    <p>
        Ronnie Phillips wrote the history of the plan that later work draws on, including the 2012 IMF working paper "The Chicago Plan Revisited".<Cite
            source={['phillips-1992-chicago-plan', 'imf-2012-chicago-plan-revisited']}
        />
        He concludes that the plan "lost as a matter of pure political expediency" and "did not lose because the principles of the plan were rejected".<Cite source="phillips-1992-chicago-plan" />
        Deposit insurance had already restored confidence in banks, Senator Carter Glass and the banks opposed the plan, and the administration's own drafter compromised.<Cite
            source={['phillips-1992-chicago-plan', 'imf-2012-chicago-plan-revisited']}
        />
        The idea didn't disappear:
        Milton Friedman put 100% reserves into his
        <i>A Program for Monetary Stability</i> (1960).<Cite
            source={['imf-2012-chicago-plan-revisited', 'wikipedia-program-for-monetary-stability']}
        />
    </p>

    <h4>Why it matters</h4>
    <p>
        The case for full reserve starts here.
        Credit expansion and central bank rescues
        shift wealth toward people who already hold financial assets.<Cite source="boe-2012-asset-purchases" />
        Most of those assets belong to older and White households,<Cite source="fed-distributional-financial-accounts" />
        so people who enter the market late,<Cite source="nar-2025-first-time-buyers" />
        often young people and minorities, pay
        record prices<Cite source="jchs-2025-state-of-housing" />
        for less.
    </p>
    <p>
        The mechanism has been understood for nearly three centuries.
        Richard Cantillon, writing in the 1730s, followed new money from the people who receive it first. Their spending raises prices "in all the channels of circulation which it enters", and people living on fixed rents are among the first to lose.<Cite source="cantillon-1755-essai" />
        Mises made the same argument: new money "is received in the first place by a limited number of economic agents only and not by all", so prices don't rise evenly, and the distribution of wealth shifts.<Cite source="mises-1912-theory-of-money-and-credit" />
        This is known as the Cantillon effect.
        The argument here is that today's new money enters through loans and asset purchases, so it reaches people who already own assets or qualify for credit before it reaches anyone else.
    </p>
    <p>
        Look at who holds the stocks that easy money inflates.
        As of November 2026, the Fed's
        distributional accounts
        for the second quarter of 2026 show baby boomers holding 54.5% of directly held stocks and mutual funds, and millennials 9.3%.
        White households held 86.8%, Black households 0.6%, and Hispanic households 0.7%.<Cite source="fed-distributional-financial-accounts" />
    </p>
    <p>
        Rescues work through the same assets, and they are not small.
        The Fed's emergency lending
        peaked at $710 billion in November 2008,<Cite source="crs-2020-emergency-lending" />
        and after years of asset purchases its balance sheet
        peaked at $8.96 trillion in April 2022.<Cite source="stlfed-2023-balance-sheet" />
        The Bank of England found that its own asset purchases raised household wealth by just over £600 billion, with the gains going to people who held assets.<Cite source="boe-2012-asset-purchases" />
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
        The evidence has limits.
        The strongest of it is about central-bank easing, not lending by commercial banks.
        Some studies find the opposite effect: in US data, tighter monetary policy raises inequality.<Cite source="coibion-2017-innocent-bystanders" />
        The Bank of England argues that most people were better off with its asset purchases than without them.<Cite source="boe-2012-asset-purchases" />
        And people who got in early gained: by 2022, millennials who had already bought were
        about 37 to 39% above earlier generations' wealth at the same age,
        mostly through housing.<Cite source="stlfed-2024-millennials" />
    </p>
    <p>
        The case for full reserve, then, is that credit expansion is a driver of the gap, not the primary cause, and the driver policy can reach soonest.
        Of the six pillars, full reserve is the easiest to work toward, where easiest means the fewest steps to implement it fully, not the least opposition.
        The tool it needs already exists, and the Fed as it stands today can start the phase-in.
    </p>

    <h4>Background: business cycles and the value of money</h4>
    <h5>Booms and busts</h5>
    <p>
        The biggest fear most people have about the economy is a recession.
        For most of modern history, markets have moved in a boom-bust cycle, and economists have argued about why for centuries.
        Some schools blame swings in demand (Keynesians) or real shocks like natural disasters and resource shortages (real business cycle theory).
        New Keynesians say real shocks matter, but sticky prices, sticky wages, and monetary policy decide how hard they hit.
        Three schools put money and credit at the center:
    </p>
    <ul>
        <li><b>Monetarist</b>: unstable money and credit conditions, and monetary policy, amplify cycles.</li>
        <li><b>Austrian</b>: artificially cheap credit encourages investment that can't last and eventually has to be liquidated.</li>
        <li><b>Financial-cycle and credit theories</b>: leverage, collateral, and lenders turn ordinary shocks into bigger booms and busts.</li>
    </ul>
    <p>
        The case for full reserve rests on a simpler account.
        An economy grows when people trade, invest well, and stay productive.
        Trouble starts when people can't meet their agreements: contracts, production, investment, or loans.
        Natural shocks happen, but the argument here is that the way money is created greatly amplifies the boom-bust cycle.
        Over the 20th century, mortgage lending
        roughly doubled as a share of bank balance sheets,<Cite source="jorda-2014-great-mortgaging" />
        and a Bank of England working paper finds that a credit boom before a downturn (one standard deviation above average) makes the rise in inequality afterward
        about 40% larger.<Cite source="boe-2021-credit-crises-inequality" />
    </p>
    <h5>The value of money</h5>
    <p>
        Money is usually thought of as a tool that replaces barter.
        But money is also an asset, one people treat as having a value, and that value can change.
    </p>
    <h6>A material basis for money</h6>
    <p>
        For most of history, people pinned money to a material like gold or silver, either as coins or as notes that could be exchanged for the metal.
        That builds trust, because the metal has always been valued for being scarce, durable, uniform, and portable.
        But it also ties the money supply to how much metal gets mined or traded away.
        With too little money in circulation, trade gets hard: people lack liquidity, the means of payment, while they still owe on their other obligations.
        With more money and no more output, prices rise.
        Either way, people can no longer compare value with confidence, and anyone in a long-term contract can lose over its course.
        Economists describe the same harm as eroded purchasing power, distorted price signals and long-term contracts, and wealth moving between creditors and debtors.
        And states have little control over the money supply or its effects on trade.
    </p>
    <h6>A systemic basis for money</h6>
    <p>
        Today's money is "fiat": a central authority issues currency without promising to exchange it for anything material.
        A fiat currency's value comes from the network of the state and integrated markets.
        The state collects taxes in it and manages its supply, people price their trade in it, and they expect it to buy goods and services later.
        A growing economy needs more of its currency to buy its output and pay its taxes, and that creates demand for it.
        Seen through the labor theory of value, which holds that goods are worth the labor needed to produce them, this is a step toward money that rests on what people produce. The argument runs that where labor is most industries' largest cost, fiat money's value rests on the productive work of the economy that uses it.
        But fiat money runs on confidence, and distrust in institutions or the economy can change how it is valued quickly.
    </p>
    <p>
        The state issues only part of that money, though.
        Commercial banks create most of it,
        by making loans.<Cite source="boe-2014-money-creation" />
        That is what Mises called credit expansion, the sense this article uses throughout.<Cite source="mises-1949-human-action" />
        New money created this way reaches borrowers and asset holders first, and prices rise first where they spend it: the Cantillon effect described under "Why it matters".
    </p>
    <p>
        Mises built his theory of money on the subjective theory of value, not the labor theory.<Cite source="mises-1912-theory-of-money-and-credit" />
        Citing both is still consistent.
        This article uses the labor theory of value only as an observation about what backs fiat money's value, and Mises only for the term credit expansion and for how new money spreads, neither of which depends on his theory of value.
    </p>

    <h4>It doesn't end lending</h4>
    <p>
        The most common objection to full reserve is that it kills lending: no mortgages, no business loans, no growth.
        The case for full reserve is that it doesn't.
        It ends banks lending out money they have told depositors can be withdrawn at any time.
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
        Under full reserve, money that can be pulled at any time sits still, and money that earns a return is committed for a term.
        The case for full reserve is that this trade is worth making, because it is honest about what a deposit is.
    </p>

    <h4>How it could phase in</h4>
    <p>
        The reserve requirement is an
        existing statutory tool<Cite source="fed-reserve-requirements" />:
        the share of deposits a bank must hold in reserve.
        Before 2020 it ran in three tranches, at 0%, 3%, and 10%, and as of November 2026 it has been
        0% since March 2020.<Cite source="fed-reserve-requirements" />
        The Fed said that under its "ample reserves" framework, reserve requirements
        "do not play a significant role".<Cite source="fed-2020-ample-reserves" />
        As of November 2026, the latest word is a May 2026 Fed proposal stating that reserve requirement ratios
        "would remain zero".<Cite source="fed-2026-regulation-d-proposal" />
    </p>
    <p>
        So full reserve doesn't need a new institution to begin.
        It can phase in by requiring full reserves on new deposits while existing loans run off, or by raising the requirement in stages, and letting the market fill the gap.
        Either way, the shortfall between the reserves banks hold today and 100% is never funded all at once.
        It closes step by step, as the requirement rises or as old loans are repaid.
        Compare a one-shot switch: the IMF working paper that models the Chicago Plan (see "Where the idea comes from") has banks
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
        ample-reserves framework.<Cite source="fed-2020-ample-reserves" />
        The case here is that this makes a gradual rise from zero easier, though the research behind this article found no study that assesses it.
        The case is also that an independent Fed, as it stands today, is fine to start with.
    </p>

    <h4>Questions left open</h4>
    <p>
        Three design choices are open: the design itself, the rule for the money supply, and the phase-in schedule, which depends on the other two.
        Each has options with real trade-offs, set out below.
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
        Its cost is a bigger change, with a tax that reaches beyond banks.
    </p>
    <h5>The rule for the money supply</h5>
    <p>
        If banks stop creating money by lending, something has to decide when the money supply grows and when it shrinks.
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
                        (Milton Friedman)<Cite source="wikipedia-program-for-monetary-stability" />: the money supply grows at a preset, published annual rate.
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
                        (Positive Money)<Cite source="positive-money-2013-proposal" />: a money creation committee meets monthly and expands or shrinks the money supply to meet an inflation target.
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
                        (Swiss Vollgeld)<Cite source="wikipedia-swiss-sovereign-money-initiative" />: increases in the money supply are paid out debt-free, or lent interest-free to banks.
                    </td>
                    <td class="py-2 pr-4">The central bank sets the amount; it goes to the government, to citizens, or to banks.</td>
                    <td class="py-2">
                        The case for it is that new money reaches people directly instead of reaching asset holders first.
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
                        (Cochrane)<Cite source="cochrane-2014-run-free" />: the money supply grows or shrinks with Treasury issuance and the Fed's balance sheet.
                    </td>
                    <td class="py-2 pr-4">The Treasury and the Fed, through what they issue and hold.</td>
                    <td class="py-2">The smallest change from today. It leaves the amount to whoever sets federal borrowing and the Fed's holdings.</td>
                </tr>
            </tbody>
        </table>
    </div>
    <h5>If population and output shrink</h5>
    <p>
        A rule also has to say what happens when population and output fall: should the money supply still grow?
        The evidence on whether an aging, shrinking population pushes prices down or up is split.
        An IMF model of Japan finds aging substantially deflationary,<Cite source="anderson-2014-japan-aging" />
        while across 22 advanced economies since 1870, larger shares of young and old people go with higher inflation.<Cite source="juselius-takats-2018-demography-inflation" />
        One study of Japan finds that the cause decides it: aging from longer lives is deflationary, and aging from fewer births is inflationary.<Cite source="katagiri-2020-aging-deflation" />
    </p>
    <p>
        The options respond differently.
        Friedman chose his rate of 3 to 5% a year because he estimated it would keep prices roughly stable, and he held that a steady, known rate mattered more than its exact level.<Cite source="friedman-1968-role-of-monetary-policy" />
        It follows, as this article's inference rather than his statement, that a fixed-growth rule for a shrinking economy would need a lower rate, possibly below zero.
        An inflation target, like Positive Money's committee, adjusts on its own: whoever sets the money supply expands or shrinks it to hold the target.
        It follows, again as inference, that the money supply would shrink with output if holding the target took that.
        Targeting nominal GDP, a related rule outside the five families, is optimal in one model only with constant population growth, and the research behind this article found no study of it under a shrinking population.<Cite source="bullard-singh-2017-ngdp-targeting" />
        Central bank discretion and Cochrane's design leave the answer to whoever sets the amount.
    </p>
    <p>
        The trade-off is gentle deflation against debt burdens.
        Irving Fisher traced great depressions to "over-indebtedness to start with and deflation following soon after": as prices fall, the real burden of debt grows.<Cite source="fisher-1933-debt-deflation" />
        The historical record is kinder to gentle deflation.
        Before 1914, prices fell about as often as they rose, often without recession.<Cite source="bordo-filardo-2004-deflation" />
        Across 17 countries over 100 years, 65 of 73 deflation episodes had no depression,<Cite source="atkeson-kehoe-2004-deflation-depression" />
        and a study of 38 economies since 1870 finds that the damage comes mainly from falling property prices combined with private debt, not from falling goods prices.<Cite source="borio-2015-costs-of-deflations" />
        Where a shrinking population does push prices down, the choice is between a money supply that shrinks to hold prices steady and one that lets prices drift down while debts stay fixed.
        The fixed-growth rate and the committee's target are where that choice would be made; under discretion or Cochrane's design it falls to whoever sets the amount.
    </p>

    <h4>The strongest objection</h4>
    <p>
        No modern economy has run full reserve at scale.<Cite source="bacchetta-2018-sovereign-money" />
        When Switzerland voted on its
        sovereign money initiative
        in 2018,<Cite source="wikipedia-swiss-sovereign-money-initiative" /> voters
        rejected it
        75.7% to 24.3%.<Cite source={['reuters-2018-swiss-vote', 'bloomberg-2018-swiss-vote']} />
        Parliament had rejected it 169 to 9 in the National Council and 42 to 0 in the Council of States,<Cite source="voto-2018-vollgeld" />
        the Federal Council recommended a no vote,<Cite source="swiss-federal-council-2016-vollgeld" />
        and the Swiss National Bank called it
        "an unnecessary and dangerous experiment".<Cite source="snb-2018-jordan-vollgeld" />
    </p>
    <p>
        Voters saw it mainly as an untested experiment.
        In VOTO's post-vote survey, 36% of no voters gave risk and uncertainty as their first reason, and three-quarters of all voters agreed that no country had ever tried such a system.
        58% found the proposal hard to understand, 21% of no voters followed a recommendation, mostly the Federal Council's, and only 1% gave harder access to credit as their main reason.<Cite source="voto-2018-vollgeld" />
        The campaign hardened the no vote:
        the gfs.bern polls found 35% in favor in early May 2018<Cite source="swissinfo-2018-vollgeld-poll" />
        and 34% later that month,<Cite source="moneycab-2018-vollgeld-poll" />
        before the 24.3% result.
    </p>
    <p>
        Would it have helped or hurt the Swiss?
        The main economic assessment, by Bacchetta in the
        <i>Swiss Journal of Economics and Statistics</i>, is a revised version of a report commissioned by the Swiss Bankers Association, which opposed the initiative.
        He puts the net cost at about 0.4% of GDP a year and calls that a lower bound.
        The state would gain about 0.7% of GDP, a gain he calls "not insignificant", while depositors would lose about 1%, because sight deposits would no longer earn interest.
        He finds that money and credit are uncorrelated in Swiss data.
        On deposit runs, he grants that avoiding them is "in theory, a major advantage", but argues that runs "may not be avoided", because they come from liabilities other than deposits, such as wholesale funding, as at Northern Rock in 2007 and in Iceland in 2008.<Cite source="bacchetta-2018-sovereign-money" />
    </p>
    <p>
        Several of his reasons are Swiss.
        Switzerland is a small open economy whose interest rates follow foreign rates, and its banks can easily shift positions with non-residents.
        Swiss banks already offered euro accounts that would keep paying interest, so deposits could leak there.
        And when he wrote, banks' reserves at the Swiss National Bank already exceeded 90% of the deposits in M1.<Cite source="bacchetta-2018-sovereign-money" />
        The US is a large, relatively closed economy that issues the main reserve currency, so the case here is that his estimate doesn't carry over to it directly.
        A second objection applies anywhere: activity may move to shadow banks, in a
        game of whack-a-mole
        with regulators.<Cite source="hanson-2016-banking-regulation" />
    </p>
    <p>
        The answer starts with what the objection is.
        It isn't that full reserve has been tried and failed; it is that no country has tried it, plus Bacchetta's cost and run critique.
        Shadow banking, and runs on liabilities other than deposits, are the gap a deposit-only design leaves open, and run-free banking closes it by
        taxing run-prone debt wherever it's issued.<Cite source="cochrane-2014-run-free" />
        And even Bacchetta grants that avoiding deposit runs is "in theory, a major advantage".<Cite source="bacchetta-2018-sovereign-money" />
        Every precedent so far failed politically, not on its technical merits.
        The Chicago Plan lost to political expediency, as "Where the idea comes from" describes,<Cite source="phillips-1992-chicago-plan" />
        and Swiss voters rejected an untested experiment, not a failed one.<Cite source="voto-2018-vollgeld" />
        That no country has run full reserve yet is a reason to phase it in carefully, starting from a tool the Fed already has.
        It isn't a reason never to start.
    </p>
</section>
