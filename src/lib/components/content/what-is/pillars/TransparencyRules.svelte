<script lang="ts">
    import { resolve } from '$app/paths';
    import Cite from '$lib/components/ui-custom/Cite.svelte';
</script>

<section id="transparency-rules">
    <h4>What transparency rules are</h4>
    <p>
        By this, we mean mandated transparency in a number of fields:
    </p>
    <ul class="list-disc">
        <li>How money is spent or invested by publicly traded companies. This is especially in response to circular investment among AI companies.</li>
        <li>Government operations, like policies in the alphabet agencies, and the decisions behind them. That includes the central bank, elections, and committees that meet behind closed doors.</li>
        <li>Who pays for political campaigns and ballot initiatives.</li>
        <li>How data is sourced and used in systems like artificial intelligence, surveillance, and social media.</li>
    </ul>
    <p>
        This appears to be a very popular political position among most people, so it does not require as much argument here.
        But it is not in the interest of our politicians to implement such policy.
    </p>
    <p>
        One rule runs through all of these fields: disclosure scales with power, and with the risk an actor imposes on others.
        It works when someone with power must act on it: a supervisor, an auditor, a court, or a voter.
        Publishing a fact and hoping isn't enough, so transparency rules pair disclosure with consequences.
    </p>

    <h4>Why it matters</h4>
    <p>
        People carry risks that they didn't take and can't see.
        In March 2023, depositors pulled more than $40 billion out of Silicon Valley Bank (SVB) in a single day, and the bank failed the next.<Cite
            source="fed-2023-svb-review"
        />
        The panic threatened other banks, and the families and businesses that depend on them for credit,<Cite source="fed-2023-svb-review" />
        so the federal government stepped in to protect every depositor.<Cite source="treasury-2023-joint-statement" />
        One bank's bad bets had become everyone's problem.
    </p>
    <p>
        The losses behind the panic had been building for a year, but the figure meant to show the bank's strength left them out.
        In 2019, the Federal Reserve had relaxed its requirements for banks of SVB's size.
        Under the earlier rules, SVB would have had to count losses on part of its securities against its capital, and it would have fallen short of a liquidity requirement months before the run.<Cite
            source="fed-2023-svb-review"
        />
        Either one would have pressed the bank to act while there was still time.
        But the relaxed rules hadn't accounted for the chance that a bank of SVB's size could endanger the wider banking system,<Cite source="fed-2023-svb-review" />
        and most people learned of the danger only when it failed.
    </p>
    <p>
        The same gap opens wherever power is hidden from the people it affects.
        It starts with companies whose debts are tangled together, where the next SVB could be building.
        It continues with the central bank that steps in when such risks go bad, and with the donors who help choose the politicians in charge of both.
        It ends closest to home, with the companies that collect data on nearly everyone.
    </p>
    <p>
        In each case, the reason to demand disclosure is what an actor can do to other people.
        That is why the rule scales.
        A bank whose failure would spread has given the public a reason to look inside, and the more damage it could do, the stronger the reason.
        Where there is no such power, there is nothing for the public to check, and privacy wins by default.
    </p>

    <h4>Hidden risk: AI circular investment</h4>
    <p>
        Suppose a chip maker invests in an AI company, and the AI company spends the money on the chip maker's chips.
        The chip maker reports a sale, the AI company looks well funded, and both appear to be growing.
        But the seller paid for part of its own demand.
        That is circular financing: one company supports another on the expectation that the money comes back as purchases.<Cite
            source="crs-2026-circular-finance"
        />
    </p>
    <p>
        The support can also be a promise.
        An AI company borrows to buy chips, and the chips are the collateral for the loan.
        The chip maker guarantees the lender that the chips will hold a certain value, so the loan goes through and the chips get sold.
        The Federal Reserve's November 2026 Financial Stability Report describes both arrangements, often used together.<Cite
            source="fed-2026-financial-stability-report"
        />
    </p>
    <p>
        Suppliers finance customers in many industries, and it can work well.
        It depends on customers outside the circle eventually paying enough to support it.
        If they don't, the chip maker is hit from several sides at once: its stake loses value, its sales fall, and its guarantees come due just when it is least able to pay.<Cite
            source="bis-2026-circular-ai"
        />
        In the telecom boom of the late 1990s, equipment makers such as Lucent and Nortel financed the network operators that bought from them.
        When the operators' revenue fell short, the equipment makers lost both the loans and the sales.<Cite source="bis-2026-circular-ai" />
    </p>
    <p>
        The losses wouldn't stay inside the industry.
        Mutual funds, pension funds, and insurance companies hold most of the debt on the largest technology firms' books.<Cite
            source="fed-2026-financial-stability-report"
        />
        The Fed notes that those firms "may absorb losses in the event of a future downturn, mitigating their effects on the rest of the financial system", but also that their "economic exposure to such a downturn may be substantially larger than suggested by their on-balance-sheet liabilities".<Cite
            source="fed-2026-financial-stability-report"
        />
        That is a risk, not a forecast.
        The trouble is that outsiders can't tell how large it is: the Bank of England calls AI financing "increasingly complex, circular and opaque".<Cite
            source="boe-2026-financial-stability-report"
        />
    </p>
    <h5>What the law already requires</h5>
    <p>
        Public companies in the United States have to disclose a great deal, and much of what is known about these deals comes from their filings.
        A company must report the most that it could lose on a guarantee, even when it thinks that paying out is unlikely,<Cite source="pwc-2025-guarantees" />
        and the most that it could lose on a venture that it shares with others.<Cite source="pwc-2025-vie-disclosure" />
        Since 2002, the law has also called for every material off-balance-sheet arrangement to be disclosed.<Cite source="usc-15-78m" />
        The Securities and Exchange Commission (SEC) enforces those rules, and in October 2026 its enforcement director said that it is examining what AI companies disclose.<Cite
            source="paul-weiss-2026-sec-ai"
        />
    </p>
    <p>
        But the rules look at one company at a time, and a circle runs through several.
        An enforcer can hold companies only to the rules as written, and rules written for one kind of deal miss the next.
    </p>
    <h5>Where the rules fall short</h5>
    <p>
        To judge the risk, an investor, a lender, or a pension fund needs to know who is exposed to whom.
        The AI deals show several ways that the current rules can leave that question unanswered.
        These are examples, not a full list:
    </p>
    <ul class="list-disc">
        <li>
            <strong>A major customer can go unnamed.</strong>
            Accounting rules make a company say when a single customer brings in 10% or more of its revenue, but not who that customer is.<Cite
                source="pwc-2026-major-customers"
            />
            The SEC used to require such a customer's name if losing it would do the company serious harm.<Cite source="ecfr-2020-item-101" />
            In 2020, it replaced that rule with a general duty to describe any material dependence on customers, which leaves the company to judge whether to name them.<Cite
                source="sec-2020-item-101"
            />
            For revenue that is promised but not yet earned, the accounting rules ask for the total and the timing, not for who promised it.<Cite
                source="pwc-2025-revenue-disclosures"
            />
            So Oracle could report $664 billion in contracted future revenue as of August 31, 2026, without naming OpenAI in that quarter's filing,<Cite
                source="oracle-2026-10q"
            />
            though OpenAI has committed $317 billion to it, as the Congressional Research Service reported in November 2026.<Cite
                source="crs-2026-circular-finance"
            />
        </li>
        <li>
            <strong>A large exposure can stay off the balance sheet.</strong>
            A company counts a shared venture's debts as its own only if it has the power to direct the venture's main activities as well as a significant share of the gains or losses.<Cite
                source="pwc-2024-primary-beneficiary"
            />
            If it carries the risk without that power, the debts stay off its books.
            Meta reports, as of September 30, 2026, up to $68.4 billion of possible losses from data-center ventures that it doesn't consolidate, and it records no liability for its guarantees to them because it judges a payout not probable.<Cite
                source="meta-2026-10q"
            />
            The rules did get that figure published, but in the notes.
            The SEC used to require a separate section on off-balance-sheet arrangements, and since 2021 it has let companies work them into a broader discussion instead.<Cite
                source="sec-2021-mda"
            />
            As with SVB, the risk is on record but missing from the number that people look at first.
        </li>
        <li>
            <strong>Two ties to one company don't have to be shown together.</strong>
            Dealings with a company that counts as a related party must be disclosed as such,<Cite source="pwc-2024-related-parties" />
            but a stake below 20% is generally presumed too small to give an investor significant influence.<Cite source="kpmg-2026-equity-method" />
            In August 2026, Nvidia gave guarantees capped at $105 billion to support leases for its customer OpenAI,<Cite
                source={['nvidia-2026-10q', 'snider-2026-nvidia-guarantee']}
            />
            and it had also, as reported in February 2026, invested $30 billion in OpenAI.<Cite source="toms-hardware-2026-openai-round" />
            The filing that discloses the guarantees doesn't name the investment,<Cite source="nvidia-2026-10q" />
            so it takes a press report to see the circle.
        </li>
        <li>
            <strong>The company in the middle may not report at all.</strong>
            A company has to file public reports once it sells shares to the public or enough people hold them, such as 2,000 holders of record,<Cite
                source="usc-15-78l"
            />
            not once enough other companies depend on it.
            Many of the AI firms in these arrangements are private and may disclose little.<Cite source="bis-2026-circular-ai" />
        </li>
    </ul>
    <h5>What should change</h5>
    <p>
        The goal is broader than any one of these gaps.
        Whatever form a deal takes, outsiders should be able to see who is exposed to whom and by how much, and someone should have the duty to act on it.
        A rule that only lists today's arrangements invites companies to invent new ones, so the test should be the risk itself, not the label on the contract.
    </p>
    <p>
        That means building on the rules that exist, not starting over.
        Applied to the examples above, it could look like this:
    </p>
    <ul class="list-disc">
        <li>
            <strong>Name the customer.</strong>
            The SEC could bring back the duty to name any customer that a company can't afford to lose, and apply it to revenue that is promised as well as revenue already earned.
        </li>
        <li>
            <strong>Put the exposures in one place.</strong>
            Guarantees, leases that haven't started, and possible losses from shared ventures could appear in a single table beside the balance sheet, with who is on the other side of each.
        </li>
        <li>
            <strong>Show every tie to the same company together.</strong>
            A company that invests in, lends to, or guarantees its own customer could be required to report those ties alongside the sales that the customer brings in, even when its stake is small.
        </li>
        <li>
            <strong>Reach the company in the middle.</strong>
            A private company whose obligations could do serious harm to others could be required to report them.
            The test that counts shareholders is written into statute, so this one is up to Congress.
        </li>
        <li>
            <strong>Make someone add it up.</strong>
            These firms span so many industries and countries that it is hard for any single supervisor to monitor the risk.<Cite source="bis-2026-circular-ai" />
            One supervisor could be given the job of collecting the exposures, tracing them across companies, and acting when too much rests on one of them.
        </li>
    </ul>
    <p>
        Whatever the details, the duty to report should grow with the size of the exposure, because the largest obligations are the ones that turn one firm's trouble into everyone's.
        None of this requires trade secrets.
        Exposures can be published in aggregate or after a lag.
        Live prices, firm by firm, are a different matter, because competitors can use them to coordinate, and transparency rules don't call for them.
    </p>

    <h4>Hidden decisions: the central bank</h4>
    <p>
        When private risks go bad, the Federal Reserve is often the one that steps in, and it chooses whom to rescue and on what terms.
        That is as much economic power as any institution in the country holds, so it owes the public a matching account.
    </p>
    <p>
        A mandated look inside has worked before: it found a problem, and most of the fixes followed.
        After the 2008 crisis, Congress ordered a one-time audit of the Fed's emergency lending.
        The auditors found that most of the related contracts had been awarded without competition, and they made seven recommendations.
        Six have been implemented, and as of November 2026 one remains open.<Cite source="gao-2011-fed-emergency-assistance" />
    </p>
    <p>
        The usual worry is that officials who know they're being watched will stop speaking freely.
        The Federal Open Market Committee (FOMC), which sets interest rates, has released transcripts of its meetings since a decision in 1993,<Cite
            source="gardner-woolley-2017-fomc"
        />
        so the worry can be tested.
        One study finds that members conformed more afterward but were also more disciplined, and its measure of influence suggests that discipline dominates.<Cite
            source="hansen-mcmahon-prat-2018-fomc"
        />
        Another finds that who led the committee mattered more than transparency did.<Cite source="gardner-woolley-2017-fomc" />
        The case for opening the Fed's deliberations is that the gain outweighs the cost.
    </p>
    <p>
        Transparency isn't political control.
        An audit shows the public what the Fed did; firing its governors changes what it does next.
        The president has tried to fire Governor Lisa Cook, and as of October 2026 she remained in office while the dispute continued.<Cite
            source="howe-2026-cook-committee"
        />
        Transparency rules ask for the audit, not the firing.
    </p>

    <h4>Hidden influence: political money</h4>
    <p>
        Congress writes the rules for banks, AI companies, and the Fed itself, so it matters who pays to put its members there.
        Often, voters can't find out.
        Dark money is political spending by groups that don't reveal their donors, and both parties benefit from it.
        The Brennan Center, which favors disclosure, counts almost $2 billion of it in the 2024 election, and most of the traceable part backed Democrats.<Cite
            source="weiner-2025-dark-money"
        />
        The Institute for Free Speech, which opposes much campaign regulation, published figures showing about $1.3 billion from undisclosed sources going to super PACs alone.<Cite
            source="ifs-2025-braseth-report"
        />
        They measure different things, but groups on opposite sides of the debate agree that more than $1 billion arrived without a name on it.
        The same rule should apply whichever side the money helps.
    </p>
    <h5>One test for every donor</h5>
    <p>
        Giving to a cause is a form of speech, and the right to speak is the same for everyone, however much money they have.
        Naming the largest donors is consistent with that right, because disclosure doesn't limit speech.
        A named donor can still give and say as much as before, and in <em>Citizens United</em>, the decision that freed corporate political spending, eight of the nine justices upheld disclosure as "the less-restrictive alternative to more comprehensive speech regulations".<Cite
            source="citizens-united-2010"
        />
    </p>
    <p>
        Disclosure is still a burden.
        The Supreme Court said in <em>Buckley v. Valeo</em> that compelled disclosure "can seriously infringe on privacy of association and belief".<Cite
            source="buckley-1976"
        />
        A burden on speech needs a reason, and that holds for every donor, large or small.
    </p>
    <p>
        The reason is what the money can buy.
        <em>Buckley</em> upheld disclosure because it shows voters which interests a candidate is likely to serve, and because it deters corruption "by exposing large contributions" to the light.<Cite
            source="buckley-1976"
        />
        That reason grows with the gift.
        A donor who pays for much of a campaign can expect a candidate to listen, and the voters who have to live with the result deserve to know.
        Nobody buys a senator with $250.
    </p>
    <p>
        The burden doesn't shrink along with the gift.
        A boss or a neighbor can punish someone for a $250 donation as easily as for a much larger one, and a person with less money has less protection when it happens.
        <em>Buckley</em> saw this too: even as it upheld a $100 line, it warned that people who give small amounts are "likely to be especially sensitive" to disclosure, and that low lines "may well discourage participation by some citizens in the political process".<Cite
            source="buckley-1976"
        />
    </p>
    <p>
        Weighing the public's reason to know against the burden is one test, applied to everyone.
        A large gift meets it and a small one doesn't, not because one donor has more rights than the other, but because one gift has more power over other people.
        The line is drawn around the gift, not the person: a billionaire's $50 donation stays as private as anyone else's.
    </p>
    <p>
        The current rules get this backward.
        Large donors can hide behind groups, while federal campaigns must report the name, address, occupation, and employer of anyone who gives more than $200 in a year,<Cite
            source="fec-recording-receipts"
        />
        and the Federal Election Commission publishes it online.<Cite source="vandewalker-2026-disclosure" />
        That line was set in 1980 and would be more than $800 in 2026 dollars,<Cite source="vandewalker-2026-disclosure" />
        so it should rise.
    </p>
    <h5>Large gifts, vulnerable donors</h5>
    <p>
        Amount alone doesn't settle who is powerful.
        A donor can give a large sum to an unpopular cause and be the vulnerable one.
        <em>Buckley</em> left room for an exemption where there is "a reasonable probability" that disclosure would bring "threats, harassment, or reprisals",<Cite
            source="buckley-1976"
        />
        and in 1982 the Court applied it to the Socialist Workers Party, whose members had been fired from their jobs and watched by the FBI.<Cite
            source="brown-socialist-workers-1982"
        />
    </p>
    <p>
        An exemption like that can be stretched.
        Powerful donors get criticized too, and if criticism were enough to qualify, the exemption would swallow the rule.
        Justice Antonin Scalia drew the distinction in 2010: "harsh criticism, short of unlawful action, is a price our people have traditionally been willing to pay for self-governance".<Cite
            source="doe-v-reed-scalia-2010"
        />
        In practice, three limits have kept the exemption narrow:
    </p>
    <ul class="list-disc">
        <li>
            <strong>It takes evidence.</strong>
            <em>Buckley</em> refused to exempt every small party automatically.<Cite source="buckley-1976" />
            In <em>Citizens United</em>, the group behind the case didn't qualify, because it had disclosed its donors for years and couldn't point to any retaliation.<Cite
                source="citizens-united-2010-opinion"
            />
        </li>
        <li>
            <strong>It weighs power.</strong>
            In 2009, a federal court declined to shield donors to Proposition 8, California's ban on same-sex marriage.
            It found the harassment less severe than in earlier cases, and their position far stronger: they had raised millions of dollars and won over seven million voters, "a far cry" from a socialist party with sixty members in its state.<Cite
                source="protectmarriage-2009"
            />
            An appeals court later ended the case without settling whether those donors could qualify.<Cite source="protectmarriage-2014" />
        </li>
        <li>
            <strong>It runs out.</strong>
            The Federal Election Commission extended the Socialist Workers Party's exemption for a few years at a time, looked for new evidence of harassment each time, and still required the party to keep records and file reports.<Cite
                source="fec-2013-swp"
            />
            In 2017, the commissioners couldn't agree to extend it again.<Cite source="fec-2017-digest" />
        </li>
    </ul>
    <p>
        The opposite worry is that those limits are too tight.
        The Proposition 8 court was shown evidence of a death threat, and of a restaurant manager who took leave from her job after her $100 donation led to protests and a boycott.<Cite
            source="protectmarriage-2009"
        />
        An exemption that has to be argued for comes too late for someone like her.
        What protects ordinary donors is a higher line, so that their names are never published in the first place.
        The exemption is for a rarer case: a gift large enough to matter, given to a cause unpopular enough to put the donor in danger.
        Transparency rules would keep it on those terms, as a narrow protection that has to be proven and renewed.
    </p>
    <p>
        The same balance applies outside of campaigns.
        The Court has struck down California's demand that charities hand over the names of their major donors, because it collected far more than the state's reason justified.<Cite
            source="afpf-v-bonta-2021"
        />
        Transparency rules are meant for political money with real influence, not for lists of everyone who gives to anything.
    </p>

    <h4>Hidden collection: data and AI training</h4>
    <p>
        In the other fields, the public can't see the powerful.
        With data, the powerful can also see the public: companies learn a great deal about people, who see little of what is done with it.
    </p>
    <p>
        In principle, anyone who objects can decline.
        In practice, declining means giving up much of ordinary life.
        The Supreme Court said in 2018 that carrying a cell phone is "indispensable to participation in modern society", and that a phone creates a record of its location with no action by its owner "beyond powering up".<Cite
            source="carpenter-2018"
        />
        The same goes for the accounts that people need to find work, bank, or keep in touch.
        Each one comes with terms that can be accepted or refused but not negotiated, and refusing enough of them means dropping out.
        In a 2019 survey, about six in ten American adults said it isn't possible to go through daily life without companies or the government collecting data about them.<Cite
            source="pew-2019-privacy"
        />
        Consent means little when the alternative is not taking part.
        A company that people can't avoid holds power over them, whether or not they ever agreed to it, and that is what makes its use of their data a matter for the public.
    </p>
    <h5>Knowing comes first</h5>
    <p>
        People can't object to a use of their data that they don't know about, and AI training is a use that few could have expected when they posted a photo or wrote a review.
        Two laws now require AI developers to say what they trained on.
        The European Union requires a public summary of training content, and began enforcing that rule on August 2, 2026.<Cite source="ec-2026-ai-act-enforcement" />
        California's AB 2013 requires documentation of training data, including whether it contains personal information.<Cite source="caidp-ab-2013" />
        The AI company xAI is challenging the California law, and as of November 2026 the appeals court had not ruled.<Cite source="knight-2026-xai-v-bonta" />
    </p>
    <h5>Being able to refuse comes next</h5>
    <p>
        Being told that data is taken doesn't help someone who can't refuse, and a notice can be built to get a yes.
        In a 2020 study of consent pop-ups on popular UK websites, removing the opt-out button from the first page raised consent by more than 20 percentage points.<Cite
            source="nouwens-2020-dark-patterns"
        />
        So disclosure needs rules behind it that make refusal possible:
    </p>
    <ul class="list-disc">
        <li>
            <strong>A real alternative.</strong>
            In 2025, the European Commission fined Meta €200 million for making users choose between tracking and a fee, with no version that used less personal data.<Cite
                source="ec-2025-dma-apple-meta"
            />
            Meta is contesting the fine in court, as of November 2026.<Cite source="mlex-2025-meta-dma-challenge" />
        </li>
        <li>
            <strong>A right to deletion.</strong>
            California residents can file one request that reaches more than 600 data brokers, and since August 1, 2026, the brokers must delete what isn't exempt.<Cite
                source="calprivacy-2026-drop"
            />
        </li>
    </ul>
    <p>
        Both let people take part without handing over everything.
    </p>

    <h4>Drawing the line</h4>
    <p>
        Each of these fields needs a line between those who must disclose and those who needn't.
        That isn't a new problem.
        The law already draws such lines, and each one asks more of whoever could do more harm or hold more sway:
    </p>
    <ul class="list-disc">
        <li>
            <strong>AI developers.</strong>
            California's SB 53 requires a transparency report from every developer of a frontier model, one trained with more than 100 septillion (10<sup>26</sup>) computing operations.
            Developers with more than $500 million in annual revenue must also publish a plan for managing catastrophic risks,<Cite source="fpf-2025-sb-53" />
            and they face penalties if they don't comply.<Cite source="ca-bpc-22757-15" />
        </li>
        <li>
            <strong>Public companies.</strong>
            The Sarbanes-Oxley Act (SOX) has an outside auditor check a company's financial controls, and smaller reporting companies with under $100 million in revenue are exempt.<Cite
                source="sec-2020-accelerated-filer"
            />
        </li>
        <li>
            <strong>The largest banks.</strong>
            The banks whose failure would do the most damage are scored on size, interconnectedness, and complexity, and a higher score means that they must hold more capital.<Cite
                source="berry-khan-rezende-2020-gsib"
            />
        </li>
        <li>
            <strong>Political advertisers.</strong>
            Arizona's Voters' Right to Know Act, or Proposition 211, applies only to groups whose spending on campaign media passes a set amount.<Cite source="ars-16-971" />
            In June 2026, the Arizona Supreme Court rejected the broad challenge to it and sent one narrower free speech claim back to the trial court.<Cite
                source="azcourts-2026-prop-211"
            />
        </li>
    </ul>
    <p>
        Transparency rules apply that principle consistently, wherever the risk is.
    </p>
    <h5>Gaming the line</h5>
    <p>
        Any line invites gaming, and there are two common ways to do it.
        One is to duck under it when it counts.
        The largest banks shrink their derivatives books in the fourth quarter, the quarter that sets their capital requirement,<Cite
            source="berry-khan-rezende-2020-gsib"
        />
        and after SOX, some companies kept their size just below the point where key parts of the law begin, though the effect was modest.<Cite
            source="dharmapala-2023-bunching"
        />
        The fix is averaging: a Federal Reserve proposal described in March 2026 would score banks on daily or monthly averages instead of a single date.<Cite
            source="bowman-2026-capital-rules"
        />
    </p>
    <p>
        The other is to stand behind someone else.
        The Campaign Legal Center, which favors disclosure, reported in 2019 that some political groups' only disclosed donors were other dark money groups.<Cite
            source="fischer-christ-2019-dark-money"
        />
        The fix is tracing: under Proposition 211, a large donor must, when asked, name the people the money originally came from, and donors get 21 days to opt out before their money pays for campaign media.<Cite
            source="ars-16-972"
        />
    </p>

    <h4>Questions left open</h4>
    <p>
        <strong>Where the lines sit.</strong>
        A low threshold catches more and sweeps in people with little power.
        A high one protects them and leaves more room to stay just under it.
        Lines can be drawn by amount, by size, or by the risk an actor imposes, and the last is the closest to the purpose and the hardest to measure.
    </p>
    <p>
        <strong>What form disclosure takes.</strong>
        Full filings carry the most detail and get read by the fewest people.
        A simple grade is read by everyone and hides what went into it.
        Reports to a supervisor protect sensitive information but depend on the supervisor to act, and public reports let anyone act but reveal more.
    </p>
    <p>
        <strong>How far the principle reaches.</strong>
        The administration of elections, closed-door committees beyond the FOMC, and freedom of information requests all belong under transparency rules.
        Each has its own law and its own trade-offs, and this article doesn't argue them.
        Medical research is another case: under
        <a href={resolve('/pillars/ip-abolition')}>Intellectual property abolition</a>,
        publicly funded trials would publish their data, and the funding would follow published criteria.
    </p>

    <h4>The strongest objection</h4>
    <p>
        Disclosed risk gets ignored.
        SVB's securities lost value steeply from the start of 2022, and the losses on the bonds it planned to hold to maturity were reported in a footnote, "normally not prominently shown".<Cite
            source="rosengren-comati-svb"
        />
        The run came in March 2023 anyway.<Cite source="fed-2023-svb-review" />
    </p>
    <p>
        Disclosure can also backfire.
        When Denmark's antitrust authority began publishing the prices individual firms charged for ready-mixed concrete, average prices rose 15–20% within a year, because the firms could compete less intensely.<Cite
            source="albaek-1997-concrete"
        />
        And disclosing a conflict of interest can make advisers feel licensed to exaggerate their advice even more.<Cite
            source="cain-loewenstein-moore-2005-conflicts"
        />
    </p>
    <p>
        These are failures of disclosure on its own, and each one shows how to design it.
    </p>
    <ul class="list-disc">
        <li>
            <strong>Attach a consequence.</strong>
            The footnote was easy to pass over because nothing followed from it: losses on bonds a bank plans to hold to maturity don't reduce its capital.<Cite
                source="rosengren-comati-svb"
            />
            The earlier rules would have counted the losses on the bonds SVB might sell, and the relaxed rules dropped even that.<Cite
                source="fed-2023-svb-review"
            />
            A number that changes what a bank must hold can't be left in a footnote.
            The same goes for advisers: a rule that stops at announcing the conflict leaves the conflict in place.
        </li>
        <li>
            <strong>Make it easy to see.</strong>
            In 1998, Los Angeles County required restaurants to post hygiene grades in their windows.
            One study found that inspection scores rose and that customers became more sensitive to hygiene.<Cite
                source="jin-leslie-2003-grade-cards"
            />
        </li>
        <li>
            <strong>Disclose exposures, not live prices.</strong>
            The Danish authority published what rivals needed to coordinate.
            Guarantees and leases, reported in aggregate or after a lag, tell the public where the risk sits without telling competitors what to charge.
        </li>
        <li>
            <strong>Exempt small actors.</strong>
            In the first year after SOX, small public companies became more likely to be bought by private ones.
            The effect appeared only in the smallest firms and was gone after five quarters,<Cite source="rand-2006-sarbanes-oxley" />
            and a study of the disappearance of small stock offerings finds "at best mixed support" for blaming regulation.<Cite
                source="davidoff-rose-2014-small-ipo"
            />
            Where the cost is real, it falls on firms too small to threaten anyone else, and a rule that scales with risk leaves them out.
        </li>
    </ul>
    <p>
        Transparency alone doesn't hold anyone to account.
        It puts the facts in front of the people who can, and transparency rules add the consequences.
    </p>
</section>
