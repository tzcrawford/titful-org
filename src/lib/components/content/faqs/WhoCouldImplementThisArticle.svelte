<script lang="ts">
    import { resolve } from '$app/paths';
    import Cite from '$lib/components/ui-custom/Cite.svelte';
</script>

<!-- Kept much shorter than the pillar articles, at Zack's request. -->
<section id="who-could-implement-this" class="scroll-mt-24">
    <p>
        Mostly Congress, though agencies, states, and voters could start some of it.
    </p>

    <h4>Transparency rules</h4>
    <p>
        The Securities and Exchange Commission writes the detailed rules for public companies, and it could bring back <a href={resolve('/pillars/transparency-rules')}>disclosures it has dropped</a>.
        Congress would have to change the law to reach more private companies,<Cite source="usc-15-78l" /> to open the Fed's monetary policy to audits,<Cite source="usc-31-714" /> or to raise the $200 line for naming donors.<Cite source="usc-52-30104" />
        States can act on their own elections: Arizona's voters passed a donor disclosure law in 2022.<Cite source="azcourts-2026-prop-211" />
    </p>

    <h4>Intellectual property abolition</h4>
    <p>
        Congress, because the Constitution lets it grant patents and copyright but doesn't require it.<Cite source="ipwatchdog-2018-constitution" />
        The <a href={resolve('/pillars/ip-abolition')}>trade treaties</a> are harder.
        Whether a president could leave the World Trade Organization without Congress is unsettled.<Cite source="crs-2025-trade-agreement-authority" />
        Public money for research also has to come from Congress.<Cite source="us-constitution-transcript" />
    </p>

    <h4>Trust busting</h4>
    <p>
        Today a breakup usually takes a lawsuit: the government sues, and a judge decides.<Cite source="usc-15-4" />
        Court decisions have made those cases harder to win.
        A House antitrust report by the Democratic majority's staff found that the courts have "significantly weakened" the antitrust laws,<Cite source="house-judiciary-2022-digital-markets" /> and a 2001 ruling set a high bar for breaking up a company even after it breaks them.<Cite source="us-v-microsoft-2001" />
        In 2025 and 2026, judges in two cases declined to break up Google.<Cite source={['diaz-2025-google-chrome', 'schiff-2026-google-ad-tech']} />
    </p>
    <p>
        Congress can still empower these cases, because it writes the laws that the courts interpret.
        It could override those precedents, as the House report recommends for several of them,<Cite source="house-judiciary-2022-digital-markets" /> or pass <a href={resolve('/pillars/trust-busting')}>a rule that applies to every company</a>.
        Enforcement alone can shift with each election, because the president can remove Federal Trade Commission members without cause, as the Supreme Court ruled in June 2026.<Cite source="crs-2026-trump-v-slaughter" />
        States can remove barriers to new competitors themselves, such as licensing<Cite source="white-house-2015-occupational-licensing" /> and certificate-of-need laws.<Cite source="ftc-doj-2016-certificate-of-need" />
    </p>

    <h4>Full reserve banking</h4>
    <p>
        The Fed could start, but Congress would have to finish.
        The Fed sets <a href={resolve('/pillars/full-reserve-banking')}>the reserve requirement</a>, but the law caps it at 14% of checking-type deposits, plus a supplement of up to 4%.
        The Fed can go higher only in "extraordinary circumstances", for up to 180 days at a time.<Cite source="usc-12-461" />
        A permanent 100% needs a new law.
    </p>

    <h4>Universal basic income</h4>
    <p>
        Congress, because <a href={resolve('/pillars/universal-basic-income')}>the check and the taxes that pay for it</a> would be federal.
        Tax bills start in the House.<Cite source="us-constitution-transcript" />
        In the Senate, a type of budget bill called reconciliation can pass without the 60 votes it takes to end a filibuster, but it can't change Social Security.<Cite source="crs-2026-reconciliation" />
        A state could send a smaller check: Alaska pays a yearly dividend, and as of 2025 its legislature sets the amount.<Cite source="brooks-2025-alaska-dividend" />
    </p>

    <h4>Laissez-faire bargaining</h4>
    <p>
        Congress, because <a href={resolve('/pillars/laissez-faire-bargaining')}>the rules on strikes and lockouts</a> are mostly federal.
        Federal law leaves states little room to regulate private-sector strikes.<Cite source="crs-2023-nlra-preemption" />
        States do set the rules for their own workers, whom the main federal labor law leaves out.<Cite source="usc-29-152" />
        As of 2023, most states outlawed strikes by state employees.<Cite source="shrm-2023-strikes" />
    </p>

    <h4>Where to start</h4>
    <p>
        Every policy runs through Congress at some point, so that is the first place to push.
        State legislatures come next, on donor disclosure, licensing, and public workers' right to strike.
        <!-- The "/" matters: .article-copy styles a link that starts with "#" as a reference. -->
        <a href="/#how-to-pursue">How to pursue it</a> says how to ask.
    </p>
</section>
