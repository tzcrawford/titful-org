<script lang="ts">
    import { resolve } from '$app/paths';
    import Cite from '$lib/components/ui-custom/Cite.svelte';
</script>

<section id="minimum-wage" class="scroll-mt-24">
    <h4>Good in direction, bad in practice</h4>
    <p>
        A minimum wage is a legal lower limit on hourly pay.
        Its direction is right: someone should be able to support themself on income from a full time job.
        The case against including it is that the law reaches the wage and nothing else.
        It can't supply the job, the hours, or the money to pay for them.
    </p>
    <p>
        So TITFUL proposes no minimum wage policy of any kind.
        It doesn't call for raising, cutting, or repealing the minimum wages that exist.
        It takes up the same aim, a fairer share for low-paid people, with universal basic income (UBI).
    </p>

    <h5>No lasting raise</h5>
    <p>
        A law can set the wage of a job, but it can't make anyone offer the job.
        Someone who keeps the same job and the same hours is better off, at least at first.
        Someone who is laid off, or never hired, is not.
    </p>
    <p>
        How many people that happens to is disputed.
        The most recent Congressional Budget Office (CBO) estimate found for this article, as of December 2026, is from December 2023.
        It covers a bill to raise the federal minimum to $17 an hour by 2029.
        CBO's average estimate was 0.7 million fewer people employed, with a one-third chance of a loss between zero and 0.5 million, and a one-third chance of one between 0.5 million and 1.4 million.<Cite
            source="cbo-2023-raise-the-wage-act"
        />
        It expected younger, less educated people to bear a disproportionate share of the loss.<Cite source="cbo-2023-raise-the-wage-act" />
    </p>
    <p>
        Published research is split too: many studies find job losses, while others find almost none.
        A 2022 paper gathered the main estimates from published US studies: 79% pointed to job losses, and 46% were both negative and statistically significant at the 5% level.<Cite
            source="neumark-shirley-2022-myth-or-measurement"
        />
        A 2019 paper followed 138 state increases and found the number of low-wage jobs essentially unchanged five years later.<Cite
            source="cengiz-dube-lindner-zipperer-2019-low-wage-jobs"
        />
    </p>
    <p>
        Counting jobs also misses part of the cost, because an employer can cut hours or stop hiring without firing anyone.
        After Seattle raised its minimum in 2015 and 2016, low-wage workers were no less likely to stay employed, but their hours fell, most of all for the less experienced, and fewer new workers were hired into low-wage jobs.<Cite
            source="jardim-2022-seattle-minimum-wage"
        />
        A US Department of Labor review in January 2024 rated the quality of the study's causal evidence low: the groups it compared may have differed beforehand, so other factors likely contributed.<Cite
            source="clear-2024-seattle-review"
        />
    </p>
    <p>
        The argument, then, is that a minimum wage can raise pay in the short term, for the people who keep their jobs and hours, but doesn't meaningfully raise the pay of low-paid people as a group in the long term.
    </p>

    <h5>The first job that never comes</h5>
    <p>
        A first job pays twice: in wages now, and in the experience that earns better wages later.
        When a higher minimum keeps a beginner from being hired, both are lost.
    </p>
    <p>
        The loss can last.
        One study's evidence suggests that people exposed to higher minimum wages when young earn less in their late 20s, and that the effect is worse for Black workers.<Cite
            source="neumark-nizalova-2007-longer-run"
        />
        Another looks at the federal increases of 2007 to 2009.
        In states where they raised the minimum most, the low-paid workers they targeted ended up with about $90 a month less in the first year than similar workers elsewhere, and about $140 a month less over the next two, partly through lost experience.<Cite
            source="clemens-wither-2019-great-recession"
        />
        That study covers the Great Recession, and its estimates are at the high end of the research.<Cite source="clemens-wither-2019-great-recession" />
    </p>

    <h5>No new money</h5>
    <p>
        A minimum wage tells a business to pay more without giving it anything more to pay with.
        The money has to come from somewhere: the owner's profit, the customers, or the workers, through fewer jobs or hours.
    </p>
    <p>
        Over time, much of it comes from customers.
        In its 2019 analysis of a $15 federal minimum, CBO assumed that owners would absorb half of the added labor cost in the first year, and only a quarter by the sixth, as they passed more of it on in prices.<Cite
            source="cbo-2019-minimum-wage"
        />
        A study of a large, lasting increase in Hungary found that consumers paid about 75% of it, and firm owners about 25%.<Cite
            source="harasztosi-lindner-2019-who-pays"
        />
    </p>
    <p>
        Low-paid people are customers too.
        A raise that comes back as higher prices is worth less than it looks on the pay slip, and people with no job pay those prices without getting the raise.
    </p>

    <h5>When prices fall</h5>
    <p>
        A minimum wage that is too high is bad for the economy: businesses hire less, and the lowest-paid workers are the first to be priced out.
        Falling prices can make a minimum too high with no political action at all.
        A business takes in less for everything it sells, but the least it can pay for an hour of work stays the same.
        In effect the minimum has gone up, and nobody voted for it.
    </p>
    <p>
        The federal minimum is fixed in dollars, so nothing adjusts it when prices fall.
        As of October 2024, 15 states and the District of Columbia tied theirs to inflation.<Cite source="crs-2024-state-minimum-wages" />
        That helps only where the formula can lower the minimum as well as raise it, as Missouri's law allows.<Cite source="crs-2024-state-minimum-wages" />
    </p>
    <p>
        Undoing the increase means lowering the minimum, which is hard to do politically: few legislators want to vote for a pay cut for the lowest-paid.
        It would also do harm, because it takes spending away when sales are already shrinking.
        Cuts are rare.
        From 2005 to 2021, the only OECD country whose minimum wage fell in money terms was Greece, which cut it by 22% between 2011 and 2012.<Cite
            source="oecd-2022-minimum-wages-inflation"
        />
    </p>
    <p>
        Japan shows what can happen when the minimum isn't cut.
        From the late 1990s its prices fell, and so did its median wage, but the legal minimum kept rising.
        Falling prices made it a heavier burden on employers than the raises alone would have.
        A discussion paper finds that the growing burden cost jobs among low-skilled, middle-aged women.<Cite
            source="kambayashi-kawaguchi-yamada-2010-japan-deflation"
        />
    </p>
    <p>
        Falling prices aren't far-fetched.
        The <a href={resolve('/pillars/full-reserve-banking')}>Full reserve banking</a> article explains when a shrinking population, or a fixed rule for the money supply, might bring them.
        As that article also explains, the evidence on whether a shrinking population lowers prices is split, and past gentle deflations mostly came without a depression.
    </p>

    <h5>A more sensible answer</h5>
    <p>
        <a href={resolve('/pillars/universal-basic-income')}>Universal basic income</a> is aimed at the same gap between low and high incomes.
        In the version TITFUL argues for, every adult gets the same check, and a progressive income tax takes it back as income rises.
    </p>
    <p>
        A UBI doesn't create money either.
        The difference is who pays.
        A minimum wage sends the bill to the businesses that hire low-paid workers, and to their customers.
        A UBI sends it to taxpayers, and asks more of them as their income rises.
        Hiring someone costs an employer no more than before, so a beginner is still worth taking on.
        The check also reaches people a minimum wage can't: those with too few hours, and those with no job at all.
    </p>
    <p>
        It has costs of its own.
        Work falls modestly: in the largest US trial of regular cash payments, reported in a working paper, recipients worked one to two fewer hours a week, and their labor force participation fell by about 4 percentage points.<Cite
            source="vivalt-2024-guaranteed-income-employment"
        />
        That trial didn't tax the payment back as earnings rose, so it likely understates the effect of a UBI that does.<Cite source="vivalt-2024-guaranteed-income-employment" />
        Nor is the check meant to be enough to live on alone.
        It adds to a wage, and leaves the wage to be settled between the worker and the employer.
    </p>

    <h5>The strongest objection</h5>
    <p>
        Minimum wages seem to work in some circumstances.
        They raise pay, and a 2019 review for the UK Treasury concludes that the job effects across US states are small, up to around 59% of the median wage.<Cite
            source="dube-2019-minimum-wage-review"
        />
        It reports similarly small effects in low-wage counties where the minimum reached 81% of the median.<Cite source="dube-2019-minimum-wage-review" />
        The United Kingdom aims for two-thirds of median pay, and in February 2026 its Low Pay Commission reported "no robust evidence" that recent increases had significantly reduced employment.<Cite
            source="low-pay-commission-2025-report"
        />
        CBO, even with its estimate of lost jobs, expected the 2023 bill to leave 0.4 million fewer people in poverty.<Cite
            source="cbo-2023-raise-the-wage-act"
        />
        A policy that helps many low-paid people at a small cost looks like one worth having.
    </p>
    <p>
        Much of that is fair.
        A moderate minimum may cost few jobs, and many of the people who keep theirs do gain.
        But a small change in the number of jobs doesn't show that the cost is small.
        It leaves out the hours cut, the experience a beginner never gets, and the higher prices everyone pays.
    </p>
    <p>
        The calm record also comes mostly from moderate levels and from years of rising prices, which wear a fixed minimum down by themselves.<Cite source="crs-2024-state-minimum-wages" />
        It says little about what a minimum caught by falling prices would do.
    </p>
    <p>
        The deeper answer is that the choice isn't between a minimum wage and nothing.
        A UBI reaches low-paid adults, and others besides, without putting a price on hiring them.
        A working teenager under 18 wouldn't get the check, but would still be as cheap to hire as before.
        If the aim is for people with little to have more, that is the more direct way to do it, and it is why UBI is one of the six and minimum wage isn't.
    </p>
</section>
