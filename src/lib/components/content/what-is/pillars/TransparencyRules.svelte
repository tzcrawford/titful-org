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
        <li>Government operations, like policies in the alphabet agencies, and the decisions behind them. That includes the central bank, elections, and committees that meet behind closed doors.</li>
        <li>How money is spent or invested by publicly traded companies. This is especially in response to circular investment among AI companies.</li>
        <li>How data is sourced and used in systems like artificial intelligence, surveillance, and social media.</li>
        <li>Who pays for political campaigns and ballot initiatives.</li>
    </ul>
    <p>
        We think this is a very popular political position among most people, so it does not require as much argument here.
        But it is not in the interest of our politicians to implement such policy.
    </p>
    <p>
        One rule runs through all of these fields: disclosure scales with power, and with the risk an actor imposes on others.
        A bank whose failure would spread, a company whose guarantees reach across an industry, or a donor who can move an election owes the public an account.
        Private people don't, and they keep their privacy.
    </p>
    <p>
        Disclosure works when someone with power must act on it: a supervisor, an auditor, a court, or a voter.
        Publishing a fact and hoping isn't enough, so transparency rules pair disclosure with consequences.
    </p>

    <h4>The principle is already law</h4>
    <p>
        Rules that scale with size aren't a new idea.
        Disclosure, and the oversight built on it, already grows with size or risk in one field after another:
    </p>
    <ul class="list-disc">
        <li>
            <strong>AI developers.</strong>
            California's SB 53 requires every developer of a frontier model, one trained with more than 10²⁶ operations, to publish a transparency report.
            Developers with more than $500 million in annual revenue must also publish a framework for managing catastrophic risks,<Cite source="fpf-2025-sb-53" />
            and they face penalties of up to $1 million per violation.<Cite source="ca-bpc-22757-15" />
        </li>
        <li>
            <strong>Public companies.</strong>
            Section 404(b) of the Sarbanes-Oxley Act (SOX) has an outside auditor attest to a company's financial controls, and smaller reporting companies with under $100 million in revenue are exempt.<Cite
                source="sec-2020-accelerated-filer"
            />
        </li>
        <li>
            <strong>The largest banks.</strong>
            Global systemically important banks are scored on size, interconnectedness, complexity, and similar measures, and a higher score means a larger capital surcharge.<Cite
                source="berry-khan-rezende-2020-gsib"
            />
        </li>
        <li>
            <strong>Campaign donors.</strong>
            Federal committees must record the name, address, occupation, and employer of anyone who gives more than $200 in a year,<Cite
                source="fec-recording-receipts"
            />
            and the Federal Election Commission publishes those records on its website.<Cite source="vandewalker-2026-disclosure" />
        </li>
        <li>
            <strong>Political advertisers.</strong>
            Arizona voters passed Proposition 211, the Voters' Right to Know Act, in 2022.<Cite source="azcourts-2026-prop-211" />
            It covers groups that spend more than $50,000 on campaign media in statewide races, or $25,000 in others.<Cite source="ars-16-971" />
            The Arizona Supreme Court rejected the broad challenge to it in June 2026 and sent one narrower free speech claim back to the trial court.<Cite
                source="azcourts-2026-prop-211"
            />
        </li>
    </ul>
    <p>
        Transparency rules apply that principle consistently, wherever the risk is.
    </p>
    <h5>Gaming the line</h5>
    <p>
        Any threshold invites gaming.
        After SOX, companies bunched just under the $75 million public float where key parts of the law begin; the effect was modest and concentrated in 2003–2009.<Cite
            source="dharmapala-2023-bunching"
        />
        The largest banks shrink their derivatives books in the fourth quarter, the quarter that sets their surcharge.<Cite
            source="berry-khan-rezende-2020-gsib"
        />
        Political money passes through one group on its way to another: the Campaign Legal Center, which favors disclosure, reported in 2019 that some groups' only disclosed donors were other dark money groups.<Cite
            source="fischer-christ-2019-dark-money"
        />
    </p>
    <p>
        Two fixes answer this.
        One is averaging: a Federal Reserve proposal described in March 2026 would score banks on daily or monthly averages, to reduce the incentive to adjust balance sheets at year-end.<Cite
            source="bowman-2026-capital-rules"
        />
        The other is tracing.
        Under Proposition 211, a donor of more than $5,000 must, when asked, name the people behind any original contribution of more than $2,500, and donors get 21 days to opt out before their money pays for campaign media.<Cite
            source="ars-16-972"
        />
    </p>

    <h4>AI circular investment</h4>
    <p>
        AI companies invest in each other, buy from each other, and guarantee each other's obligations.
        The Federal Reserve's November 2026 Financial Stability Report describes chip makers guaranteeing the value of the chips that secure their customers' loans, with large technology firms adding equity stakes on top, and calls the result a "circular financing" dynamic.<Cite
            source="fed-2026-financial-stability-report"
        />
        The report notes that the largest technology firms "may absorb losses in the event of a future downturn, mitigating their effects on the rest of the financial system".<Cite
            source="fed-2026-financial-stability-report"
        />
        It also warns that these firms' "economic exposure to such a downturn may be substantially larger than suggested by their on-balance-sheet liabilities".<Cite
            source="fed-2026-financial-stability-report"
        />
    </p>
    <p>
        Other official sources see the same problem.
        A bulletin from the Bank for International Settlements (BIS), whose views are its authors' own, finds that from 2021 to 2025, 55.2% of incoming investment in AI firms came from other AI firms, and calls these circular arrangements "opaque, making monitoring and supervision difficult".<Cite
            source="bis-2026-circular-ai"
        />
        The Bank of England's November 2026 report calls AI financing "increasingly complex, circular and opaque".<Cite
            source="boe-2026-financial-stability-report"
        />
        None of them forecasts a crash.
        They describe a risk: if AI revenue disappoints, losses could travel along links that outsiders can't see.
    </p>
    <h5>What the filings leave out</h5>
    <p>
        Oracle reported $664 billion in contracted future revenue as of August 31, 2026, and its filing for that quarter never names OpenAI,<Cite source="oracle-2026-10q" />
        which, the Congressional Research Service reported in November 2026, has committed $317 billion to Oracle for computing power.<Cite source="crs-2026-circular-finance" />
        Meta reports up to $68.4B of possible losses from data-center ventures it keeps off its balance sheet,<Cite source="meta-2026-10q" />
        and Nvidia has given guarantees capped at $105B to support leases for its customer OpenAI.<Cite
            source={['nvidia-2026-10q', 'snider-2026-nvidia-guarantee']}
        />
        Meta's figure is as of September 30, 2026, and Nvidia gave its guarantees in August 2026.
        Nvidia has also, as reported in February 2026, put $30 billion into OpenAI itself.<Cite source="toms-hardware-2026-openai-round" />
    </p>
    <p>
        As reported, then, a supplier owns part of its customer and backs that customer's leases, and the customer plans to run on the supplier's chips.<Cite
            source="crs-2026-circular-finance"
        />
        Some of this is disclosed, one filing at a time and in different terms.
        An investor, a lender, or a pension fund has to assemble the picture alone, and the part that matters most, who is exposed to whom, is the part left out.
    </p>

    <h4>What companies should disclose</h4>
    <p>
        The answer is to disclose exposures: guarantees, lease commitments, and how much of a company's business or credit rests on a single counterparty.
        Those are the obligations that turn one firm's trouble into everyone's, and the duty to report them should grow with their size.
    </p>
    <p>
        Exposures can be published in aggregate or after a lag.
        Live prices, firm by firm, are a different matter, because competitors can use them to coordinate, and transparency rules don't call for them.
    </p>
    <p>
        Silicon Valley Bank (SVB) shows what happens when the rules scale the wrong way.
        In 2019, the Federal Reserve relaxed its requirements for banks of SVB's size.
        Its own review found that under the earlier rules, SVB would have had to count unrealized losses on part of its securities, and its regulatory capital would have been $1.9 billion lower in December 2022.<Cite
            source="fed-2023-svb-review"
        />
        SVB would also have had to meet a full liquidity requirement, and it would have fallen about 9% short in December 2022 and, by the review's estimate, about 17% short in February 2023, the month before the run.<Cite source="fed-2023-svb-review" />
        The review concludes that the changes "combined to create a weaker regulatory framework for a firm like SVBFG", the bank's parent.<Cite
            source="fed-2023-svb-review"
        />
        The rules had treated a bank that could set off a panic as one that couldn't.
    </p>

    <h4>The central bank</h4>
    <p>
        The Federal Reserve holds as much economic power as any institution in the country, so it owes the public a matching account.
        A mandated look inside has worked before.
        After the 2008 crisis, the Dodd-Frank Act ordered a one-time audit of the Fed's emergency lending.
        The auditors found that the loans peaked at more than $1 trillion and that most of the related contracts were awarded without competition, and they made seven recommendations.
        Six have been implemented, and as of November 2026 one remains open.<Cite source="gao-2011-fed-emergency-assistance" />
    </p>
    <p>
        The case for opening the Fed's deliberations is that the gain outweighs the cost.
        The Federal Open Market Committee (FOMC), which sets interest rates, adopted the release of its meeting transcripts in 1993.<Cite
            source="gardner-woolley-2017-fomc"
        />
        One study of the transcripts finds that members were more disciplined afterward and also conformed more, and its measure of influence suggests that discipline dominates.<Cite
            source="hansen-mcmahon-prat-2018-fomc"
        />
        Another finds that who led the committee, not transparency, had the greatest effect on how members deliberated.<Cite
            source="gardner-woolley-2017-fomc"
        />
    </p>
    <p>
        Transparency isn't political control.
        An audit shows the public what the Fed did; firing its governors changes what it does next.
        In June 2026, the Supreme Court ruled 5–4 that Governor Lisa Cook keeps her seat while she challenges the president's attempt to fire her.<Cite
            source="howe-2026-trump-v-cook"
        />
        A new effort to remove her began in August.<Cite source="boston-globe-2026-cook" />
        As of October 2026, when a committee was named to investigate her, Cook remained in office while the dispute continued.<Cite
            source="howe-2026-cook-committee"
        />
        Transparency rules ask for the audit, not the firing.
    </p>

    <h4>Political money</h4>
    <p>
        The courts have already drawn most of this line.
        In <em>Buckley v. Valeo</em>, the Supreme Court upheld campaign disclosure because it deters corruption "by exposing large contributions" to the light.<Cite
            source="buckley-1976"
        />
        In <em>Citizens United</em>, the decision that freed corporate political spending, eight of the nine justices still upheld disclosure, calling it "the less-restrictive alternative to more comprehensive speech regulations".<Cite
            source="citizens-united-2010"
        />
        And in <em>Americans for Prosperity Foundation v. Bonta</em>, the Court struck down California's demand that charities hand over the names of their major donors, because it burdened those donors' rights and wasn't narrowly tailored to an important government interest.<Cite
            source="afpf-v-bonta-2021"
        />
        Targeted disclosure of large political money stands, and blanket collection falls.
    </p>
    <h5>Dark money</h5>
    <p>
        Dark money is political spending by groups that don't reveal their donors, and both parties benefit from it.
        The Brennan Center, which favors disclosure, reports almost $2 billion of it in the 2024 election and calls that an undercount; most of the traceable part backed Democrats.<Cite
            source="weiner-2025-dark-money"
        />
        The Institute for Free Speech, which opposes much campaign regulation, published figures showing that super PACs alone took in about $1.3 billion from undisclosed sources in the same cycle.<Cite
            source="ifs-2025-braseth-report"
        />
        The two measure different things, and by either one more than $1 billion arrived without a name on it.
        The same rule should apply whichever side the money helps.
    </p>
    <h5>Small donors</h5>
    <p>
        While the largest donors hide, small ones are listed in public.
        The $200 line was set in 1980 and would be more than $800 in 2026 dollars.<Cite source="vandewalker-2026-disclosure" />
        Even the Brennan Center argues that public disclosure should focus on large donors.<Cite source="vandewalker-2026-disclosure" />
        The line should rise, because someone who gives a little over $200 holds no power over a candidate, and the public gains little from their name and address.
    </p>
    <p>
        Amount alone doesn't settle who is powerful.
        A donor can give a large sum to an unpopular cause and be the vulnerable one.
        The law already has an answer: <em>Buckley</em> left room for an exemption where there is "a reasonable probability" that disclosure would bring "threats, harassment, or reprisals",<Cite
            source="buckley-1976"
        />
        and in 1982 the Court applied it to the Socialist Workers Party, whose members had been fired from their jobs and watched by the FBI.<Cite
            source="brown-socialist-workers-1982"
        />
        That exemption stays.
    </p>

    <h4>Data and AI training</h4>
    <p>
        People can't object to a use of their data that they don't know about, so disclosure comes first.
        The European Union requires providers of general-purpose AI models to publish a summary of the content they trained on, and it began enforcing that rule on August 2, 2026.<Cite
            source="ec-2026-ai-act-enforcement"
        />
        California's AB 2013 requires developers of public generative AI to publish documentation of their training data, including its sources and whether it contains personal information.<Cite
            source="caidp-ab-2013"
        />
        The AI company xAI is challenging that law, and as of November 2026 the appeals court had heard the case but not ruled.<Cite source="knight-2026-xai-v-bonta" />
        A lower court declined to block the law in the meantime.<Cite source="caidp-ab-2013" />
    </p>
    <p>
        Disclosure is the first step here, not the whole fix.
        Being told that data is taken doesn't help someone who can't refuse.
        In a 2020 study of consent pop-ups on popular UK websites, only 11.8% met minimal requirements based on European law, and removing the opt-out button from the first page raised consent by more than 20 percentage points.<Cite
            source="nouwens-2020-dark-patterns"
        />
    </p>
    <p>
        What changed coerced collection was substantive rules.
        One is a real alternative.
        The European Data Protection Board said in 2024 that large platforms, in most cases, can't get valid consent by offering only a choice between tracking and a fee.<Cite
            source="edpb-2024-consent-or-pay"
        />
        In 2025, the European Commission fined Meta €200 million for a model that offered exactly that choice, with no version that used less personal data;<Cite
            source="ec-2025-dma-apple-meta"
        />
        Meta is contesting the fine in court, as of November 2026.<Cite source="mlex-2025-meta-dma-challenge" />
        Another is a right to deletion.
        California residents can file one request that reaches more than 600 data brokers, and since August 1, 2026, the brokers must match it against their records and delete what isn't exempt.<Cite
            source="calprivacy-2026-drop"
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
