<script lang="ts">
    import { resolve } from '$app/paths';
    import Cite from '$lib/components/ui-custom/Cite.svelte';
</script>

<section id="laissez-faire-bargaining">
    <h4>What laissez-faire bargaining is</h4>
    <p>
        Laissez-faire bargaining means that workers and employers bargain, and workers unionize, with no government restrictions on either side and no mandated procedure.
        No one is barred from striking, no cooling-off period has to run out first, and no government body is required to step in to settle the dispute.
        Workers may strike and stay out as long as they choose.
        Employers may lock workers out, and they may fire strikers and hire replacements.
    </p>
    <p>
        The argument is symmetric, not pro-union.
        Today's rules hurt both sides, and removing them helps whichever side holds a real advantage that regulation now blocks: workers in some disputes, employers in others.
        Laissez-faire bargaining promises nothing about which way wages move.
    </p>

    <h4>Rules that block an advantage</h4>
    <p>
        When a dispute threatens an industry the government considers critical, federal law gives it two ways to override the bargaining.
        Under the Railway Labor Act, cooling-off periods bar rail and airline strikes while a mediation process runs, and Congress has legislated to settle rail disputes, as it did in 1970 when it imposed an agreement a union had rejected.<Cite
            source="crs-2022-rail-strike-legislation"
        />
        In other industries, the Taft-Hartley Act lets the President seek an 80-day injunction against a strike or lockout that would "imperil the national health or safety".<Cite
            source="crs-2023-taft-hartley-emergency"
        />
        The two cases below are recent uses of each tool, and they show it blocking each side: the 2022 rail dispute went against workers, and the most recent Taft-Hartley injunction went against employers.
    </p>
    <h5>The 2022 rail dispute</h5>
    <p>
        In 2022, four of the twelve rail unions rejected the tentative agreement.
        Congress imposed it anyway, with raises of 24% over five years and no paid sick days.<Cite source="freking-funk-2022-senate-rail-strike" />
        An amendment adding seven paid sick days won a majority in the Senate, 52 votes to 43, but it needed 60, and it failed.<Cite
            source="freking-funk-2022-senate-rail-strike"
        />
        During 2023, major railroads such as CSX and Union Pacific granted paid sick days anyway, union by union.<Cite
            source={['cnn-2023-csx-sick-days', 'union-pacific-2023-sick-leave']}
        />
        The case for laissez-faire bargaining reads this as a rule hiding a price: the workers' leverage was blocked in December, and within months the market moved toward what they had asked for.
    </p>
    <h5>The 2002 port lockout</h5>
    <p>
        The most recent Taft-Hartley injunction, in 2002, was against employers: 29 West Coast ports had locked out their dock workers, and the injunction ended the lockout.<Cite
            source="crs-2023-taft-hartley-emergency"
        />
    </p>
    <h5>What a stoppage costs</h5>
    <p>
        How much a stoppage costs depends on who estimates it.
        The railroads put the cost of a rail strike at about $2 billion a day.<Cite source="freking-funk-2022-senate-rail-strike" />
        An independent estimate, from Anderson Economic Group, put it at about $60–91 million a day for the first three days.<Cite
            source="ksat-2022-rail-strike-cost"
        />
        The two figures measure different things.
        Forecasts put the 2002 port lockout's cost at about $1.94 billion a day, and a peer-reviewed study found such forecasts "greatly exaggerated".<Cite
            source="hall-2004-port-lockout"
        />
    </p>
    <h5>Federal workers</h5>
    <p>
        Some workers can't strike at all.
        Anyone who strikes against the federal government can't hold a federal job, and striking is a crime punishable by up to a year and a day in prison.<Cite
            source="lii-18-usc-1918"
        />
        When air traffic controllers struck in August 1981, President Reagan fired 11,345 of them.<Cite source="aba-journal-2012-patco" />
    </p>
    <h5>Rules on each side</h5>
    <p>
        The National Labor Relations Act (NLRA) limits both sides in the private sector.
        Workers may not run secondary boycotts, strikes meant to make one employer stop doing business with another.
        Either side must give notice before ending or changing a contract, and workers must give 10 days' notice before striking at a health care facility.<Cite
            source="nlrb-right-to-strike"
        />
        The Supreme Court held in 1965 that employers may lock workers out after bargaining reaches an impasse, as long as there's no anti-union motive.<Cite
            source="american-ship-building-1965"
        />
        They may not fire workers striking over wages or conditions, called economic strikers, but they may permanently replace them;<Cite
            source="nlrb-right-to-strike"
        />
        workers striking over unfair labor practices can't be replaced.<Cite source="nlrb-right-to-strike" />
    </p>

    <h4>Why remove them</h4>
    <h5>Hidden costs</h5>
    <p>
        The case for laissez-faire bargaining is that these rules hide costs.
        A strike ban, a required timeline, or required effort on set bargaining tasks doesn't make either side's leverage go away.
        It keeps that leverage from being tested, so the price a strike or a lockout would reveal is never set.
        Mandated procedure is also often inefficient: the rail talks above ran for three years before Congress settled them.
        And strike bans exist where they do because workers in critical industries hold real leverage; a ban on a strike nobody could win would be unnecessary.
    </p>
    <h5>Replacing strikers</h5>
    <p>
        Under laissez-faire bargaining, employers may fire strikers and hire replacements.
        The case for allowing it is that negotiation then becomes less of a spectacle and more grounded in the workforce's needs and unity:
        a strike succeeds when the workers who walk out are hard to replace and stand together, not because a procedure makes the employer wait.
    </p>
    <h5>One union for everyone</h5>
    <p>
        Another rule binds workers to a single union.
        Once a majority of the employees in a bargaining unit selects a union, the NLRA makes it the exclusive representative of all the employees in that unit, including those who voted against it.<Cite
            source="lii-29-usc-159"
        />
        An individual employee may still present a grievance to the employer, but only the union bargains over the contract.<Cite source="lii-29-usc-159" />
        The law forbids some abuses, such as a union refusing to process a grievance because an employee has criticized union officials.<Cite
            source="nlrb-employer-union-obligations"
        />
        The case against exclusivity is that it can still be unfair: employees whose interests differ from the majority's, or from the union leadership's, are bound by the choices of the union meant to represent them, and they can't bargain for themselves or through another union instead.
        Under laissez-faire bargaining, no procedure decides that one union speaks for everyone, and workers may bargain through the union they choose, or on their own.
    </p>
    <h5>How markets find prices</h5>
    <p>
        The argument draws on how markets find prices elsewhere.
        Prediction markets, where traders bet on outcomes, are typically fairly accurate and beat most moderately sophisticated forecasting benchmarks.<Cite
            source="wolfers-zitzewitz-2004-prediction-markets"
        />
        Across 964 comparisons from 1988 to 2004, the Iowa Electronic Markets came closer to the election result than the polls 74% of the time.<Cite
            source="berg-nelson-rietz-2008-prediction-markets"
        />
        Markets like these have limits.
        One working paper estimates that about 25% of the historical trading volume on Polymarket, a prediction market, is wash trading: trades that inflate volume without anyone taking a position.<Cite
            source="sirolly-2025-wash-trading"
        />
        Whether that distorts its prices wasn't established.
        As of November 2026, Polymarket's app, regulated by the Commodity Futures Trading Commission, has been open to US iOS users since May 12, 2026,<Cite source="covers-2026-polymarket-ios" />
        and the Supreme Court hasn't yet acted on two petitions over sports event contracts.<Cite
            source={['scotus-2026-flaherty-kalshiex', 'scotus-2026-robinhood-dreitzer']}
        />
    </p>
    <p>
        The point for bargaining is the mechanism, the argument goes.
        When people with something at stake can act on what they know, prices tend to reflect it.
        A strike or a lockout is that action, and a rule that forbids it, delays it, or settles it from outside keeps the price of labor from being found.
    </p>

    <h4>Offshoring and automation</h4>
    <p>
        The case for laissez-faire bargaining goes further.
        When bargaining rules hide what labor really costs, labor has no honest price to set against offshoring and automation.
        In this argument, trade policy, combined with micromanaged bargaining, made offshoring a credible threat to domestic labor.
    </p>
    <p>
        Trade and technology each have measured effects.
        Granting China permanent normal trade relations in 2000 is linked to US manufacturing job losses, mainly because it removed uncertainty about future tariffs.<Cite
            source="pierce-schott-2014-manufacturing-decline"
        />
        Chinese import competition cut manufacturing jobs and wages in exposed areas, with a commonly cited total of about 2 million jobs from 1997 to 2011.<Cite
            source="autor-dorn-hanson-2016-china-shock"
        />
        Each additional robot per 1,000 workers cut local employment by about 0.2 percentage points and wages by about 0.42%.<Cite
            source="acemoglu-restrepo-2020-robots"
        />
        These estimates come from different methods, so they don't add up to shares of the decline.
    </p>
    <p>
        On unions and offshoring, the study with the strongest causal design, a working paper from Denmark, finds the reverse of the argument: the threat of offshoring weakens unions.<Cite
            source="munch-olney-2024-offshoring-unions"
        />
        The US evidence on unions and investment is narrower.
        After a union is certified, investment falls about as much as it would after a corporate tax increase of 30 to 33 percentage points,<Cite
            source="fallick-hassett-1999-union-certification"
        />
        and unionization reduces patenting.<Cite source="bradley-kim-tian-2017-unions-innovation" />
        Those findings concern unionization itself, not the rules around bargaining.
    </p>

    <h4>Why unions declined</h4>
    <p>
        As of November 2026, the latest figures show 10.0% of US workers in unions in 2025: 5.9% in the private sector and 32.9% in the public sector.<Cite
            source="bls-2026-union-members"
        />
        In 1983, the first year with comparable figures, the share was 20.1%.<Cite source="bls-2026-union-members" />
    </p>
    <p>
        The decline didn't come from lobbying or law alone.
        From 1973 to 1998, most of the private-sector decline came from employment growing faster in nonunion firms than in union ones, and changes in organizing had a relatively small effect.<Cite
            source="farber-western-2000-union-decline"
        />
    </p>

    <h4>Questions left open</h4>
    <p>
        The full list of rules laissez-faire bargaining removes is open.
        This article argues the rules the evidence covers: strike bans, cooling-off periods, and the rules on replacing strikers.
        Bargaining law also mandates other things, such as tasks each side must carry out while bargaining and the subjects they must bargain over.
        Which of those to remove is a design choice.
        Removing more leaves more of each outcome to the parties' real leverage; removing fewer keeps procedures that both sides now plan around.
    </p>

    <h4>The strongest objection</h4>
    <p>
        Many labor markets are concentrated, with few employers hiring for a given job in a given place.
        Employers there hold wage-setting power: a review of the evidence finds considerable monopsony power in labor markets,<Cite
            source="manning-2021-monopsony"
        />
        and moving from the 25th to the 75th percentile of concentration goes with about 17% lower posted wages.<Cite
            source="azar-marinescu-steinbaum-2022-concentration"
        />
        Remove the rules, and employers in those markets may gain more than workers.
    </p>
    <p>
        The remedy for concentrated employers is to break up the concentration, which is the case of
        <a href={resolve('/pillars/trust-busting')}>Trust busting</a>.
        Laissez-faire bargaining is meant to work alongside it.
    </p>
    <p>
        And laissez-faire bargaining removes the machinery on both sides, so leverage reflects real market power rather than which rules apply.
        Some of today's rules favor employers: the NLRA's ban on secondary boycotts,<Cite source="nlrb-right-to-strike" />
        the federal strike ban,<Cite source="lii-18-usc-1918" />
        and the Taft-Hartley injunctions that halt strikes for a cooling-off period.<Cite source="crs-2023-taft-hartley-emergency" />
        Removing them gives workers in concentrated markets leverage they now lack.
        Other rules bind employers: the limits on lockouts,<Cite source="american-ship-building-1965" />
        the same Taft-Hartley injunction power, which cuts both ways: it halts strikes, and it ended the 2002 port lockout,<Cite source="crs-2023-taft-hartley-emergency" />
        and the ban on firing economic strikers.<Cite source="nlrb-right-to-strike" />
        Replacement goes the other way: employers may already permanently replace economic strikers, and under laissez-faire bargaining they may also fire them.
    </p>
    <p>
        None of this promises which way wages move.
        Nor is it a return to the era before the NLRA, which wasn't laissez-faire either: the state sided with employers.
        The Pullman strike of 1894 was met with a federal court injunction against the union and ended by more than 14,000 local, state, and federal forces, including Army troops.<Cite
            source="hannon-2010-pullman"
        />
        The rules then favored one side, and the rules now favor each side in turn; the case for laissez-faire bargaining is to remove them for both.
    </p>
</section>
