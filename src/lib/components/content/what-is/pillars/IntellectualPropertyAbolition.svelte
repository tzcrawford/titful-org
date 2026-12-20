<script lang="ts">
    import { resolve } from '$app/paths';
    import Cite from '$lib/components/ui-custom/Cite.svelte';
</script>

<section id="ip-abolition">
    <h4>What intellectual property abolition is</h4>
    <p>
        Intellectual property abolition means ending patents and copyright.
        They are the targets: legal monopolies that let someone own an invention or a work and collect rent on it for decades.
        Two other kinds of intellectual property (IP) change rather than go.
        Trademarks stay, because they prevent fraud: a buyer should know who made what they buy.
        They become expirable, and a contracted agreement with the government rather than property.
        Trade secrets are protected only by contracts and nondisclosure agreements, so a firm can still bind its employees and partners, but not the rest of the world.
    </p>
    <p>
        The objection is to owning an idea and collecting rent on it in perpetuity.
        Getting there is slow.
        It reaches into medicine, into trade treaties, and into industries built around today's rules, and each needs its own path, set out below.
    </p>

    <h4>Where IP rules come from</h4>
    <p>
        IP is a relatively recent invention.
        Venice passed one of the first patent laws in 1474.<Cite source="wikipedia-venetian-patent-statute" />
        Centuries later, much innovation still happened without patents.
        At the world's fairs of 1851 and 1876, countries without patent laws innovated as much as countries with them, but in fewer industries.<Cite
            source="moser-2005-patent-laws-worlds-fairs"
        />
        Most exhibited innovations weren't patented: in 1851, 89% of British exhibits weren't, and inventors patented mainly where reverse engineering was easy and secrecy failed.<Cite
            source="moser-2012-innovation-without-patents"
        />
    </p>
    <p>
        The US itself was a follower.
        Before 1891, foreign authors were commonly pirated in the United States, and the International Copyright Act of 1891, known as the Chace Act, protected them only under certain conditions.<Cite
            source="copyright-office-2016-chace-act"
        />
        The Constitution lets Congress grant patents and copyright but doesn't require it.<Cite
            source={['conan-ip-clause', 'ipwatchdog-2018-constitution']}
        />
    </p>
    <p>
        This history doesn't show that weaker IP would make the US grow faster: countries without patents innovated in different industries, not more.
        It shows that IP rules are a policy choice, and that countries have chosen differently.
    </p>

    <h4>Why it matters</h4>
    <p>
        Start with what patents do for innovation.
        In most industries, patents aren't the main way firms protect inventions, and strengthening them has had small effects.<Cite
            source={[
                'cohen-nelson-walsh-2000-protecting-assets',
                'levin-1987-appropriating-returns',
                'sakakibara-branstetter-2001-japan-patents',
                'lerner-2002-patent-protection-150-years'
            ]}
        />
        Surveys of US manufacturers found secrecy and being first to market ranked ahead of patents in most industries.<Cite
            source={['cohen-nelson-walsh-2000-protecting-assets', 'levin-1987-appropriating-returns']}
        />
        When Japan's 1988 reform expanded the scope of patents, the R&D response of 307 firms was
        "quite small",<Cite source="sakakibara-branstetter-2001-japan-patents" />
        and across 177 patent policy changes in 60 countries over 150 years, stronger protection
        "appears to have few positive effects"
        on patent applications from inside the country making the change.<Cite source="lerner-2002-patent-protection-150-years" />
    </p>
    <p>
        Patents also work as weapons.
        Firms report patenting to block rivals' substitutes and to gain leverage in negotiations.<Cite source="cohen-nelson-walsh-2000-protecting-assets" />
        In computers, electronics, and medical instruments, a court striking down a patent raises later citations to it, a measure of research that builds on it, by about 50%.<Cite
            source="galasso-schankerman-2015-cumulative-innovation"
        />
        The economists Michele Boldrin and David Levine argue that patent systems invite lobbying, so their harms grow over time, and they favor abolishing patents entirely.<Cite
            source="boldrin-levine-2013-case-against-patents"
        />
        The case here builds on that.
        A patent or copyright is only as strong as its owner's ability to sue, so IP is an easy route to litigation against competition, and it lets people with money suppress competition more readily than small businesses or startups can.
    </p>
    <p>
        The case for abolition also rests on what people do without rents.
        People want to make a name for themselves, and they need the means and market feedback to do it.
        Creators already earn from their audiences directly, through Patreon and crowdfunding, rather than from licensing rents.
        And whoever first makes what people want keeps an advantage without a legal monopoly: first-mover advantage and customer loyalty reward them.
    </p>
    <p>
        The argument also holds that IP distorts how research is priced.
        A patent promises a monopoly payoff years away, so money flows toward long shots that might win one, priced on the hoped-for rent rather than on what the research is likely to yield.
        In this argument that is a form of credit expansion, as the
        <a href={resolve('/pillars/full-reserve-banking')}>Full reserve banking</a>
        article uses the term: investment drawn by a promise that nothing real yet backs.
    </p>
    <p>
        Artificial intelligence raises the stakes.
        In a January 2025 report, the US Copyright Office concluded that material generated wholly by AI isn't eligible for copyright, and that protection depends on a human's expressive contribution.<Cite
            source="copyright-office-2025-ai-copyrightability"
        />
        That was still its position as of November 2026.
        The argument here is that the line will be hard to police.
        Most material filed will be human work modified with AI, and the firms with the most computing power will be able to produce, and claim, the most of it.
        IP would then turn access to compute into leverage over the market.
        Abolition, the case goes, lets an ordinary person compete with whoever owns the most compute.
    </p>

    <h4>Medicine</h4>
    <p>
        Medicine is where patents matter most.
        Drugs are the one industry in which most R&D executives rated patents as strictly more effective than other ways to protect an invention.<Cite
            source="levin-1987-appropriating-returns"
        />
        Patent laws change where innovation happens more than how much of it there is,<Cite source="moser-2005-patent-laws-worlds-fairs" />
        and inventors patent most where an invention is easy to reverse-engineer.<Cite source="moser-2012-innovation-without-patents" />
        So abolition would steer effort away from drugs unless public funding replaces it, and the money is needed at the development stage.
    </p>
    <p>
        That stage is expensive.
        As of November 2026, peer-reviewed estimates put the capitalized cost of developing a new drug at roughly $0.7–1.3 billion<Cite
            source={['wouters-2020-rd-investment', 'sertkaya-2024-drug-development-costs', 'mulcahy-2025-drug-development-costs']}
        />;
        industry-linked estimates run $2.6 billion and higher.<Cite source={['dimasi-2016-rd-costs', 'iqvia-2026-returns-on-innovation']} />
        Capitalized costs count the drugs that fail along the way and the return the money could have earned elsewhere.<Cite
            source={['wouters-2020-rd-investment', 'mulcahy-2025-drug-development-costs']}
        />
    </p>
    <p>
        Public money already pays for much of the science underneath.
        Research funded by the National Institutes of Health (NIH) is linked to every one of the 210 new drugs approved from 2010 to 2016.
        But about 89% of the roughly $115 billion in linked funding paid for research on drug targets, and only $12.5 billion for research on the drugs themselves.<Cite
            source="cleary-2018-nih-drug-approvals"
        />
        "Linked" means connected through publications, not that NIH paid for development.
        Replacing patents means public money for the expensive stage too: clinical trials.
        Patents distort that stage today.
        Firms underinvest in cancer drugs that need long trials, partly because the trials use up patent life; short-termism is the other likely cause.<Cite
            source="budish-roin-williams-2015-long-term-research"
        />
    </p>
    <p>
        The case for abolition is to fund basic research and clinical trials publicly, as infrastructure: built once and open to everyone who builds on it.
        Publicly funded trials can move fast.
        The UK's RECOVERY trial began in March 2020 with a £2.1 million seed grant,<Cite source="gov-uk-2020-recovery-trial" />
        and about three months later it reported that dexamethasone, a cheap generic steroid, reduced deaths from COVID-19.<Cite
            source="pharmaphorum-2020-dexamethasone"
        />
        That shows public trials can test existing drugs quickly, not that they can develop new ones.
    </p>
    <p>
        Public funding is one route among several.
        Michael Kremer proposed patent buyouts: an auction sets a patent's value, and the government buys the patent at a markup and puts it in the public domain.<Cite
            source="kremer-1998-patent-buyouts"
        />
        His design supplements patents rather than replacing them.
        The Medical Innovation Prize Fund Act, introduced by Senator Bernie Sanders in 2013, would have ended exclusive rights on drugs and paid prizes from a public fund instead.<Cite
            source="medical-innovation-prize-fund-act-2013"
        />
        Private funding continues alongside all of these.
        Nothing in abolition stops a firm from paying for its own research; it loses only the monopoly at the end.
    </p>
    <p>
        Public money needs published criteria for where it goes, with the decisions open to view under
        <a href={resolve('/pillars/transparency-rules')}>Transparency rules</a>.
        The case for published criteria rests on how NIH allocates its money today.
        Disease burden explained 33% of the variation in NIH funding across conditions in 2006, down from 39% in 1996.<Cite source="gillum-2011-nih-burden" />
        From 2008 to 2019, once past funding is accounted for, burden wasn't significantly associated with funding at all: allocation is path-dependent.<Cite
            source="ballreich-2021-nih-allocation"
        />
        Diseases with strong advocacy groups get millions more, and stigmatized or quickly fatal diseases lose out.<Cite source="best-2012-disease-politics" />
        That is evidence of misallocation and advocacy influence, not of corruption, and it is what published criteria are meant to fix.
    </p>
    <p>
        Funding the making of knowledge differs from subsidizing purchases.
        In this argument, targeted consumer subsidies distort prices, college being the familiar example, because they raise what buyers can pay without raising what sellers supply.
        Funding basic research doesn't work through a price.
        It pays for knowledge that anyone can use once it is published.
    </p>
    <p>
        The stakes are large.
        As of November 2026, health care is America's largest employer, and the nation spends about 18% of GDP on it.<Cite
            source={['bls-2026-employment-by-sector', 'cms-nhe-fact-sheet']}
        />
        By output it is a smaller industry: health care and social assistance made up 7.5% of GDP in the second quarter of 2026, behind real estate at 13.6% and manufacturing at 9.7%.<Cite
            source={['fred-health-care-value-added', 'fred-real-estate-value-added', 'fred-manufacturing-value-added']}
        />
        The argument behind this pillar is that much of health care's growth is rent-seeking, skewed toward keeping the old alive over keeping people healthy in their prime.
    </p>

    <h4>Trade secrets are a cost</h4>
    <p>
        Without patents, firms lean on secrecy.
        They already do in most industries,<Cite source="cohen-nelson-walsh-2000-protecting-assets" />
        and when US states strengthened trade-secret law, patenting fell, which fits firms swapping patents for secrecy.<Cite
            source="png-2017-secrecy-and-patents"
        />
        Secrecy has a cost.
        A patent requires publishing the invention, and a trade secret discloses nothing.
        No study measures how large that cost is.
        For medicine, public funding partly answers it: publicly funded trials produce public trial data, open to view under
        <a href={resolve('/pillars/transparency-rules')}>Transparency rules</a>.
    </p>

    <h4>The legal path</h4>
    <p>
        Congress can't simply drop patents and copyright, because treaties require them.
        The World Trade Organization's (WTO's) TRIPS Agreement requires members to make patents available
        "in all fields of technology"
        for at least 20 years from filing,<Cite source="wto-trips-patents" />
        and to follow the Berne Convention on copyright.<Cite source="wto-trips-copyright" />
        TRIPS is an integral part of the WTO Agreement, binding on all members, so no member can leave TRIPS alone.<Cite source="wto-marrakesh-agreement" />
        There are three paths, each with a cost the sources can partly size.
        No study estimates any path's total cost, and this article picks none of them.
    </p>
    <div class="overflow-x-auto">
        <table class="my-4 w-full text-left text-sm">
            <thead>
                <tr class="border-b border-border">
                    <th class="py-2 pr-4 align-bottom font-semibold">Path</th>
                    <th class="py-2 pr-4 align-bottom font-semibold">What it takes</th>
                    <th class="py-2 align-bottom font-semibold">Sourced cost, as of November 2026</th>
                </tr>
            </thead>
            <tbody>
                <tr class="border-b border-border align-top">
                    <td class="py-2 pr-4">Breach TRIPS</td>
                    <td class="py-2 pr-4">Abolish patents and copyright while staying in the WTO, and accept retaliation.</td>
                    <td class="py-2">
                        Retaliation could target US receipts for the use of IP, about $195 billion in 2025.<Cite source="fred-ip-receipts" />
                        That is the income at stake, not an estimate of the cost.
                        Under WTO rules, authorized retaliation must be equivalent to the harm a breach causes the complaining member.<Cite source="wto-dsu" />
                        Abolishing patents and copyright would harm other members far more than the narrow measures in past disputes did, so their claims would likely be far larger; that is an inference, and no source sizes it.
                        Enforcement is weak: the WTO's Appellate Body has been unable to hear appeals since December 2019.<Cite source="crs-2025-wto-membership" />
                    </td>
                </tr>
                <tr class="border-b border-border align-top">
                    <td class="py-2 pr-4">Negotiate a change</td>
                    <td class="py-2 pr-4">Persuade WTO members to amend TRIPS.</td>
                    <td class="py-2">
                        Time.
                        The one TRIPS amendment so far, a narrow change on patents and public health, was approved in December 2005 and took effect in January 2017, 11 years later.<Cite
                            source="wto-trips-amendment"
                        />
                        A COVID-19 waiver proposed in October 2020 ended, in June 2022, as a much narrower decision on vaccines.<Cite source="wto-2022-mc12-trade-and-health" />
                        Abolition would need far more than either.
                    </td>
                </tr>
                <tr class="align-top">
                    <td class="py-2 pr-4">Leave the WTO</td>
                    <td class="py-2 pr-4">
                        Give six months' notice of withdrawal,<Cite source={['wto-marrakesh-agreement', 'crs-2025-wto-membership']} />
                        then leave the other treaties that require IP.
                    </td>
                    <td class="py-2">
                        More than 60% of US trade is with countries that have no free trade agreement with the US, so it relies on WTO rules.<Cite
                            source="crs-2025-wto-membership"
                        />
                        The USMCA requires patents in all fields of technology and copyright for life plus 70 years, and has each party affirm the Berne and Paris conventions,<Cite
                            source="cusma-chapter-20"
                        />
                        so it would go too, on six months' notice.<Cite source="usmca-chapter-34" />
                        The US declined to renew the USMCA at its July 2026 joint review,<Cite source="ustr-2026-usmca-joint-review" />
                        which starts annual reviews, and the agreement ends in 2036 unless extended.<Cite source={['usmca-chapter-34', 'iisd-2026-usmca-annual-reviews']} />
                        Berne itself requires copyright for at least life plus 50 years, with one year's notice to leave.<Cite source="wipo-berne-convention" />
                        House resolutions to withdraw from the WTO failed 56–363 in 2000 and 86–338 in 2005.<Cite source="crs-2025-wto-membership" />
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
    <p>
        At home, the Constitution is no obstacle.
        It permits patents and copyright but doesn't require them.<Cite source={['conan-ip-clause', 'ipwatchdog-2018-constitution']} />
    </p>

    <h4>Questions left open</h4>
    <p>
        Three design choices are open: the legal path, the criteria for public funding, and whether to keep a short copyright term as a fallback.
        Each has options with real trade-offs, set out below.
    </p>
    <h5>Which legal path</h5>
    <p>
        Breaching TRIPS keeps the US in the WTO but risks retaliation against a large stream of IP income, under an enforcement system that is weak for now.
        Negotiating keeps the US within its treaties, but the one narrow amendment so far took more than a decade.
        Leaving the WTO is clean in law, but it gives up the WTO rules that most US trade relies on, and it also means leaving the USMCA and denouncing Berne.
        The table under "The legal path" sets out what each costs, as far as the sources size it.
    </p>
    <h5>The funding criteria</h5>
    <p>
        Public money for research and trials needs published criteria, and there are two broad ways to write them.
    </p>
    <p>
        The first gives disease burden, meaning how much death and illness a condition causes, a set and heavy weight.
        It answers the evidence that NIH funding tracks burden weakly.<Cite source={['gillum-2011-nih-burden', 'ballreich-2021-nih-allocation']} />
        Its risk is that a condition with a small burden gets little, even when the science there is ready for a breakthrough.
    </p>
    <p>
        The second publishes broad goals and leaves the choice of projects to scientists' judgment.
        It can follow promising science wherever it leads.
        Its risk is repeating today's pattern, in which money follows past funding and advocacy.<Cite
            source={['ballreich-2021-nih-allocation', 'best-2012-disease-politics']}
        />
    </p>
    <p>
        Either way, the criteria also have to say who sets the weights and how to split money between testing existing drugs and developing new ones.
        Publishing the criteria and the decisions made under them lets anyone check whether they were followed.
    </p>
    <h5>A short copyright term as a fallback</h5>
    <p>
        One design option is to keep copyright for a short term instead of abolishing it.
        It would keep the incentive that copyright has been shown to provide, as the opera evidence below describes, and it would soften the change for the most expensive works, such as big-budget films.
        But it still lets someone own a work and collect rent on it, if for less time, and it still breaches the treaties: Berne requires at least life plus 50 years,<Cite
            source="wipo-berne-convention"
        />
        TRIPS applies Berne,<Cite source="wto-trips-copyright" />
        and the USMCA requires life plus 70.<Cite source="cusma-chapter-20" />
        A short term would need one of the same three legal paths.
        The position stays abolition; the short term is named here as an option, not chosen.
    </p>

    <h4>The strongest objection</h4>
    <p>
        The strongest objection is about copyright, not patents.
        Its evidence comes from Italian opera and Indian film.
    </p>
    <p>
        Italy was then a set of separate states, and Napoleon's conquests divided their copyright histories.
        States that came under French control before the Civil Code of 1804 adopted copyright, including Lombardy and Venetia, while states that came under it later didn't.<Cite source="nyu-stern-moser-copyright-creativity" />
        Copyright let composers earn from repeat performances, which rewarded writing operas that would be staged again.<Cite source="nyu-stern-moser-copyright-creativity" />
        In a study of 2,598 operas from 1770 to 1900, both the number and the quality of new operas rose where copyright arrived.<Cite
            source="giorcelli-moser-2020-opera"
        />
    </p>
    <p>
        India's film industry flourished from the 1940s to the 1980s, and before the 1980s almost all its revenue came from theaters.<Cite source="telang-waldfogel-2014-bollywood" />
        Then video cassette recorders, and later cable television, made copying easy: video parlors showed pirated tapes of new releases, and cable operators broadcast films without the rights.<Cite source="telang-waldfogel-2014-bollywood" />
        The law was on the producers' side, as a 1989 court ruling on cable confirmed, but enforcement was incomplete, and in 1997 the Tamil and Hindi film industries shut down in protest.<Cite source="telang-waldfogel-2014-bollywood" />
        From 1985 to 2000, film revenue fell by a third to a half, and fewer new films were made.<Cite source="telang-waldfogel-2014-bollywood" />
        Output recovered after enforcement and new revenue sources, such as multiplex theaters and exports, arrived.<Cite source="telang-waldfogel-2014-bollywood" />
    </p>
    <p>
        Copyright can raise creative output, and losing its protection can lower it.
    </p>
    <p>
        The answer has two parts.
        First, length: the same opera study found that extending copyright beyond the composer's life added nothing.<Cite source="giorcelli-moser-2020-opera" />
        Second, funding up front can pay for large works.
        Star Citizen, a video game, passed $1 billion in crowdfunding in May 2026.<Cite source="born2invest-2026-star-citizen" />
        That total is self-reported, and the game is still copyrighted, so it shows that pre-funding can pay for big projects, not that they can be made without copyright.
        Indian film also recovered partly through new revenue sources,<Cite source="telang-waldfogel-2014-bollywood" />
        so output can come back by more than one route.
    </p>
    <p>
        Big budgets also aren't the only route to great films.
        The studio A24's "Moonlight," made for about $1.5–4 million, won the Academy Award for Best Picture,<Cite source="wikipedia-moonlight" />
        and its "Everything Everywhere All at Once," made for about $14–25 million, won the same award and grossed about $143 million.<Cite source="wikipedia-everything-everywhere" />
        "Anora," an independent film made for about $6 million, won it too.<Cite source="wikipedia-anora" />
        All three were released under copyright, so they show what modest budgets can achieve, not how such films would earn without it.
    </p>
    <p>
        The case for abolition accepts the cost that remains: big-budget films become harder to fund.
        Funding before a work exists can replace some of what copyright pays afterward, but not all of it, and the most expensive works are the hardest to fund that way.
        The case is that this cost is worth paying to end the ownership of ideas, and that film doesn't depend on the biggest budgets to be good.
    </p>
</section>
