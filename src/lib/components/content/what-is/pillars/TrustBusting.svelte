<script lang="ts">
    import { resolve } from '$app/paths';
    import Cite from '$lib/components/ui-custom/Cite.svelte';
</script>

<section id="trust-busting">
    <h4>What trust busting is</h4>
    <p>
        Trust busting means breaking up monopolies and oligopolies, and removing the entry barriers that protect them.
        A monopoly is one company that controls a market, and an oligopoly is a few companies that share one.
        The two halves depend on each other: a breakup makes room for rivals, and the rivals have to be allowed in.
    </p>
    <p>
        The principle behind the breakup is one company, one job: a company should be good at one function.
        Companies outgrow that in two main directions.
    </p>
    <ul class="list-disc">
        <li>
            <strong>Horizontal expansion</strong> is growth within the same business, by buying rivals or crowding them out, as when one company owns airports that would otherwise compete.
            It leaves customers with nowhere else to go.
        </li>
        <li>
            <strong>Vertical expansion</strong> is growth up or down the supply chain, as when a railroad owns the coal that it carries.
            It gives a company control over something that its competitors need.
        </li>
    </ul>
    <p>
        A company can also branch out into businesses that have little to do with each other, and become a conglomerate.
        Amazon, for example, runs a marketplace, a cloud computing business called Amazon Web Services (AWS), and an artificial intelligence (AI) division.
        Under trust busting, those would be separate companies with separate leadership.
    </p>
    <p>
        Technology is the obvious target, but many industries qualify.
        Railroads, telephones, airports, and banks have all raised the same problem, and each has something to teach about solving it.
    </p>

    <h4>Why it matters</h4>
    <p>
        Picture a small company that sells kitchen tools through an online store, because that is where the customers are.
        The store's owner sells kitchen tools too.
        It decides which products shoppers see first, what the seller pays to be there, and what the rules will be next year.
        If one of the seller's products takes off, the owner can bring out its own version and put it at the top of the page.
        The seller can complain, but only to its competitor.
    </p>
    <p>
        Nothing in that story requires a higher price.
        Shoppers may pay what they paid before, or less.
        What the seller has lost is the ability to say no, and the harm is one of power.
        A company that others can't avoid sets the terms for all of them, and it can press the government for favorable terms as well.
        A 2024 working paper finds that mergers are followed by large and persistent increases in lobbying.<Cite
            source="cowgill-prat-valletti-2024-political-power"
        />
    </p>
    <p>
        The conditions for that kind of power have been building for a long time.
        Concentration in the US economy has risen for a century<Cite source="kwon-ma-zimmermann-2024-concentration" /> and in most industries since the late 1990s,<Cite
            source="grullon-larkin-michaely-2019-concentration"
        />
        though local markets have often become less concentrated.<Cite
            source={['autor-patterson-van-reenen-2023-local-concentration', 'rinz-2022-local-concentration']}
        />
        Whether markups rose sharply is disputed.<Cite
            source={['de-loecker-eeckhout-unger-2020-markups', 'benkard-miller-yurukoglu-2026-markups']}
        />
        The local picture is mixed: from 1992 to 2017, local employment became less concentrated even as local sales became more so.<Cite
            source="autor-patterson-van-reenen-2023-local-concentration"
        />
    </p>
    <p>
        Markups are the gap between what a product costs to make and what it sells for, and the case for trust busting doesn't rest on them.
        What matters most here is the national trend, because a company's power over its suppliers, its rivals, and its lawmakers comes largely from its size across the country.
        Power over workers is more local, and the end of this article returns to it.
        The national trend also has a more innocent explanation, that large companies are often more efficient, and "The strongest objection" below takes it up.
    </p>

    <h4>One company, one job</h4>
    <h5>When the owner competes with its customers</h5>
    <p>
        The kitchen-tool seller's problem comes from vertical expansion, and it is older than the internet.
        By 1900, a handful of railroads had captured the market for anthracite coal, controlling both the tracks and the coal.
        Independent coal companies had to ship on their rivals' trains, and found that the railroads wouldn't give them enough cars to get their coal to market.<Cite
            source="khan-2019-separation"
        />
        In 1906, Congress separated the two businesses: a railroad could no longer carry most goods that it had produced or that it owned.<Cite
            source="khan-2019-separation"
        />
    </p>
    <p>
        Amazon's marketplace repeats the arrangement, because Amazon both runs the store and sells in it.
        One study finds that its own brands rank higher in search results than similar products do.<Cite
            source="farronato-fradkin-mackay-2023-self-preferencing"
        />
        Another finds that Amazon is more likely to enter product lines where independent sellers have already succeeded, and that its entry discourages those sellers from trying to grow there.<Cite
            source="zhu-liu-2018-competing-with-complementors"
        />
        The newest study, published in November 2026, finds that the Buy Box, the offer that Amazon features on a product's page, tilts toward Amazon's own offers without harming consumers,<Cite
            source="lee-musolff-2026-platform-guided-search"
        />
        but the concern here is the power that Amazon holds over sellers.
    </p>
    <p>
        Punishing the conduct doesn't end the conflict of interest.
        In 2017, the European Commission fined Google about €2.4 billion for putting its own shopping service ahead of its competitors' in search results, and the EU's top court upheld the fine in 2024.<Cite
            source="cjeu-2024-google-shopping"
        />
        In July 2026, the Commission fined Google another €460 million, under a newer law, for favoring its own shopping, hotel, transport, and sports results over those of others.<Cite
            source="ec-2026-google-dma-fine"
        />
        A company that owns the search page and also competes on it has the same reason to favor itself the day after a fine as it had the day before.
        Separating the two businesses removes the reason.
    </p>
    <h5>When businesses shield each other</h5>
    <p>
        A company with many businesses also has power that none of them would have alone.
        Profits from a business with little competition can pay for a push into the next one, which is one of the reasons lawmakers have separated industries before.<Cite
            source="khan-2019-separation"
        />
    </p>
    <p>
        Companies that meet in many markets also have a reason to go easy on each other.
        A study of US airlines found that fares were higher on routes whose carriers also faced each other on many other routes.
        An airline that cut fares on one route could expect its rival to answer on another, and people in the industry called holding back the "golden rule".<Cite
            source="evans-kessides-1994-golden-rule"
        />
        The airlines are an analogy, not proof, because the study says nothing about a marketplace, a cloud business, and an AI division under one roof.
        But the argument carries over.
        The more markets a conglomerate is in, the more ways it has to answer a challenger, so each of its businesses helps to keep the others safe.
        Over time, an industry consolidates around the few companies that can fight on every front at once.
    </p>
    <h5>Separation has been done before</h5>
    <p>
        Banking was separated for the same reason as coal.
        A bank with its own copper business, for example, could refuse to lend to other copper companies.<Cite source="khan-2019-separation" />
        The Bank Holding Company Act of 1956 generally bars a company that owns a bank from owning other kinds of businesses,<Cite
            source="fed-bank-holding-company-act"
        />
        and the companies it covered had two years to sell the ones they had.<Cite source="khan-2019-separation" />
    </p>
    <p>
        The railroads show what happens when a separation exists only on paper.
        After the 1906 law, one railroad spun off its coal business into a new company, but the railroad's vice president was the coal company's president, the two shared directors and an office building, and the railroad dictated the terms of their contract.
        The Supreme Court ruled in 1915 that they weren't dealing with each other as independent companies.<Cite source="khan-2019-separation" />
        That is why one company, one job calls for separate leadership and not only separate names.
    </p>
    <p>
        Horizontal expansion calls for a different cut.
        A monopoly with only one job has no other business to separate, so it is split within its job.
        The Bell System's local telephone service became seven regional companies,<Cite source="crandall-2001-structural-remedies" />
        and three UK airports were split off from the company that owned seven.<Cite source="cma-2016-baa-evaluation" />
        "What breakups have done" below tells both stories.
    </p>
    <h5>Further than regulators have gone on cloud and AI</h5>
    <p>
        As of December 2026, no action by the European Commission, the UK's Competition and Markets Authority (CMA), or the US Federal Trade Commission (FTC) proposes separating cloud computing or AI from a company's other businesses:
    </p>
    <ul class="list-disc">
        <li>
            On December 8, 2026, the European Commission designated AWS and Microsoft's Azure as "gatekeepers".
            The companies have six months to comply with a set of obligations, and separation isn't one of them.
            The Commission is still investigating whether those obligations suit cloud services.<Cite source="ec-2026-cloud-gatekeepers" />
        </li>
        <li>
            In March 2026, the CMA welcomed steps by Microsoft and Amazon to lower the fees for moving data out of their clouds and to make cloud services work together better.
            It also decided to investigate Microsoft's business software.<Cite source="cma-2026-cloud-business-software" />
        </li>
        <li>
            In January 2025, the FTC's staff reported on partnerships between cloud companies and AI developers.
            It warned that they could make it harder for those developers to switch clouds, and it proposed no separation.<Cite source="ftc-2025-ai-partnerships" />
        </li>
    </ul>
    <p>
        Yet one of the factors that the Commission weighed in these cases is a company's "conglomerate corporate structure or vertical integration".<Cite
            source="ec-2026-cloud-gatekeepers"
        />
        It recognizes that structure can matter, and then regulates the behavior.
        Trust busting would change the structure.
    </p>

    <h4>The barriers that protect them</h4>
    <p>
        Breaking up a monopoly does little good if nobody can compete with the pieces.
        High profits are supposed to attract new companies, and a 2019 working paper finds that in US industries they did until the late 1990s, and then stopped.
        It attributes the change to lobbying and regulation, not to technology or economies of scale.<Cite source="gutierrez-philippon-2019-free-entry" />
    </p>
    <p>
        Regulation often protects the companies already in a market, even when it was written for another purpose:
    </p>
    <ul class="list-disc">
        <li>
            <strong>Licenses to work.</strong>
            State licensing covered about 25% of US workers by 2008, up from under 5% in the early 1950s.
            Licensing raises prices by 3–16%, and several studies found no gain in quality.<Cite source="white-house-2015-occupational-licensing" />
            A license can protect the public, but it also protects whoever already has one.
        </li>
        <li>
            <strong>Permission to build.</strong>
            In states with certificate-of-need laws, a hospital needs the state's approval before it can build or offer certain services.
            The FTC and the Justice Department warn that existing providers can use the process to "thwart or delay" a competitor, and they have long urged states to repeal or cut back these laws.<Cite
                source="ftc-doj-2016-certificate-of-need"
            />
        </li>
        <li>
            <strong>Rules with side effects.</strong>
            When the EU's data privacy law, the GDPR, took effect in 2018, websites dropped some of their outside technology vendors, and were more likely to keep the biggest.
            Concentration among those vendors rose by 17%, largely through the gains of Google and Facebook.
            The overall effect faded by the end of that year,<Cite source="johnson-shriver-goldberg-2023-gdpr" />
            but for a while, a law meant to restrain data collection favored the largest collectors.
        </li>
        <li>
            <strong>Patents.</strong>
            A patent is a barrier by design: the government grants one company the right to keep everyone else out.
            The case for ending patents is made in <a href={resolve('/pillars/ip-abolition')}>Intellectual property abolition</a>.
        </li>
    </ul>
    <p>
        Trust busting isn't a case against all regulation.
        The test is whom a rule protects.
        A rule that keeps patients, workers, or customers safe earns its place, and a rule that keeps a company safe from its next competitor should go.
    </p>

    <h4>What breakups have done</h4>
    <p>
        Breakups can work, and two of them show how.
    </p>
    <h5>The telephone monopoly</h5>
    <p>
        Before 1984, AT&T's Bell System controlled more than 85% of local telephone service in the United States.
        It also sold long-distance calls and telephone equipment, and competitors in both complained that it refused to connect them to its local lines.<Cite
            source="watzinger-schnitzer-2022-bell-breakup"
        />
        It was the coal companies' complaint again, with wires in place of tracks.
    </p>
    <p>
        The breakup split off the local telephone companies.
        A 2022 working paper finds that afterward, patenting in the technologies it affected rose 19% compared with similar fields.
        The growth came from companies outside the Bell System, and mostly from ones that already had experience in the same technology.<Cite
            source="watzinger-schnitzer-2022-bell-breakup"
        />
        They had been ready to compete, and the breakup let them in.
    </p>
    <p>
        It also had a cost.
        The local telephone companies had paid license fees that supported Bell Labs, one of the great industrial laboratories.
        The breakup ended the fees, and the lab's long-term basic research began to decline.<Cite source="nrc-2006-telecommunications-research" />
        A monopoly can afford patient research because its customers have no choice but to pay for it.
        Without the monopoly, that research has to be paid for openly, and <a href={resolve('/pillars/ip-abolition')}>Intellectual property abolition</a> argues for funding basic research with public money.
    </p>
    <h5>The UK's airports</h5>
    <p>
        In 2009, one company, BAA, owned seven UK airports that served 62% of the country's air passengers, and regulators found "no competition" between them.<Cite
            source="cma-2016-baa-evaluation"
        />
        They ordered BAA to sell Gatwick, Stansted, and either Edinburgh or Glasgow, and BAA chose to sell Edinburgh.<Cite
            source="cma-2016-baa-evaluation"
        />
        From 2009 to 2015, the sales led to up to 34 million additional passenger journeys, judging by the growth of comparable airports.<Cite
            source="cma-2016-baa-breakup"
        />
        The official evaluation says that other changes in air travel make a definite causal link hard to establish, though it concludes that the evidence points to the intervention as the main driver.<Cite
            source="cma-2016-baa-evaluation"
        />
    </p>
    <p>
        The runways show what changed.
        As the owner of London's three main airports, BAA had been reluctant to press for more runway capacity.
        Under separate owners, Heathrow and Gatwick submitted competing bids for it.<Cite source="cma-2016-baa-evaluation" />
        A company with no rival has little reason to grow, and a company with one does.
    </p>
    <h5>What breakups don't promise</h5>
    <p>
        Trust busting doesn't promise lower prices.
        A 2001 review of a century of US monopoly cases looked closely at nine of them and found "very little evidence" that breakups increased competition, raised output, or reduced prices.
        AT&T was the one exception, and the review argues that a simple rule could have achieved the same there.<Cite
            source="crandall-2001-structural-remedies"
        />
        "Why today's law falls short" below explains what such rules leave in place.
        In the 1990s, many states opened electricity generation, once the business of a single local utility, to other companies.
        Generation became more efficient, but the price cuts that some advocates had promised were a disappointment.<Cite
            source="borenstein-bushnell-2015-electricity"
        />
    </p>
    <p>
        The clearest successes came where somebody was ready to compete: companies that already knew the technology, and airports that could win airlines from one another.
        That is the reason to clear the barriers as well as break up the companies.
    </p>
    <p>
        Neither success was a company that had grown on its own.
        The 2001 review calls AT&T "a monopoly created by government regulation",<Cite source="crandall-2001-structural-remedies" />
        and BAA was the successor to the government's British Airports Authority, privatized in 1987.<Cite source="cma-2016-baa-evaluation" />
        Breaking up a company that reached its size in the market is less tested.
    </p>

    <h4>Why today's law falls short</h4>
    <h5>Conduct rules in place of breakups</h5>
    <p>
        Antitrust law in the US and at the EU level doesn't object to power itself, only to certain ways of getting, keeping, or using it.<Cite
            source={['us-v-microsoft-2001', 'cjeu-2024-google-shopping']}
        />
        Those powers therefore aren't comprehensive: they reach mergers and misconduct, and a company that grows powerful without either is out of their reach.
        Even misconduct rarely leads to a breakup.
    </p>
    <p>
        In 2001, a US appeals court agreed that Microsoft had illegally protected its monopoly, but it threw out the order to split the company in two.
        Among its reasons was that a breakup requires "a clearer indication of a significant causal connection" between the misconduct and the market power, and that without one, the remedy is an order to stop the conduct.<Cite
            source="us-v-microsoft-2001"
        />
        In 2025, the judge in the Google search case declined to order the sale of the Chrome browser on the same grounds: he couldn't find that Google's dominance was "sufficiently attributable to its illegal conduct to justify divestiture".<Cite
            source="diaz-2025-google-chrome"
        />
        In September 2026, the judge in the Google advertising case declined to order the sale of its ad exchange.<Cite source="schiff-2026-google-ad-tech" />
        Both judges chose changes in conduct instead, with six years of monitoring.<Cite source={['diaz-2025-google-chrome', 'schiff-2026-google-ad-tech']} />
        As of September 2026, the final judgment in the advertising case hadn't been entered.<Cite source="schiff-2026-google-ad-tech" />
        As of November 2026, the search case was on appeal, with arguments scheduled for January.<Cite source="perlman-2026-dc-circuit-arguments" />
        The European Commission's preliminary position is that only selling part of Google's advertising business would end its conflict of interest.<Cite
            source="constantin-2026-google-ad-exchange"
        />
    </p>
    <p>
        So a company can be found to have broken the law and still keep the businesses that gave it the opportunity.
        Conduct rules leave the power and the temptation where they were, and they last only as long as somebody is watching.
        A separated company has much less to be watched for.
    </p>
    <h5>Enforcement that bends to connections</h5>
    <p>
        Today's enforcement also depends on judgment, and judgment can be swayed.
        A working paper covering mergers from 2000 to 2016 finds that when a company's directors had social or professional ties to the president, its mergers were 17% less likely to be challenged, under both George W. Bush and Barack Obama.<Cite
            source="liu-stanfield-2025-presidential-ties"
        />
        Peer-reviewed studies of Congress and lobbying point the same way.
        From 1998 to 2010, mergers fared better in review when the companies were located in the districts of powerful members of the committees that oversee antitrust.<Cite
            source="mehta-srinivasan-zhao-2020-merger-politics"
        />
        From 2008 to 2014, companies that lobbied before announcing a deal tended to get more favorable reviews.<Cite
            source="fidrmuc-roosenboom-zhang-2018-merger-lobbying"
        />
    </p>
    <p>
        None of these studies covers 2017 or later.
        What they describe is a weakness in the system, not in one party.
        The largest companies can best afford the lobbyists and the well-connected directors, so the power that antitrust law is meant to check also helps a company to escape it.
    </p>

    <h4>A rule, not discretion</h4>
    <p>
        A rule that is known in advance and applied to everyone leaves less to bend.
        Merger law already has rules of this kind.
        As of November 2026, for example, the federal Merger Guidelines presume that a merger is illegal if it would significantly raise concentration and leave one company with more than 30% of a market.
        The company can rebut the presumption, and the guidelines don't bind the agencies that wrote them,<Cite
            source={['doj-ftc-2023-merger-guidelines', 'doj-2023-merger-guidelines-status']}
        />
        but anyone planning a merger knows where the line is.
        A company that reaches the same size without a merger never meets a line at all.
    </p>
    <p>
        Extending the idea to breakups is a new proposal, though parts of it are already law:
    </p>
    <ul class="list-disc">
        <li>
            The US laws of 1906 and 1956 each separated one industry, railroads from the goods they carried and banks from other businesses.<Cite
                source={['khan-2019-separation', 'fed-bank-holding-company-act']}
            />
        </li>
        <li>
            Israel's 2013 concentration law set size limits across the economy, and it barred one group from controlling both a large financial company and a large non-financial one.
            By 2019, eight groups had sold one side or the other.<Cite source="botosh-2020-israel-concentration-law" />
        </li>
        <li>
            Since 2023, Germany's competition authority can order a dominant company to sell part of its business without finding that it broke the law, but only case by case and as a last resort.<Cite
                source={['bundeskartellamt-sector-inquiries', 'germany-gwb-32f']}
            />
        </li>
    </ul>
    <p>
        The legal scholar Lina Khan argued in 2019 for bringing structural separations back for dominant technology platforms.<Cite
            source="khan-2019-separation"
        />
        What is new here is a general rule.
        The research for this article found no country with one that applies to every industry on its own terms and breaks up a company for its market power alone.
    </p>
    <p>
        The sequel to the telephone breakup shows the limits of a single order.
        In 2005, regulators let SBC, one of the regional companies that the breakup had created, buy AT&T itself.<Cite
            source="gross-lawson-2005-telecom-mergers"
        />
        An order is carried out once, and whether it lasts is then up to whoever reviews the next merger.
    </p>
    <h5>The cost of mistakes</h5>
    <p>
        The legal scholar Frank Easterbrook argued in 1984 that antitrust should worry more about condemning good conduct than about missing bad conduct, because markets wear monopolies down over time, while a court's mistake tends to stay.<Cite
            source="easterbrook-1984-limits-of-antitrust"
        />
        He favored simple rules too, but ones that leave companies alone.
        His argument is against breaking companies up by default, not against clear lines.
    </p>
    <p>
        It depends on markets wearing monopolies down, and that depends on rivals getting in.
        Where high profits no longer attract new companies, waiting isn't the safe choice, because it gives a monopoly time to add barriers and connections.
        A mistaken breakup is also easier to live with than it sounds.
        Some efficiency is lost, but the businesses still exist, with their workers, products, and customers, and each can go on competing at its own job.
        And a rule known in advance lets a company with several businesses avoid the breakup by choosing for itself which one to keep.
    </p>

    <h4>Questions left open</h4>
    <p>
        What triggers a breakup, and who applies the rule, are design choices, and each option gives something up.
    </p>
    <h5>The trigger</h5>
    <div class="overflow-x-auto">
        <table class="my-4 w-full text-left text-sm">
            <thead>
                <tr class="border-b border-border">
                    <th class="py-2 pr-4 align-bottom font-semibold">Option</th>
                    <th class="py-2 pr-4 align-bottom font-semibold">In its favor</th>
                    <th class="py-2 align-bottom font-semibold">Trade-off</th>
                </tr>
            </thead>
            <tbody>
                <tr class="border-b border-border align-top">
                    <td class="py-2 pr-4">Share of a market</td>
                    <td class="py-2 pr-4">It is the closest to the merger rules that already exist.</td>
                    <td class="py-2">
                        It depends on how the market is defined, which companies will contest.
                        It misses a conglomerate that is large in many markets and dominant in none.
                    </td>
                </tr>
                <tr class="border-b border-border align-top">
                    <td class="py-2 pr-4">Size</td>
                    <td class="py-2 pr-4">Revenue or assets are easy to measure and hard to argue with.</td>
                    <td class="py-2">
                        A large company isn't necessarily a powerful one.
                        It can catch a big company with strong rivals and miss a small monopoly.
                    </td>
                </tr>
                <tr class="border-b border-border align-top">
                    <td class="py-2 pr-4">Lines of business</td>
                    <td class="py-2 pr-4">It follows one company, one job most directly.</td>
                    <td class="py-2">
                        Somebody has to define a line of business, and companies will relabel theirs to fit.
                        It misses a monopoly that has only one job.
                    </td>
                </tr>
                <tr class="border-b border-border align-top">
                    <td class="py-2 pr-4">Conflict of interest</td>
                    <td class="py-2 pr-4">It goes straight to the harm: owning what one's rivals depend on.</td>
                    <td class="py-2">
                        Each case takes judgment, which brings discretion back.
                        It also misses a monopoly that has only one job.
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
    <h5>Who applies it</h5>
    <div class="overflow-x-auto">
        <table class="my-4 w-full text-left text-sm">
            <thead>
                <tr class="border-b border-border">
                    <th class="py-2 pr-4 align-bottom font-semibold">Option</th>
                    <th class="py-2 pr-4 align-bottom font-semibold">In its favor</th>
                    <th class="py-2 align-bottom font-semibold">Trade-off</th>
                </tr>
            </thead>
            <tbody>
                <tr class="border-b border-border align-top">
                    <td class="py-2 pr-4">An agency</td>
                    <td class="py-2 pr-4">It has the expertise, and it can adjust as industries change.</td>
                    <td class="py-2">It is the most exposed to political ties.</td>
                </tr>
                <tr class="border-b border-border align-top">
                    <td class="py-2 pr-4">A court</td>
                    <td class="py-2 pr-4">It is more independent, and it has to give its reasons in public.</td>
                    <td class="py-2">It is slow, and judges have been reluctant to order breakups.</td>
                </tr>
                <tr class="border-b border-border align-top">
                    <td class="py-2 pr-4">A statute that takes effect on its own terms</td>
                    <td class="py-2 pr-4">It leaves the least room for favoritism.</td>
                    <td class="py-2">It can't weigh an unusual case, and only Congress can fix it when it goes wrong.</td>
                </tr>
            </tbody>
        </table>
    </div>
    <p>
        The two choices affect each other.
        The easier the trigger is to measure, the less it matters who applies it.
    </p>

    <h4>The strongest objection</h4>
    <p>
        Big companies may be big because they are better.
        The economist Harold Demsetz argued in 1973 that companies in concentrated industries can earn high profits because the efficient ones win customers from the rest, not because they collude.<Cite
            source={['demsetz-1973-industry-structure', 'peltzman-2019-demsetz']}
        />
        Later research on "superstar firms" finds that sales have shifted toward the most successful companies in each industry, a pattern it ties to technology and trade that favor the most productive.<Cite
            source="autor-dorn-katz-patterson-van-reenen-2017-superstar-firms"
        />
        And the authors who measured the century-long rise in concentration attribute it mainly to economies of scale, the savings that come with size, and find no significant link to antitrust enforcement.<Cite
            source={['bfi-2023-rising-concentration', 'jacobs-2022-rising-concentration']}
        />
        On this view, a breakup punishes success.
        A monopoly that lasts usually has government to thank, so it is enough to remove the rules that keep rivals out.
    </p>
    <p>
        Much of this is right, and trust busting builds on it.
        Government barriers do protect incumbents, which is why removing them is half of the position.
        Size does often bring savings.
        But how a company became powerful doesn't settle what it can do with the power.
        A summary of the century-long study makes the same point: even companies that grow through economies of scale may come "to wield power that unduly benefits them at the cost of, say, social wellbeing".<Cite
            source="bfi-2023-rising-concentration"
        />
        One of its authors adds that for a particular product or service, "regulation is much more relevant" than it is for the economy as a whole,<Cite
            source="jacobs-2022-rising-concentration"
        />
        and particular markets are where trust busting would act.
    </p>
    <p>
        The savings from size also belong mostly to a job.
        A marketplace may need to be large to run well, but it doesn't need to own a cloud business.
        Splitting a company within one job gives up more of those savings.
        The case for trust busting accepts that cost in exchange for companies that sellers, customers, and lawmakers can say no to.
    </p>
    <p>
        Nor is it enough to remove the barriers and wait.
        A dominant company can use its money and its connections to put them back.
        The clearest successes came where rivals could enter, in telephones and at the airports.<Cite
            source={['watzinger-schnitzer-2022-bell-breakup', 'cma-2016-baa-breakup']}
        />
        The 2001 review found little evidence that breakups helped in the other cases it studied,<Cite source="crandall-2001-structural-remedies" />
        and that is a reason not to rely on breakups alone.
        If a company really is better at its job, trust busting leaves it free to prove that against rivals who are allowed to try.
    </p>
    <p>
        Workers face the same kind of power.
        Where few employers compete for them, employers hold considerable power over wages,<Cite source="manning-2021-monopsony" />
        and local job markets are where that competition happens.
        They have often become less concentrated over time,<Cite
            source={['autor-patterson-van-reenen-2023-local-concentration', 'rinz-2022-local-concentration']}
        />
        but the more concentrated ones still go with lower posted wages.<Cite source="azar-marinescu-steinbaum-2022-concentration" />
        <a href={resolve('/pillars/laissez-faire-bargaining')}>Laissez-faire bargaining</a> would let workers and employers bargain without government restrictions, and it counts on trust busting to give workers more than one employer to bargain with.
        A worker with another job to go to has what the kitchen-tool seller was missing: the ability to say no.
    </p>
</section>
