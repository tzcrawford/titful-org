<script lang="ts">
    import { resolve } from '$app/paths';
    import Cite from '$lib/components/ui-custom/Cite.svelte';
</script>

<section id="universal-basic-income">
    <h4>What universal basic income is</h4>
    <p>
        Universal basic income (UBI) is a regular check from the government to every adult, and proposals for it differ.
        The version argued for here is that every adult gets the same check, and a progressive income tax takes it back as income rises.
        Someone with no income keeps the whole check.
        As income rises, more of it is taxed back, until past a break-even point a person pays in more than the check brings.
        The check reaches everyone; the tax decides who keeps it.
    </p>
    <p>
        That design is a negative income tax made universal.
        Other proposals set the check, the tax, or what it replaces differently, and supporters of UBI can reasonably disagree with this one.
        A negative income tax guarantees an income to someone who earns nothing and withdraws it as earnings rise.
        Milton Friedman proposed one in 1962,<Cite source="moffitt-2003-negative-income-tax" />
        and later suggested a guarantee of $3,600 a year for a family of four, in 1978 dollars, withdrawn at 50%: each dollar earned cut the benefit by 50 cents, until it reached zero at $7,200.<Cite
            source="moffitt-2003-negative-income-tax"
        />
        In its simplest form, a negative income tax keeps that one rate on every dollar of income, even after the benefit is gone.
        That makes it equivalent, in an accounting sense, to a UBI paid for with a flat tax: the same percentage of every dollar of income, for everyone.<Cite
            source="hoynes-rothstein-2019-ubi"
        />
    </p>
    <p>
        The version argued for here uses a progressive income tax instead, with rates that rise with income.
        A more progressive tax raises the income at which a person stops coming out ahead and puts higher taxes on the highest incomes.<Cite
            source="hoynes-rothstein-2019-ubi"
        />
        The check goes to everyone, not only to people below an income line, and the clawback runs through the tax system.
    </p>
    <p>
        The check isn't meant to be enough to live on without working.
        It sits alongside earnings rather than replacing them.
        It is also a response to economic inequality, not a fix for its cause.
        It redistributes income after inequality arises and does nothing about how it arises; the other pillars take up the rules that shape that.
    </p>

    <h4>Why it matters</h4>
    <p>
        The case for this version of UBI is that it redistributes wealth without distorting prices.
        A check that can be spent on anything doesn't tell the market what to make or what to charge.
    </p>
    <p>
        Targeted subsidies do the opposite, the argument goes.
        A subsidy tied to one purchase raises what buyers can pay for that one thing without raising what sellers supply, so sellers can raise their prices to match.
        College is the familiar example: in this argument, grants and federal loans raised what students could pay, and tuition rose to absorb them.
        A universal check carries no such signal, because it isn't tied to any purchase.
    </p>
    <p>
        The case also rests on a gap in who can afford to fail.
        The rich can start something, fail, and be fine.
        People born poor can work for years and still struggle to reach the middle class, because one setback can cost them what little they have.
        The argument for UBI is that a check everyone receives levels that field somewhat.
        It doesn't make anyone rich, and the evidence below doesn't show it raising net worth, but it means a setback no longer starts from nothing.
    </p>

    <h4>Paying for it</h4>
    <p>
        As of November 2026, paying every US adult $500 a month would cost about $1.62 trillion a year, 23% of federal outlays in fiscal year 2025.<Cite
            source={['aaf-2025-fy2025-deficit', 'census-2026-national-population']}
        />
        That counts adults only, about 269.8 million on July 1, 2025.<Cite source="census-2026-national-population" />
    </p>
    <p>
        Most of that money doesn't stay out.
        With a clawback, people with higher incomes pay much or all of their check back in tax, so the net cost is far below the gross.
        One estimate, for a design paying $16,000 per adult and $8,000 per child with a 50% clawback, puts the net cost at $784 billion, 2.67% of GDP in 2024, and the gross cost at about six times that: the net cost is about one-sixth of the gross.<Cite
            source="rossbach-widerquist-2025-falling-cost"
        />
        That design also pays children, unlike the adult-only figures above, and the estimate comes from one research group.
    </p>
    <p>
        The programs a UBI could replace pay for only part of it.
        Using 2017 data, Hoynes and Rothstein find that if Social Security, Medicare, and Medicaid stay, the remaining transfer programs would cover only about one-fifth of the cost of a $12,000-a-year UBI for every adult.<Cite
            source="hoynes-rothstein-2019-ubi"
        />
        Tax increases have to do most of the work.
        The net figure above counts the checks that higher earners pay back through the clawback, which is itself the largest part of that tax increase, and the one-fifth and one-sixth estimates cover different designs.
    </p>
    <p>
        The table lists programs a UBI could replace, with their latest annual federal cost as of November 2026.
        It picks none of them.
        The 2025 budget law, P.L. 119-21, has already cut SNAP and Medicaid, so that law's cuts are the baseline: some of the money a UBI would draw on is already gone.
    </p>
    <div class="overflow-x-auto">
        <table class="my-4 w-full text-left text-sm">
            <thead>
                <tr class="border-b border-border">
                    <th class="py-2 pr-4 align-bottom font-semibold">Program</th>
                    <th class="py-2 pr-4 align-bottom font-semibold">Latest annual federal cost</th>
                    <th class="py-2 align-bottom font-semibold">Note</th>
                </tr>
            </thead>
            <tbody>
                <tr class="border-b border-border align-top">
                    <td class="py-2 pr-4">Supplemental Nutrition Assistance Program (SNAP)</td>
                    <td class="py-2 pr-4">$101.7 billion in fiscal year 2025<Cite source="usda-ers-2026-food-assistance-fy2025" /></td>
                    <td class="py-2">The 2025 law cuts it by about $187 billion over 10 years.<Cite source="crs-2025-snap-pl-119-21" /></td>
                </tr>
                <tr class="border-b border-border align-top">
                    <td class="py-2 pr-4">Refundable tax credits: the Earned Income Tax Credit (EITC), the Child Tax Credit, and ACA premium credits</td>
                    <td class="py-2 pr-4">
                        $225 billion<Cite source="aaf-2025-fy2025-deficit" />
                        or $356 billion<Cite source="pgpf-2025-refundable-tax-credits" />
                        in fiscal year 2025
                    </td>
                    <td class="py-2">
                        Disputed: the two sources' totals differ, and this article doesn't settle which is right.
                        The enhanced ACA premium credits expired at the end of 2025.<Cite source="kff-2026-marketplace-subsidy-changes" />
                    </td>
                </tr>
                <tr class="border-b border-border align-top">
                    <td class="py-2 pr-4">Federal rental assistance</td>
                    <td class="py-2 pr-4">$68–78 billion<Cite source="pgpf-2025-housing-support" /></td>
                    <td class="py-2">Counts differ by source.</td>
                </tr>
                <tr class="border-b border-border align-top">
                    <td class="py-2 pr-4">Supplemental Security Income (SSI)</td>
                    <td class="py-2 pr-4">$65.0 billion in calendar year 2025<Cite source="ssa-2026-ssi-annual-report" /></td>
                    <td class="py-2">Serves disabled and older people.</td>
                </tr>
                <tr class="border-b border-border align-top">
                    <td class="py-2 pr-4">Low Income Home Energy Assistance Program (LIHEAP)</td>
                    <td class="py-2 pr-4">About $4.1 billion in fiscal year 2025<Cite source="liheap-clearinghouse-2025-ocs-resources" /></td>
                    <td class="py-2"></td>
                </tr>
                <tr class="border-b border-border align-top">
                    <td class="py-2 pr-4">Temporary Assistance for Needy Families (TANF)</td>
                    <td class="py-2 pr-4">A fixed block grant<Cite source="nyosc-2025-tanf" /></td>
                    <td class="py-2"></td>
                </tr>
                <tr class="align-top">
                    <td class="py-2 pr-4">Medicaid</td>
                    <td class="py-2 pr-4">No confirmed figure for the federal share in fiscal year 2025</td>
                    <td class="py-2">
                        The 2025 law cuts Medicaid and the Children's Health Insurance Program by about $990 billion over 10 years.
                        The Congressional Budget Office (CBO) expects the law to leave about 10 million more people uninsured in 2034, or about 15 million counting the expired ACA credits.<Cite
                            source="georgetown-ccf-2025-cbo-coverage"
                        />
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
    <p>
        The budget is already in deficit.
        Fiscal year 2025 ended with a deficit of $1.8 trillion,<Cite source="aaf-2025-fy2025-deficit" />
        and as of November 2026, CBO projects deficits of 5.8% of GDP in 2026, rising to 6.7% in 2036.<Cite source="cbo-2026-budget-outlook-testimony" />
    </p>
    <p>
        So the case here is for a balanced budget: the UBI is paid for by tax increases plus replacing targeted programs, not by borrowing.
        The argument is that a deficit-funded UBI would be credit expansion, as the
        <a href={resolve('/pillars/full-reserve-banking')}>Full reserve banking</a>
        article uses the term: spending backed by new debt rather than by anything yet earned.
        That article argues that credit expansion favors people who already hold financial assets, which would work against the very people a UBI is meant to help.
    </p>
    <p>
        The tax that pays for it is uniform.
        Uniform here means the same rules for every industry and every taxpayer: no industry is singled out, AI firms included, and no person or company is named as a payer.
        The case is that a tax aimed at one industry distorts that industry's prices, the same way a targeted subsidy does.
    </p>

    <h4>The amount</h4>
    <p>
        The amount is open, and this article proposes none.
        The table sets out three options, as of November 2026, with each one's gross cost for adults only<Cite
            source={['aaf-2025-fy2025-deficit', 'census-2026-national-population']}
        />
        and how it compares with what health coverage costs: an ACA benchmark silver plan for a 40-year-old in 2027, about $8,440 a year,<Cite
            source="kff-2026-aca-2027-open-enrollment"
        />
        and average employer premiums in 2026, $9,804 a year for single coverage<Cite source="fierce-2026-employer-premiums" />
        and $28,303 for a family.<Cite source="kff-2026-employer-family-premiums" />
    </p>
    <div class="overflow-x-auto">
        <table class="my-4 w-full text-left text-sm">
            <thead>
                <tr class="border-b border-border">
                    <th class="py-2 pr-4 align-bottom font-semibold">Monthly amount</th>
                    <th class="py-2 pr-4 align-bottom font-semibold">Gross cost a year</th>
                    <th class="py-2 pr-4 align-bottom font-semibold">Share of fiscal year 2025 federal outlays</th>
                    <th class="py-2 align-bottom font-semibold">Compared with coverage costs</th>
                </tr>
            </thead>
            <tbody>
                <tr class="border-b border-border align-top">
                    <td class="py-2 pr-4">$250 ($3,000 a year)</td>
                    <td class="py-2 pr-4">$809 billion</td>
                    <td class="py-2 pr-4">11.5%</td>
                    <td class="py-2">The ACA plan costs 2.8 times as much, employer single coverage 3.3 times, and family coverage 9.4 times.</td>
                </tr>
                <tr class="border-b border-border align-top">
                    <td class="py-2 pr-4">$500 ($6,000 a year)</td>
                    <td class="py-2 pr-4">$1.62 trillion</td>
                    <td class="py-2 pr-4">23.1%</td>
                    <td class="py-2">The ACA plan costs 1.4 times as much, employer single coverage 1.6 times, and family coverage 4.7 times.</td>
                </tr>
                <tr class="align-top">
                    <td class="py-2 pr-4">$1,000 ($12,000 a year)</td>
                    <td class="py-2 pr-4">$3.24 trillion</td>
                    <td class="py-2 pr-4">46.2%</td>
                    <td class="py-2">Covers the ACA plan or employer single coverage; family coverage costs 2.4 times as much.</td>
                </tr>
            </tbody>
        </table>
    </div>
    <p>
        A smaller check needs smaller tax increases but leaves health coverage further out of reach.
        A larger check costs more, and keeping its net cost down takes a steeper clawback, which Hoynes and Rothstein note adds a further disincentive to work.<Cite
            source="hoynes-rothstein-2019-ubi"
        />
    </p>

    <h4>Work</h4>
    <p>
        Work falls modestly.
        In the largest US trial, run by OpenResearch in Illinois and Texas from 2020 to 2023, 1,000 low-income adults received $1,000 a month for three years.<Cite
            source="vivalt-2024-guaranteed-income-employment"
        />
        Their labor force participation fell by about 4 percentage points (3.9 or 4.2, depending on the version of the paper), they worked 1 to 2 fewer hours a week, and their partners cut their hours by a similar amount.<Cite
            source="vivalt-2024-guaranteed-income-employment"
        />
        The authors call it a moderate effect.<Cite source="vivalt-2024-guaranteed-income-employment" />
    </p>
    <p>
        In Finland's 2017–2018 experiment, 2,000 unemployed people received €560 a month, tax-free, with no requirement to look for work.<Cite
            source="verho-2021-removing-welfare-traps"
        />
        Employment rose by 1.5 days in the first year, not a significant change, and by 6.6 days in the second, a result that a benefit reform that year confounds.<Cite
            source="verho-2021-removing-welfare-traps"
        />
        Alaska's Permanent Fund Dividend, a universal and permanent annual payment, didn't reduce employment, and part-time work rose by 1.8 percentage points.<Cite
            source="jones-marinescu-2022-alaska"
        />
    </p>
    <p>
        None of these phased the payment out as earnings rose, so they likely understate the work effect of a clawback.
        The closer test is the negative income tax experiments of the 1970s.
        From 1968 to 1980, the US and Canadian governments ran five experiments in which income guarantees were taxed back as earnings rose.<Cite
            source="widerquist-nit-experiments"
        />
        Work fell by 0.5% to 9% for husbands, 0% to 27% for wives, and 15% to 30% for single mothers, larger in percentage terms for wives and single mothers partly because they worked fewer hours to begin with.<Cite
            source="widerquist-nit-experiments"
        />
        How to read the results is disputed, partly because some earnings were underreported.<Cite source="burtless-1986-work-response" />
        Still, the effects were larger for second earners and single mothers.
        For a $12,000-a-year UBI with no phase-out, Hoynes and Rothstein estimate that hours worked would fall by 1.6% to 3.3%.<Cite
            source="hoynes-rothstein-2019-ubi"
        />
    </p>
    <p>
        A UBI also isn't a way to get rich.
        In the OpenResearch trial, recipients' spending rose, their assets rose modestly, and their debt rose to match, so their net worth was roughly unchanged.<Cite
            source="bartik-2024-cash-transfers-balance-sheets"
        />
    </p>

    <h4>Health coverage</h4>
    <p>
        As of November 2026, an ACA benchmark plan or employer coverage costs 1.4 to 4.7 times a $500-a-month UBI, which pays $6,000 a year.
        An ACA benchmark silver plan for a 40-year-old costs about $703 a month in 2027, about $8,440 a year.<Cite source="kff-2026-aca-2027-open-enrollment" />
        Employer coverage averaged $9,804 a year for a single worker<Cite source="fierce-2026-employer-premiums" />
        and $28,303 for a family in 2026.<Cite source="kff-2026-employer-family-premiums" />
        Medicaid costs $7,909 per enrollee on average, and more than $20,000 for older and disabled enrollees.<Cite
            source="kff-2025-medicaid-spending-per-enrollee"
        />
        The enhanced ACA premium credits expired at the end of 2025 and hadn't been restored for 2027 as of November 2026.<Cite
            source={['kff-2026-marketplace-subsidy-changes', 'kff-2026-aca-2027-open-enrollment']}
        />
    </p>
    <p>
        Low-income adults are very sensitive to price.
        In Massachusetts, take-up fell about 25% for each $40 a month added to the premium, and the authors estimate that even with premiums at 10% of cost, at least 20% of eligible adults would stay uninsured.<Cite
            source="finkelstein-hendren-shepard-2019-massachusetts"
        />
    </p>
    <p>
        There are two ways to handle health subsidies, and this article picks neither.
    </p>
    <h5>Merging them into the UBI</h5>
    <p>
        The case for merging is that price should matter for the care people receive, and that pooling risk happens in the insurance plan, not in the check.
        People would still buy plans that pool risk, and the ACA's rules and oversight of those plans would stay.
        Merging can take more than one form: the check can rise to cover a benchmark plan, or a benchmark premium can be deducted from the check, with enrollment automatic.
    </p>
    <p>
        The evidence against it is about take-up.
        Besides the Massachusetts result, people value Medicaid at less than it costs: in the published Oregon study, recipients valued it at $0.50 to $1.20 per dollar of the resource cost of providing it, partly because much of Medicaid's cost replaces care that hospitals would otherwise give unpaid.<Cite
            source="finkelstein-hendren-luttmer-2019-value-of-medicaid"
        />
        Cash in place of coverage can leave more people uninsured, unless enrollment stays automatic.
    </p>
    <h5>Keeping them separate</h5>
    <p>
        Medicaid and ACA subsidies stay outside the UBI, and coverage works as it does today.
        That avoids the take-up risk above and keeps the check smaller than one that has to buy a plan.
        It also keeps a targeted subsidy of the kind the case for UBI argues against, and leaves health coverage exposed to cuts like the 2025 law's.
    </p>

    <h4>Questions left open</h4>
    <p>
        Four design choices are open: the amount, health coverage, how the clawback is collected, and which programs a UBI replaces.
    </p>
    <h5>The amount</h5>
    <p>
        The table under "The amount" sets out three options.
        A smaller check costs less and needs smaller tax increases; a larger one comes closer to paying for coverage but needs larger tax increases or a steeper clawback.
    </p>
    <h5>Health coverage</h5>
    <p>
        Merging health subsidies into the UBI puts a price on care but risks lower take-up; keeping them separate protects coverage but keeps a targeted subsidy.
        "Health coverage" sets out both.
    </p>
    <h5>Collecting the clawback</h5>
    <p>
        The principle is fixed: the check is taxed back through a progressive income tax as income rises.
        How to collect it is open, and the US has a record with both main options.
        One is withholding during the year.
        The US once let workers receive the EITC in advance through their paychecks; few eligible people used it, noncompliance was high, and it was repealed after 2010.<Cite
            source={['gao-2007-advance-eitc', 'tax-foundation-2010-advance-eitc']}
        />
        The other is repayment at the end of the year.
        As of November 2026, ACA enrollees repay the full excess of their advance premium credits from tax year 2026, with no cap.<Cite source="irs-2026-ptc-repayment-caps" />
        Withholding spreads the clawback across the year but depends on estimating income in advance; year-end repayment settles on actual income but can leave a large bill.
    </p>
    <h5>Which programs it replaces</h5>
    <p>
        Replacing more programs lowers the tax increase needed but risks the losses the strongest objection describes.
        Replacing fewer keeps targeted help in place but leaves more of the cost to taxes.
        The table under "Paying for it" lists the candidates.
    </p>

    <h4>The strongest objection</h4>
    <p>
        The programs a UBI could replace fund only a fraction of it.
        Cutting them could pay for only a very small UBI, and Hoynes and Rothstein write that such a UBI
        "would not come close to making up for the loss of the existing transfers to the disabled or to low-income families with children".<Cite
            source="hoynes-rothstein-2019-ubi"
        />
    </p>
    <p>
        That holds for a UBI paid for mainly by cutting programs, which isn't the design here.
        Funded by progressive taxes, the same authors write,
        "a generous UBI, with needed revenue funded by a progressive tax, would increase the absolute size of transfers to the bottom".<Cite
            source="hoynes-rothstein-2019-ubi"
        />
        Its net cost is far below its gross cost, about one-sixth in one estimate.<Cite source="rossbach-widerquist-2025-falling-cost" />
        And work falls only modestly: Alaska's dividend didn't reduce employment.<Cite source="jones-marinescu-2022-alaska" />
    </p>
    <p>
        The cost that remains is real.
        The tax increases are large, and the clawback works like a higher tax rate on earnings, which is where the work effects of a taxed-back design come from.
        The case for UBI is that this cost buys redistribution that doesn't distort prices, paid for without borrowing.
    </p>
</section>
