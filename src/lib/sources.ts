// Every source an article cites, defined once and shared across articles (CAP-16).
// Plain data only. `Cite` and `References` render it; Playwright can import it.
// Fields follow ACS order: authors; title; container (journal, series or publisher); year; volume; pages; url.
// Every field comes from the source itself or the research files. A field the source doesn't give is left out.
export type Source = {
	/** "Surname, I." per author, in the source's order. */
	authors?: readonly string[];
	title: string;
	/** Journal, report series or publisher. Printed in italics when the source has a volume (a journal). */
	container?: string;
	year?: number;
	volume?: string;
	pages?: string;
	url: string;
};

const sourceData = {
	'boe-2014-money-creation': {
		authors: ['McLeay, M.', 'Radia, A.', 'Thomas, R.'],
		title: 'Money creation in the modern economy',
		container: 'Bank of England Quarterly Bulletin',
		year: 2014,
		url: 'https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy'
	},
	'fed-reserve-requirements': {
		title: 'Reserve Requirements',
		container: 'Board of Governors of the Federal Reserve System',
		year: 2025,
		url: 'https://www.federalreserve.gov/monetarypolicy/reservereq.htm'
	},
	'fed-distributional-financial-accounts': {
		title: 'Distributional Financial Accounts',
		container: 'Board of Governors of the Federal Reserve System',
		year: 2026,
		url: 'https://www.federalreserve.gov/releases/z1/dataviz/dfa/'
	},
	'nar-2025-first-time-buyers': {
		title: 'First-time home buyer share falls to historic low of 21%, median age rises to 40',
		container: 'National Association of Realtors',
		year: 2025,
		url: 'https://www.nar.realtor/newsroom/first-time-home-buyer-share-falls-to-historic-low-of-21-median-age-rises-to-40'
	},
	'jchs-2025-state-of-housing': {
		title: "The State of the Nation's Housing 2025",
		container: 'Joint Center for Housing Studies of Harvard University',
		year: 2025,
		url: 'https://www.jchs.harvard.edu/sites/default/files/reports/files/Harvard_JCHS_The_State_of_the_Nations_Housing_2025.pdf'
	},
	'crs-2020-emergency-lending': {
		authors: ['Labonte, M.'],
		title: 'Federal Reserve: Emergency Lending',
		container: 'Congressional Research Service, Report R44185',
		year: 2020,
		url: 'https://www.everycrsreport.com/reports/R44185.html'
	},
	'stlfed-2023-balance-sheet': {
		authors: ['Estenssoro, A.', 'Kliesen, K. L.'],
		title: 'The Mechanics of Fed Balance Sheet Normalization',
		container: 'Federal Reserve Bank of St. Louis, On the Economy',
		year: 2023,
		url: 'https://www.stlouisfed.org/on-the-economy/2023/aug/the-mechanics-of-fed-balance-sheet-normalization'
	},
	'boe-2012-asset-purchases': {
		title: 'The distributional effects of asset purchases',
		container: 'Bank of England Quarterly Bulletin',
		year: 2012,
		pages: '254–266',
		url: 'https://www.bankofengland.co.uk/-/media/boe/files/quarterly-bulletin/2012/the-distributional-effects-of-asset-purchases.pdf'
	},
	'favara-imbs-2015-credit-supply': {
		authors: ['Favara, G.', 'Imbs, J.'],
		title: 'Credit Supply and the Price of Housing',
		container: 'American Economic Review',
		year: 2015,
		volume: '105',
		pages: '958–992',
		url: 'https://econpapers.repec.org/RePEc:aea:aecrev:v:105:y:2015:i:3:p:958-92'
	},
	'jchs-2026-state-of-housing': {
		title: "The State of the Nation's Housing 2026",
		container: 'Joint Center for Housing Studies of Harvard University',
		year: 2026,
		url: 'https://www.jchs.harvard.edu/sites/default/files/reports/files/Harvard_JCHS_The_State_of_the_Nations_Housing_2026.pdf'
	},
	'stlfed-2024-millennials': {
		authors: ['Hernández Kent, A.', 'Ricketts, L. R.'],
		title: 'Millennials and Older Gen Zers Made Significant Wealth Gains in 2022',
		container: 'Federal Reserve Bank of St. Louis, On the Economy',
		year: 2024,
		url: 'https://www.stlouisfed.org/on-the-economy/2024/feb/millennials-older-gen-zers-significant-wealth-gain-2022'
	},
	'jorda-2014-great-mortgaging': {
		authors: ['Jordà, Ò.', 'Schularick, M.', 'Taylor, A. M.'],
		title: 'The Great Mortgaging: Housing Finance, Crises, and Business Cycles',
		container: 'Federal Reserve Bank of San Francisco Working Paper 2014-23',
		year: 2014,
		url: 'https://www.frbsf.org/research-and-insights/publications/working-papers/2014/09/the-great-mortgaging-housing-finance-crises-and-business-cycles/'
	},
	'boe-2021-credit-crises-inequality': {
		authors: ['Bridges, J.', 'Green, G.', 'Joy, M.'],
		title: 'Credit, crises and inequality',
		container: 'Bank of England Staff Working Paper No. 949',
		year: 2021,
		url: 'https://www.bankofengland.co.uk/working-paper/2021/credit-crises-and-inequality'
	},
	'kotlikoff-goodman-2009-back-to-basics': {
		authors: ['Kotlikoff, L. J.', 'Goodman, J. C.'],
		title: 'Back to Basics',
		container: 'The New Republic',
		year: 2009,
		url: 'https://people.bu.edu/kotlikof/newweb/BacktoBasics51409.pdf'
	},
	'chamley-2012-limited-purpose-banking': {
		authors: ['Chamley, C.', 'Kotlikoff, L.', 'Polemarchakis, H.'],
		title: 'Limited-Purpose Banking—Moving from "Trust Me" to "Show Me" Banking',
		container: 'American Economic Review',
		year: 2012,
		volume: '102',
		pages: '113–119',
		url: 'https://econpapers.repec.org/RePEc:aea:aecrev:v:102:y:2012:i:3:p:113-19'
	},
	'wallace-1996-narrow-banking': {
		authors: ['Wallace, N.'],
		title: 'Narrow Banking Meets the Diamond-Dybvig Model',
		container: 'Federal Reserve Bank of Minneapolis Quarterly Review',
		year: 1996,
		volume: '20',
		url: 'https://www.minneapolisfed.org/research/quarterly-review/narrow-banking-meets-the-diamonddybvig-model'
	},
	'fed-2020-ample-reserves': {
		title: 'Federal Reserve Actions to Support the Flow of Credit to Households and Businesses',
		container: 'Board of Governors of the Federal Reserve System',
		year: 2020,
		url: 'https://www.federalreserve.gov/newsevents/pressreleases/monetary20200315b.htm'
	},
	'fed-2026-regulation-d-proposal': {
		title: 'Regulation D: Reserve Requirements of Depository Institutions',
		container: 'Federal Register',
		year: 2026,
		volume: '91',
		pages: '30503–30511',
		url: 'https://www.federalregister.gov/documents/2026/05/26/2026-10377'
	},
	'imf-2012-chicago-plan-revisited': {
		authors: ['Benes, J.', 'Kumhof, M.'],
		title: 'The Chicago Plan Revisited',
		container: 'International Monetary Fund Working Paper WP/12/202',
		year: 2012,
		url: 'https://www.imf.org/external/pubs/ft/wp/2012/wp12202.pdf'
	},
	'positive-money-2013-proposal': {
		// The research files give surnames only, and the source no longer loads.
		authors: ['Jackson', 'Dyson', 'Hodgson'],
		title: 'The Positive Money Proposal',
		container: 'Positive Money',
		year: 2013,
		url: 'https://issuu.com/localmoney/docs/positive_money_-_the_positive_money'
	},
	'wikipedia-swiss-sovereign-money-initiative': {
		title: '2018 Swiss sovereign-money initiative',
		container: 'Wikipedia',
		url: 'https://en.wikipedia.org/wiki/2018_Swiss_sovereign-money_initiative'
	},
	'phillips-1992-chicago-plan': {
		authors: ['Phillips, R. J.'],
		title: 'The "Chicago Plan" and New Deal Banking Reform',
		container: 'Levy Economics Institute of Bard College Working Paper No. 76',
		year: 1992,
		url: 'https://www.levyinstitute.org/publications/the-chicago-plan-and-new-deal-banking-reform'
	},
	'bacchetta-2018-sovereign-money': {
		authors: ['Bacchetta, P.'],
		title: 'The sovereign money initiative in Switzerland: an economic assessment',
		container: 'Swiss Journal of Economics and Statistics',
		year: 2018,
		volume: '154',
		pages: '3',
		url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6214262/'
	},
	'farhi-tirole-2017-shadow-banking': {
		authors: ['Farhi, E.', 'Tirole, J.'],
		title: 'Shadow Banking and the Four Pillars of Traditional Financial Intermediation',
		container: 'National Bureau of Economic Research Working Paper 23930',
		year: 2017,
		url: 'https://www.nber.org/system/files/working_papers/w23930/revisions/w23930.rev0.pdf'
	},
	'cochrane-2014-run-free': {
		authors: ['Cochrane, J. H.'],
		title: 'Toward a run-free financial system',
		year: 2014,
		url: 'https://www.johnhcochrane.com/s/run_free.pdf'
	},
	'wikipedia-program-for-monetary-stability': {
		title: 'A Program for Monetary Stability',
		container: 'Wikipedia',
		url: 'https://en.wikipedia.org/wiki/A_Program_for_Monetary_Stability'
	},
	'sigurjonsson-2015-monetary-reform': {
		authors: ['Sigurjonsson, F.'],
		title: 'Monetary Reform: A better monetary system for Iceland',
		container: 'Government of Iceland',
		year: 2015,
		url: 'https://www.stjornarradid.is/frettir/grein/2015-03-31-Report-Monetary-Reform-A-better-monetary-system-for-Iceland/'
	},
	'snb-2018-jordan-vollgeld': {
		authors: ['Jordan, T.'],
		title: 'Darum schadet Vollgeld der Schweiz',
		container: 'Swiss National Bank',
		year: 2018,
		url: 'https://www.snb.ch/de/mmr/speeches/id/ref_20180503_tjn/source/ref_20180503_tjn.de.pdf'
	},
	'chamley-kotlikoff-2009-limited-purpose-banking': {
		authors: ['Chamley, C.', 'Kotlikoff, L. J.'],
		title: 'Limited Purpose Banking: Putting an End to Financial Crises',
		container: "Financial Times, The Economists' Forum",
		year: 2009,
		url: 'https://people.bu.edu/kotlikof/newweb/LimitedPurposeBanking1-27-09.pdf'
	},
	'reuters-2018-swiss-vote': {
		title: 'Radical Swiss financial reform campaign faces defeat',
		container: 'Reuters, via Business Standard',
		year: 2018,
		url: 'https://www.business-standard.com/amp/article/reuters/radical-swiss-financial-reform-campaign-faces-defeat-118061000467_1.html'
	},
	'bloomberg-2018-swiss-vote': {
		title: 'Swiss Voters Reject Radical Sovereign Money Plan in Landslide',
		container: 'Bloomberg',
		year: 2018,
		url: 'https://www.bloomberg.com/news/articles/2018-06-10/swiss-set-to-reject-sovereign-money-proposal-projection-shows'
	},
	'hanson-2016-banking-regulation': {
		authors: ['Hanson, S.'],
		title: 'Banking Regulation: The Risk of Migration to Shadow Banking',
		container: 'Federal Reserve Bank of Minneapolis',
		year: 2016,
		url: 'https://www.minneapolisfed.org/-/media/files/publications/studies/endingtbtf/september-26-symposium-presentations/hanson_banking-regulation.pdf'
	},
	'mises-1949-human-action': {
		authors: ['Mises, L. von'],
		title: 'Human Action: A Treatise on Economics, ch. XX',
		container: 'Yale University Press; Liberty Fund (Econlib)',
		year: 1949,
		url: 'https://www.econlib.org/library/Mises/HmA/msHmA.html?chapter_num=23'
	},
	'mises-1912-theory-of-money-and-credit': {
		authors: ['Mises, L. von'],
		title: 'The Theory of Money and Credit; Batson, H. E., trans.',
		container: 'Ludwig von Mises Institute',
		year: 1912,
		url: 'https://cdn.mises.org/The%20Theory%20of%20Money%20and%20Credit_3.pdf'
	},
	'cantillon-1755-essai': {
		authors: ['Cantillon, R.'],
		title: 'Essai sur la Nature du Commerce en Général, Part II, ch. VI; Higgs, H., trans.',
		container: 'Liberty Fund (Econlib)',
		year: 1755,
		url: 'https://www.econlib.org/library/NPDBooks/Cantillon/cntNT.html?chapter_num=25'
	},
	'coibion-2017-innocent-bystanders': {
		// The research files give surnames only.
		authors: ['Coibion', 'Gorodnichenko', 'Kueng', 'Silvia'],
		title: 'Innocent Bystanders? Monetary Policy and Inequality',
		container: 'Journal of Monetary Economics',
		year: 2017,
		url: 'https://www.kellogg.northwestern.edu/faculty/research/detail/2017/innocent-bystanders-monetary-policy-and-inequality/'
	},
	'friedman-1968-role-of-monetary-policy': {
		authors: ['Friedman, M.'],
		title: 'The Role of Monetary Policy',
		container: 'American Economic Review',
		year: 1968,
		volume: '58',
		pages: '1–17',
		url: 'https://www.aeaweb.org/aer/top20/58.1.1-17.pdf'
	},
	'anderson-2014-japan-aging': {
		// The research files give surnames only.
		authors: ['Anderson', 'Botman', 'Hunt'],
		title: "Is Japan's Population Aging Deflationary?",
		container: 'International Monetary Fund Working Paper 14/139',
		year: 2014,
		url: 'https://www.imf.org/en/publications/wp/issues/2016/12/31/is-japans-population-aging-deflationary-41812'
	},
	'juselius-takats-2018-demography-inflation': {
		// The research files give surnames only.
		authors: ['Juselius', 'Takáts'],
		title: 'The enduring link between demography and inflation',
		container: 'Bank for International Settlements Working Paper 722',
		year: 2018,
		url: 'https://www.bis.org/publ/work722.htm'
	},
	'katagiri-2020-aging-deflation': {
		// The research files give surnames only.
		authors: ['Katagiri', 'Konishi', 'Ueda'],
		title: 'Aging and Deflation from a Fiscal Perspective',
		container: 'Journal of Monetary Economics',
		year: 2020,
		volume: '111',
		pages: '1–15',
		url: 'https://econpapers.repec.org/RePEc:eee:moneco:v:111:y:2020:i:c:p:1-15'
	},
	'bullard-singh-2017-ngdp-targeting': {
		// The research files give surnames only.
		authors: ['Bullard', 'Singh'],
		title: 'Nominal GDP Targeting with Heterogeneous Labor Supply',
		container: 'Federal Reserve Bank of St. Louis Working Paper 2017-016',
		year: 2017,
		url: 'https://files.stlouisfed.org/files/htdocs/wp/2017/2017-016.pdf'
	},
	'fisher-1933-debt-deflation': {
		authors: ['Fisher, I.'],
		title: 'The Debt-Deflation Theory of Great Depressions',
		container: 'Econometrica',
		year: 1933,
		volume: '1',
		url: 'https://fraser.stlouisfed.org/files/docs/meltzer/fisdeb33.pdf'
	},
	'atkeson-kehoe-2004-deflation-depression': {
		// The research files give surnames only.
		authors: ['Atkeson', 'Kehoe'],
		title: 'Deflation and Depression: Is There an Empirical Link?',
		container: 'American Economic Review',
		year: 2004,
		volume: '94',
		pages: '99–103',
		url: 'https://www.nber.org/papers/w10268'
	},
	'borio-2015-costs-of-deflations': {
		// The research files give surnames only.
		authors: ['Borio', 'Erdem', 'Filardo', 'Hofmann'],
		title: 'The costs of deflations: a historical perspective',
		container: 'BIS Quarterly Review',
		year: 2015,
		url: 'https://www.bis.org/publ/qtrpdf/r_qt1503e.htm'
	},
	'bordo-filardo-2004-deflation': {
		// The research files give surnames only.
		authors: ['Bordo', 'Filardo'],
		title: 'Deflation and Monetary Policy in a Historical Perspective',
		container: 'National Bureau of Economic Research Working Paper 10833',
		year: 2004,
		url: 'https://www.nber.org/papers/w10833.pdf'
	},
	'voto-2018-vollgeld': {
		authors: ['Milic, T.', 'Reiss, T.', 'Kübler, D.', 'Tresch, A.', 'Scaperrotta, L.', 'Lauener, L.'],
		title: 'VOTO-Studie zur eidgenössischen Volksabstimmung vom 10. Juni 2018',
		container: 'VOTO',
		year: 2018,
		url: 'https://swissvotes.ch/vote/618.00/nachbefragung-de.pdf'
	},
	'swiss-federal-council-2016-vollgeld': {
		title: 'Federal Council adopts dispatch on Vollgeld initiative',
		container: 'Swiss Federal Council',
		year: 2016,
		url: 'https://admin.ch/gov/en/start/documentation/media-releases.msg-id-64444.html'
	},
	'swissinfo-2018-vollgeld-poll': {
		// Title checked against the page's headline (2026-12-19).
		title: 'Die Vollgeld-Initiative hat kaum eine Chance',
		container: 'swissinfo.ch',
		year: 2018,
		url: 'https://www.swissinfo.ch/ger/politik/abstimmung-vom-10-juni-2018_die-vollgeld-initiative-hat-kaum-eine-chance/44093708'
	},
	'moneycab-2018-vollgeld-poll': {
		title: 'Mehrheit für Geldspielgesetz – Vollgeld-Initiative ist chancenlos',
		container: 'Moneycab',
		year: 2018,
		url: 'https://www.moneycab.com/schweiz/mehrheit-fuer-geldspielgesetz-vollgeld-initiative-ist-chancenlos/amp/'
	},
	// Intellectual property abolition.
	'wikipedia-venetian-patent-statute': {
		title: 'Venetian Patent Statute',
		container: 'Wikipedia',
		url: 'https://en.wikipedia.org/wiki/Venetian_Patent_Statute'
	},
	'moser-2005-patent-laws-worlds-fairs': {
		authors: ['Moser, P.'],
		title: "How Do Patent Laws Influence Innovation? Evidence from Nineteenth-Century World's Fairs",
		container: 'American Economic Review',
		year: 2005,
		volume: '95',
		pages: '1214–1236',
		url: 'https://www.nber.org/papers/w9909'
	},
	'moser-2012-innovation-without-patents': {
		authors: ['Moser, P.'],
		title: "Innovation without Patents: Evidence from World's Fairs",
		container: 'Journal of Law and Economics',
		year: 2012,
		volume: '55',
		url: 'https://www.nber.org/papers/w13294'
	},
	'copyright-office-2016-chace-act': {
		authors: ['Maloney, W. A.'],
		title: 'First Foreign Copyright Registered 125 Years Ago',
		container: 'U.S. Copyright Office, Copyright Notices',
		year: 2016,
		url: 'https://copyright.gov/history/lore/pdfs/201602%20CLore_February2016.pdf'
	},
	'conan-ip-clause': {
		title: "Overview of Congress's Power Over Intellectual Property",
		container: 'Constitution Annotated, Legal Information Institute, Cornell Law School',
		url: 'https://www.law.cornell.edu/constitution-conan/article-1/section-8/clause-8/overview-of-congresss-power-over-intellectual-property'
	},
	'ipwatchdog-2018-constitution': {
		title: 'Patents, Copyrights and the Constitution',
		container: 'IPWatchdog',
		year: 2018,
		url: 'https://www.ipwatchdog.com/2018/02/19/patents-copyrights-constitution/'
	},
	'boldrin-levine-2013-case-against-patents': {
		authors: ['Boldrin, M.', 'Levine, D. K.'],
		title: 'The Case against Patents',
		container: 'Journal of Economic Perspectives',
		year: 2013,
		volume: '27',
		pages: '3–22',
		url: 'https://www.aeaweb.org/articles?id=10.1257/jep.27.1.3'
	},
	'cohen-nelson-walsh-2000-protecting-assets': {
		authors: ['Cohen, W. M.', 'Nelson, R. R.', 'Walsh, J. P.'],
		title: 'Protecting Their Intellectual Assets: Appropriability Conditions and Why U.S. Manufacturing Firms Patent (or Not)',
		container: 'National Bureau of Economic Research Working Paper 7552',
		year: 2000,
		url: 'https://www.nber.org/papers/w7552'
	},
	'levin-1987-appropriating-returns': {
		authors: ['Levin, R. C.', 'Klevorick, A. K.', 'Nelson, R. R.', 'Winter, S. G.'],
		title: 'Appropriating the Returns from Industrial Research and Development',
		container: 'Brookings Papers on Economic Activity',
		year: 1987,
		volume: '1987 (3)',
		pages: '783–832',
		url: 'https://www.brookings.edu/wp-content/uploads/1987/12/1987c_bpea_levin_klevorick_nelson_winter_gilbert_griliches.pdf'
	},
	'sakakibara-branstetter-2001-japan-patents': {
		authors: ['Sakakibara, M.', 'Branstetter, L.'],
		title: 'Do Stronger Patents Induce More Innovation? Evidence from the 1988 Japanese Patent Law Reforms',
		container: 'RAND Journal of Economics',
		year: 2001,
		volume: '32',
		pages: '77–100',
		url: 'https://www.nber.org/papers/w7066'
	},
	'lerner-2002-patent-protection-150-years': {
		authors: ['Lerner, J.'],
		title: 'Patent Protection and Innovation Over 150 Years',
		container: 'National Bureau of Economic Research Working Paper 8977',
		year: 2002,
		url: 'https://www.nber.org/papers/w8977'
	},
	'galasso-schankerman-2015-cumulative-innovation': {
		authors: ['Galasso, A.', 'Schankerman, M.'],
		title: 'Patents and Cumulative Innovation: Causal Evidence from the Courts',
		container: 'Quarterly Journal of Economics',
		year: 2015,
		volume: '130',
		pages: '317–369',
		url: 'https://sticerd.lse.ac.uk/_new/publications/abstract?index=4204'
	},
	'copyright-office-2025-ai-copyrightability': {
		title: 'Copyright and Artificial Intelligence, Part 2: Copyrightability',
		container: 'U.S. Copyright Office',
		year: 2025,
		url: 'https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf'
	},
	'budish-roin-williams-2015-long-term-research': {
		authors: ['Budish, E.', 'Roin, B. N.', 'Williams, H.'],
		title: 'Do Firms Underinvest in Long-Term Research? Evidence from Cancer Clinical Trials',
		container: 'American Economic Review',
		year: 2015,
		volume: '105',
		pages: '2044–2085',
		url: 'https://www.aeaweb.org/articles?id=10.1257/aer.20131176'
	},
	'wouters-2020-rd-investment': {
		// The corrected version (2022). The originally published figures are superseded.
		authors: ['Wouters, O. J.', 'McKee, M.', 'Luyten, J.'],
		title: 'Estimated Research and Development Investment Needed to Bring a New Medicine to Market, 2009–2018',
		container: 'JAMA',
		year: 2020,
		volume: '323',
		url: 'https://jamanetwork.com/journals/jama/fullarticle/2762311'
	},
	'sertkaya-2024-drug-development-costs': {
		authors: ['Sertkaya, A.', 'Beleche, T.', 'Jessup, A.', 'Sommers, B. D.'],
		title: 'Costs of Drug Development and Research and Development Intensity in the US, 2000–2018',
		container: 'JAMA Network Open',
		year: 2024,
		volume: '7',
		pages: 'e2415445',
		url: 'https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2820562'
	},
	'mulcahy-2025-drug-development-costs': {
		// Linked through RAND's release on the study.
		authors: ['Mulcahy, A. W.', 'Rennane, S.', 'Schwam, D.', 'Dickerson, R.', 'Baker, L.', 'Shetty, K.'],
		title: 'Use of Clinical Trial Characteristics to Estimate Costs of New Drug Development',
		container: 'JAMA Network Open',
		year: 2025,
		volume: '8',
		pages: 'e2453275',
		url: 'https://www.eurekalert.org/news-releases/1069759'
	},
	'dimasi-2016-rd-costs': {
		authors: ['DiMasi, J. A.', 'Grabowski, H. G.', 'Hansen, R. W.'],
		title: 'Innovation in the Pharmaceutical Industry: New Estimates of R&D Costs',
		container: 'Journal of Health Economics',
		year: 2016,
		volume: '47',
		pages: '20–33',
		url: 'https://ideas.repec.org/a/eee/jhecon/v47y2016icp20-33.html'
	},
	'iqvia-2026-returns-on-innovation': {
		title: 'Measuring Returns on Investment in Biopharmaceutical Innovation',
		container: 'IQVIA Institute',
		year: 2026,
		url: 'https://www.iqvia.com/insights/the-iqvia-institute/reports-and-publications/reports/measuring-returns-on-investment-in-biopharmaceutical-innovation'
	},
	'bls-2026-employment-by-sector': {
		title: 'The Employment Situation, Table B-1: Employees on nonfarm payrolls by industry sector and selected industry detail',
		container: 'U.S. Bureau of Labor Statistics',
		year: 2026,
		url: 'https://www.bls.gov/news.release/empsit.t17.htm'
	},
	'cms-nhe-fact-sheet': {
		title: 'NHE Fact Sheet',
		container: 'Centers for Medicare & Medicaid Services',
		year: 2026,
		url: 'https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data/nhe-fact-sheet'
	},
	'fred-health-care-value-added': {
		title: 'Value Added by Industry: Health Care and Social Assistance as a Percentage of GDP',
		container: 'FRED, Federal Reserve Bank of St. Louis, from the U.S. Bureau of Economic Analysis',
		year: 2026,
		url: 'https://fred.stlouisfed.org/series/VAPGDPHCSA'
	},
	'fred-real-estate-value-added': {
		title: 'Value Added by Industry: Real Estate and Rental and Leasing as a Percentage of GDP',
		container: 'FRED, Federal Reserve Bank of St. Louis, from the U.S. Bureau of Economic Analysis',
		year: 2026,
		url: 'https://fred.stlouisfed.org/series/VAPGDPRL'
	},
	'fred-manufacturing-value-added': {
		title: 'Value Added by Industry: Manufacturing as a Percentage of GDP',
		container: 'FRED, Federal Reserve Bank of St. Louis, from the U.S. Bureau of Economic Analysis',
		year: 2026,
		url: 'https://fred.stlouisfed.org/series/VAPGDPMA'
	},
	'cleary-2018-nih-drug-approvals': {
		authors: ['Cleary, E. G.', 'Beierlein, J. M.', 'Khanuja, N. S.', 'McNamee, L. M.', 'Ledley, F. D.'],
		title: 'Contribution of NIH funding to new drug approvals 2010–2016',
		container: 'Proceedings of the National Academy of Sciences',
		year: 2018,
		volume: '115',
		url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5878010/'
	},
	'gov-uk-2020-recovery-trial': {
		title: "World's largest trial of potential coronavirus treatments rolled out across the UK",
		container: 'UK Government',
		year: 2020,
		url: 'https://www.gov.uk/government/news/worlds-largest-trial-of-potential-coronavirus-treatments-rolled-out-across-the-uk'
	},
	'pharmaphorum-2020-dexamethasone': {
		title: 'Major breakthrough as cheap steroid cuts deaths in COVID-19 patients',
		container: 'pharmaphorum',
		year: 2020,
		url: 'https://pharmaphorum.com/news/major-breakthrough-as-cheap-steroid-cuts-deaths-in-covid-19-patients'
	},
	'kremer-1998-patent-buyouts': {
		authors: ['Kremer, M.'],
		title: 'Patent Buyouts: A Mechanism for Encouraging Innovation',
		container: 'Quarterly Journal of Economics',
		year: 1998,
		volume: '113',
		pages: '1137–1167',
		url: 'https://econpapers.repec.org/RePEc:oup:qjecon:v:113:y:1998:i:4:p:1137-1167'
	},
	'medical-innovation-prize-fund-act-2013': {
		title: 'Medical Innovation Prize Fund Act, S. 627, 113th Congress',
		container: 'U.S. Government Publishing Office',
		year: 2013,
		url: 'https://www.govinfo.gov/content/pkg/BILLS-113s627is/xml/BILLS-113s627is.xml'
	},
	'ballreich-2021-nih-allocation': {
		authors: ['Ballreich, J. M.', 'Gross, C. P.', 'Powe, N. R.', 'Anderson, G. F.'],
		title: 'Allocation of National Institutes of Health Funding by Disease Category in 2008 and 2019',
		container: 'JAMA Network Open',
		year: 2021,
		volume: '4',
		url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7841468'
	},
	'gillum-2011-nih-burden': {
		authors: ['Gillum, L. A.', 'Gouveia, C.', 'Dorsey, E. R.', 'Pletcher, M.', 'Mathers, C. D.', 'McCulloch, C. E.', 'Johnston, S. C.'],
		title: 'NIH Disease Funding Levels and Burden of Disease',
		container: 'PLoS ONE',
		year: 2011,
		volume: '6',
		pages: 'e16837',
		url: 'https://doaj.org/article/af7c6e1420a440419ca5a87bffee5c25'
	},
	'best-2012-disease-politics': {
		// Linked through the University of Michigan's release on the study.
		authors: ['Best, R. K.'],
		title: 'Disease Politics and Medical Research Funding: Three Ways Advocacy Shapes Policy',
		container: 'American Sociological Review',
		year: 2012,
		volume: '77',
		pages: '780–803',
		url: 'https://news.umich.edu/?p=20816'
	},
	'png-2017-secrecy-and-patents': {
		authors: ['Png, I. P. L.'],
		title: 'Secrecy and Patents: Theory and Evidence from the Uniform Trade Secrets Act',
		container: 'Strategy Science',
		year: 2017,
		volume: '2',
		pages: '176–193',
		url: 'https://pubsonline.informs.org/doi/full/10.1287/stsc.2017.0035'
	},
	'wto-trips-patents': {
		title: 'Agreement on Trade-Related Aspects of Intellectual Property Rights, Part II, Section 5: Patents',
		container: 'World Trade Organization',
		year: 1994,
		url: 'https://www.wto.org/english/docs_e/legal_e/27-trips_04c_e.htm'
	},
	'wto-trips-copyright': {
		title: 'Agreement on Trade-Related Aspects of Intellectual Property Rights, Part II, Section 1: Copyright and Related Rights',
		container: 'World Trade Organization',
		year: 1994,
		url: 'https://www.wto.org/english/docs_e/legal_e/27-trips_04_e.htm'
	},
	'wto-marrakesh-agreement': {
		title: 'Marrakesh Agreement Establishing the World Trade Organization',
		container: 'World Trade Organization',
		year: 1994,
		url: 'https://www.wto.org/english/docs_e/legal_e/04-wto_e.htm'
	},
	'wto-dsu': {
		title: 'Understanding on Rules and Procedures Governing the Settlement of Disputes, Article 22',
		container: 'World Trade Organization',
		year: 1994,
		url: 'https://www.wto.org/english/docs_e/legal_e/28-dsu_e.htm'
	},
	'fred-ip-receipts': {
		title: 'Exports of Services: Charges for the Use of Intellectual Property n.i.e.',
		container: 'FRED, Federal Reserve Bank of St. Louis, from the U.S. Bureau of Economic Analysis',
		year: 2026,
		url: 'https://fred.stlouisfed.org/data/IEAXSIPA'
	},
	'crs-2025-wto-membership': {
		title: 'Congressional Review of U.S. Membership in the WTO',
		container: 'Congressional Research Service, In Focus IF12997',
		year: 2025,
		url: 'https://www.everycrsreport.com/files/2025-05-12_IF12997_c84f8615e75968ab6ff3cbfa24c60b961030982d.html'
	},
	'wto-trips-amendment': {
		title: 'Intellectual property (TRIPS) and public health: Members accepting amendment',
		container: 'World Trade Organization',
		year: 2026,
		url: 'https://www.wto.org/english/tratop_e/trips_e/amendment_e.htm'
	},
	'wto-2022-mc12-trade-and-health': {
		title: 'Trade and health: WTO response to the COVID-19 pandemic (MC12 briefing note)',
		container: 'World Trade Organization',
		year: 2022,
		url: 'https://www.wto.org/english/thewto_e/minist_e/mc12_e/briefing_notes_e/bftrade_and_health_e.htm'
	},
	'cusma-chapter-20': {
		title: 'Canada–United States–Mexico Agreement, Chapter 20: Intellectual Property Rights',
		container: 'Global Affairs Canada',
		year: 2020,
		url: 'https://www.international.gc.ca/trade-commerce/trade-agreements-accords-commerciaux/agr-acc/cusma-aceum/text-texte/20.aspx?lang=eng'
	},
	'usmca-chapter-34': {
		title: 'United States–Mexico–Canada Agreement, Chapter 34: Final Provisions',
		container: 'Office of the United States Trade Representative',
		year: 2020,
		url: 'https://ustr.gov/sites/default/files/files/agreements/FTA/USMCA/Text/34_Final_Provisions.pdf'
	},
	'ustr-2026-usmca-joint-review': {
		title: 'Ambassador Greer Issues Statement on the USMCA Joint Review',
		container: 'Office of the United States Trade Representative',
		year: 2026,
		url: 'https://ustr.gov/about/policy-offices/press-office/press-releases/2026/july/ambassador-greer-issues-statement-usmca-joint-review'
	},
	'iisd-2026-usmca-annual-reviews': {
		// Title from the article's URL; the page refused automated fetches (2026-12-19).
		title: 'United States declines to renew USMCA at first joint review, triggering annual reviews',
		container: 'International Institute for Sustainable Development, Investment Treaty News',
		year: 2026,
		url: 'https://www.iisd.org/itn/2026/09/09/united-states-declines-to-renew-usmca-at-first-joint-review-triggering-annual-reviews/'
	},
	'wipo-berne-convention': {
		title: 'Berne Convention for the Protection of Literary and Artistic Works',
		container: 'World Intellectual Property Organization',
		year: 1979,
		url: 'https://www.wipo.int/wipolex/en/text/283698'
	},
	'giorcelli-moser-2020-opera': {
		authors: ['Giorcelli, M.', 'Moser, P.'],
		title: 'Copyrights and Creativity: Evidence from Italian Opera in the Napoleonic Age',
		container: 'Journal of Political Economy',
		year: 2020,
		volume: '128',
		pages: '4163–4210',
		url: 'https://ideas.repec.org/a/ucp/jpolec/doi10.1086-710534.html'
	},
	'nyu-stern-moser-copyright-creativity': {
		title: 'Copyright Law as the Muse of Creativity',
		container: 'NYU Stern School of Business',
		url: 'https://www.stern.nyu.edu/experience-stern/faculty-research/moser-copyright-law-creativity'
	},
	'wikipedia-moonlight': {
		title: 'Moonlight (2016 film)',
		container: 'Wikipedia',
		url: 'https://en.wikipedia.org/wiki/Moonlight_(2016_film)'
	},
	'wikipedia-everything-everywhere': {
		title: 'Everything Everywhere All at Once',
		container: 'Wikipedia',
		url: 'https://en.wikipedia.org/wiki/Everything_Everywhere_All_at_Once'
	},
	'wikipedia-anora': {
		title: 'Anora',
		container: 'Wikipedia',
		url: 'https://en.wikipedia.org/wiki/Anora'
	},
	'telang-waldfogel-2014-bollywood': {
		authors: ['Telang, R.', 'Waldfogel, J.'],
		title: 'Piracy and New Product Creation: A Bollywood Story',
		container: 'Carnegie Mellon University',
		year: 2014,
		url: 'https://www.cmu.edu/entertainment-analytics/documents/impact-of-piracy-on-sales-and-creativity/piracy-and-new-product-creation.pdf'
	},
	'born2invest-2026-star-citizen': {
		authors: ['Sigerson, J. F.'],
		title: 'Star Citizen Surpasses $1 Billion in Crowdfunding Amid Ongoing 14-Year Development',
		container: 'Born2Invest',
		year: 2026,
		url: 'https://born2invest.com/articles/star-citizen-1b-crowdfunding/'
	},
	'aaf-2025-fy2025-deficit': {
		title: 'CBO: FY 2025 Budget Deficit Totaled $1.8 Trillion',
		container: 'American Action Forum',
		year: 2025,
		url: 'https://www.americanactionforum.org/insight/cbo-fy-2025-budget-deficit-totaled-1-8-trillion/'
	},
	'census-2026-national-population': {
		title: 'National Population by Characteristics: 2020-2025',
		container: 'US Census Bureau',
		year: 2026,
		url: 'https://www.census.gov/data/tables/time-series/demo/popest/2020s-national-detail.html'
	},
	'rossbach-widerquist-2025-falling-cost': {
		authors: ['Rossbach', 'Widerquist, K.'],
		title: 'The Falling Cost of Basic Income in the United States, 1967–2024',
		container: 'Basic Income Studies',
		year: 2025,
		url: 'https://www.degruyterbrill.com/document/doi/10.1515/bis-2025-0024/pdf'
	},
	'moffitt-2003-negative-income-tax': {
		authors: ['Moffitt, R. A.'],
		title: 'The Negative Income Tax and the Evolution of U.S. Welfare Policy',
		container: 'Journal of Economic Perspectives',
		year: 2003,
		volume: '17',
		pages: '119–140',
		url: 'https://cpi.stanford.edu/_media/pdf/Reference%20Media/Moffitt_2003_Policy.pdf'
	},
	'hoynes-rothstein-2019-ubi': {
		authors: ['Hoynes, H. W.', 'Rothstein, J.'],
		title: 'Universal Basic Income in the US and Advanced Countries',
		container: 'National Bureau of Economic Research, Working Paper 25538',
		year: 2019,
		url: 'https://www.nber.org/papers/w25538'
	},
	'usda-ers-2026-food-assistance-fy2025': {
		title: 'The Food and Nutrition Assistance Landscape: Fiscal Year 2025 Annual Report',
		container: 'USDA Economic Research Service, EIB-304',
		year: 2026,
		url: 'https://ers.usda.gov/media/29245/eib-304.pdf'
	},
	'ssa-2026-ssi-annual-report': {
		title: 'SSI Annual Report 2026: Executive Summary',
		container: 'Social Security Administration',
		year: 2026,
		url: 'https://www.ssa.gov/OACT/ssir/SSI26/C_exec_sum.html'
	},
	'liheap-clearinghouse-2025-ocs-resources': {
		title: 'OCS Announces Resources to Address Wildfire and Extreme Heat Conditions',
		container: 'The LIHEAP Clearinghouse',
		year: 2025,
		url: 'https://liheapch.ncat.org/node/2864'
	},
	'nyosc-2025-tanf': {
		title: 'Temporary Assistance for Needy Families',
		container: 'Office of the New York State Comptroller',
		year: 2025,
		url: 'https://www.osc.ny.gov/reports/budget/fed-funding-ny/temporary-assistance-needy-families'
	},
	'pgpf-2025-refundable-tax-credits': {
		title: 'What Are Refundable Tax Credits?',
		container: 'Peter G. Peterson Foundation',
		year: 2025,
		url: 'https://www.pgpf.org/article/what-are-refundable-tax-credits/'
	},
	'pgpf-2025-housing-support': {
		title: 'How Much Does the Federal Government Spend on Housing Support?',
		container: 'Peter G. Peterson Foundation',
		year: 2025,
		url: 'https://www.pgpf.org/article/how-does-the-federal-government-support-housing-for-low-income-households/'
	},
	'crs-2025-snap-pl-119-21': {
		title: 'SNAP and Related Nutrition Programs in P.L. 119-21: An Overview',
		container: 'Congressional Research Service, Report R48552',
		year: 2025,
		url: 'https://www.congress.gov/crs_external_products/R/PDF/R48552/R48552.7.pdf'
	},
	'georgetown-ccf-2025-cbo-coverage': {
		title: 'New CBO Health Coverage Estimates of Budget Reconciliation Law',
		container: 'Georgetown University Center for Children and Families',
		year: 2025,
		url: 'https://ccf.georgetown.edu/2025/08/14/new-cbo-health-coverage-estimates-of-budget-reconciliation-law/'
	},
	'kff-2026-marketplace-subsidy-changes': {
		title: 'Frequently Asked Questions about the ACA’s Health Insurance Marketplace',
		container: 'KFF',
		year: 2026,
		url: 'https://www.kff.org/faqs/faqs-health-insurance-marketplace-and-the-aca/what-kind-of-recent-changes-to-the-marketplace-premium-subsidies-have-happened-that-i-should-know-about/'
	},
	'cbo-2026-budget-outlook-testimony': {
		title: 'Testimony on The Budget and Economic Outlook: 2026 to 2036',
		container: 'Congressional Budget Office',
		year: 2026,
		url: 'https://www.cbo.gov/publication/62207'
	},
	'vivalt-2024-guaranteed-income-employment': {
		authors: ['Vivalt, E.', 'Rhodes, E.', 'Bartik, A. W.', 'Broockman, D. E.', 'Krause, P.', 'Miller, S.'],
		title: 'The Employment Effects of a Guaranteed Income: Experimental Evidence from Two U.S. States',
		container: 'National Bureau of Economic Research, Working Paper 32719',
		year: 2024,
		url: 'https://www.nber.org/papers/w32719'
	},
	'bartik-2024-cash-transfers-balance-sheets': {
		authors: ['Bartik, A. W.', 'Rhodes, E.', 'Broockman, D. E.', 'Krause, P.', 'Miller, S.', 'Vivalt, E.'],
		title: 'The Impact of Unconditional Cash Transfers on Consumption and Household Balance Sheets: Experimental Evidence from Two US States',
		container: 'National Bureau of Economic Research, Working Paper 32784',
		year: 2024,
		url: 'https://ideas.repec.org/p/nbr/nberwo/32784.html'
	},
	'verho-2021-removing-welfare-traps': {
		authors: ['Verho, J.', 'Hämäläinen, K.', 'Kanninen, O.'],
		title: 'Removing Welfare Traps: Employment Responses in the Finnish Basic Income Experiment',
		container: 'VATT Institute for Economic Research, Working Paper 142',
		year: 2021,
		url: 'https://www.doria.fi/bitstream/10024/180639/1/vatt-working-papers-142-removing-welfare-traps--employment-responses-in-the-finnish-basic-income-experiment.pdf'
	},
	'jones-marinescu-2022-alaska': {
		authors: ['Jones, D.', 'Marinescu, I.'],
		title: 'The Labor Market Impacts of Universal and Permanent Cash Transfers: Evidence from the Alaska Permanent Fund',
		container: 'American Economic Journal: Economic Policy',
		year: 2022,
		volume: '14',
		pages: '315–340',
		url: 'https://econpapers.repec.org/RePEc:aea:aejpol:v:14:y:2022:i:2:p:315-40'
	},
	'widerquist-nit-experiments': {
		authors: ['Widerquist, K.'],
		title: 'The Negative Income Tax Experiments of the 1970s',
		year: 2005,
		url: 'https://widerquist.com/wp-content/uploads/2024/03/The-Negative-Income-Tax-experiments-of-the-1970s-103.pdf'
	},
	'burtless-1986-work-response': {
		authors: ['Burtless, G.'],
		title: 'The Work Response to a Guaranteed Income: A Survey of Experimental Evidence',
		container: 'Federal Reserve Bank of Boston, Conference Series 30',
		year: 1986,
		url: 'https://www.bostonfed.org/economic/conf/conf30/conf30b.pdf'
	},
	'kff-2026-employer-family-premiums': {
		title: 'Workers Now Pay $7,471 on Average Annually for Family Health Coverage, Up 9% or $621 from 2025, Benchmark Employer Health Benefits Survey Finds',
		container: 'KFF',
		year: 2026,
		url: 'https://www.kff.org/other-health/workers-now-pay-7471-on-average-annually-for-family-health-coverage-up-9-or-621-from-2025-benchmark-employer-health-benefits-survey-finds/'
	},
	'fierce-2026-employer-premiums': {
		title: 'KFF: Employer family premiums up 5% to $28K in 2026',
		container: 'Fierce Healthcare',
		year: 2026,
		url: 'https://www.fiercehealthcare.com/payers/kff-employer-family-premiums-5-28k-2026'
	},
	'kff-2026-aca-2027-open-enrollment': {
		title: '9 Things to Watch for the 2027 ACA Open Enrollment Period',
		container: 'KFF',
		year: 2026,
		url: 'https://www.kff.org/affordable-care-act/9-things-to-watch-for-the-2027-aca-open-enrollment-period/'
	},
	'finkelstein-hendren-shepard-2019-massachusetts': {
		authors: ['Finkelstein, A.', 'Hendren, N.', 'Shepard, M.'],
		title: 'Subsidizing Health Insurance for Low-Income Adults: Evidence from Massachusetts',
		container: 'American Economic Review',
		year: 2019,
		volume: '109',
		pages: '1530–1567',
		url: 'https://economics.mit.edu/sites/default/files/2023-07/aer.20171455.pdf'
	},
	'finkelstein-hendren-luttmer-2019-value-of-medicaid': {
		authors: ['Finkelstein, A.', 'Hendren, N.', 'Luttmer, E. F. P.'],
		title: 'The Value of Medicaid: Interpreting Results from the Oregon Health Insurance Experiment',
		container: 'Journal of Political Economy',
		year: 2019,
		volume: '127',
		pages: '2836–2874',
		url: 'https://hendren.scholars.harvard.edu/publications/value-medicaid-interpreting-results-oregon-health-insurance-experiment'
	},
	'kff-2025-medicaid-spending-per-enrollee': {
		title: 'A Look at Variation in Medicaid Spending Per Enrollee by Group and Across States',
		container: 'KFF',
		year: 2025,
		url: 'https://www.kff.org/medicaid/a-look-at-variation-in-medicaid-spending-per-enrollee-by-group-and-across-states/'
	},
	'gao-2007-advance-eitc': {
		title: "Advance Earned Income Tax Credit: Low Use and Small Dollars Paid Impede IRS's Efforts to Reduce High Noncompliance",
		container: 'U.S. Government Accountability Office, GAO-07-1110',
		year: 2007,
		url: 'https://www.gao.gov/products/GAO-07-1110'
	},
	'tax-foundation-2010-advance-eitc': {
		title: 'Obama Proposes Elimination of Advance Earned Income Tax Credit',
		container: 'Tax Foundation',
		year: 2010,
		url: 'https://taxfoundation.org/blog/obama-proposes-elimination-advance-earned-income-tax-credit/'
	},
	'irs-2026-ptc-repayment-caps': {
		title: 'Repayment caps eliminated for excess advance payments of the Premium Tax Credit',
		container: 'Internal Revenue Service',
		year: 2026,
		url: 'https://www.irs.gov/tax-professionals/eitc-central/repayment-caps-eliminated-for-excess-advance-payments-of-the-premium-tax-credit'
	},
	'crs-2022-rail-strike-legislation': {
		title: 'Legislation to Avert Railroad Strike Advances',
		container: 'Congressional Research Service, Insight IN11966',
		year: 2022,
		url: 'https://www.everycrsreport.com/reports/IN11966.html'
	},
	'freking-funk-2022-senate-rail-strike': {
		authors: ['Freking, K.', 'Funk, J.'],
		title: 'Senate votes to avert freight rail strike amid economic concern',
		container: 'PBS NewsHour (Associated Press)',
		year: 2022,
		url: 'https://www.pbs.org/newshour/politics/congress-votes-to-avert-rail-strike-amid-dire-warnings'
	},
	'union-pacific-2023-sick-leave': {
		title: 'Union Pacific Railroad Reaches Paid Sick Leave Agreements with Eight Labor Unions',
		container: 'Union Pacific (PR Newswire)',
		year: 2023,
		url: 'https://prnewswire.com/news-releases/union-pacific-railroad-reaches-paid-sick-leave-agreements-with-eight-labor-unions-301778740.html'
	},
	'cnn-2023-csx-sick-days': {
		title: 'Rail unions reach deal with CSX railroad for paid sick time',
		container: 'ABC17 News (CNN)',
		year: 2023,
		url: 'https://abc17news.com/money/cnn-business-consumer/2023/02/07/two-rail-unions-reach-deal-with-csx-railroad-for-paid-sick-time/'
	},
	'ksat-2022-rail-strike-cost': {
		title: 'As deadline looms, railroads say strike would cost $2B a day',
		container: 'KSAT (Associated Press)',
		year: 2022,
		url: 'https://www.ksat.com/news/politics/2022/09/08/as-deadline-looms-railroads-say-strike-would-cost-2b-a-day/'
	},
	'crs-2023-taft-hartley-emergency': {
		title: "The UPS-Teamsters Labor Dispute and Taft-Hartley's National Emergency Provisions",
		container: 'Congressional Research Service, In Focus IF12474',
		year: 2023,
		url: 'https://www.everycrsreport.com/files/2023-08-16_IF12474_d0d87717ec6401e445305051bd8b17a1ce78b399.pdf'
	},
	'hall-2004-port-lockout': {
		authors: ['Hall, P. V.'],
		title: '"We\'d Have to Sink the Ships": Impact Studies and the 2002 West Coast Port Lockout',
		container: 'Economic Development Quarterly',
		year: 2004,
		volume: '18',
		pages: '354–367',
		url: 'https://econpapers.repec.org/RePEc:sae:ecdequ:v:18:y:2004:i:4:p:354-367'
	},
	'lii-18-usc-1918': {
		title: '18 U.S. Code § 1918: Disloyalty and asserting the right to strike against the Government',
		container: 'Legal Information Institute, Cornell Law School',
		url: 'https://www.law.cornell.edu/uscode/text/18/1918'
	},
	'aba-journal-2012-patco': {
		title: 'August 5, 1981: Reagan fires air traffic controllers',
		container: 'ABA Journal',
		year: 2012,
		url: 'https://www.abajournal.com/magazine/article/august_5_1981_reagan_fires_air_traffic_controllers'
	},
	'nlrb-right-to-strike': {
		title: 'The Right to Strike',
		container: 'National Labor Relations Board',
		url: 'https://www.nlrb.gov/strikes'
	},
	'american-ship-building-1965': {
		title: 'American Ship Building Co. v. National Labor Relations Board, 380 U.S. 300',
		container: 'Legal Information Institute, Cornell Law School',
		year: 1965,
		url: 'https://www.law.cornell.edu/supremecourt/text/380/300'
	},
	'bls-2026-union-members': {
		title: 'Union Members — 2025',
		container: 'U.S. Bureau of Labor Statistics',
		year: 2026,
		url: 'https://www.bls.gov/news.release/union2.nr0.htm'
	},
	'farber-western-2000-union-decline': {
		authors: ['Farber, H. S.', 'Western, B.'],
		title: 'Round Up the Usual Suspects: The Decline of Unions in the Private Sector, 1973–1998',
		container: 'Princeton University, Industrial Relations Section, Working Paper 437',
		year: 2000,
		url: 'https://ideas.repec.org/p/pri/indrel/437.html'
	},
	'pierce-schott-2014-manufacturing-decline': {
		authors: ['Pierce, J. R.', 'Schott, P. K.'],
		title: 'The Surprisingly Swift Decline of U.S. Manufacturing Employment',
		container: 'Board of Governors of the Federal Reserve System, Finance and Economics Discussion Series 2014-04',
		year: 2014,
		url: 'https://www.federalreserve.gov/pubs/feds/2014/201404/index.html'
	},
	'autor-dorn-hanson-2016-china-shock': {
		authors: ['Autor, D. H.', 'Dorn, D.', 'Hanson, G. H.'],
		title: 'The China Shock: Learning from Labor-Market Adjustment to Large Changes in Trade',
		container: 'Annual Review of Economics',
		year: 2016,
		volume: '8',
		pages: '205–240',
		url: 'https://ideas.repec.org/a/anr/reveco/v8y2016p205-240.html'
	},
	'acemoglu-restrepo-2020-robots': {
		authors: ['Acemoglu, D.', 'Restrepo, P.'],
		title: 'Robots and Jobs: Evidence from US Labor Markets',
		container: 'Journal of Political Economy',
		year: 2020,
		volume: '128',
		pages: '2188–2244',
		url: 'https://econpapers.repec.org/RePEc:ucp:jpolec:doi:10.1086/705716'
	},
	'munch-olney-2024-offshoring-unions': {
		authors: ['Munch, J. R.', 'Olney, W. W.'],
		title: 'Offshoring and the Decline of Unions',
		container: 'IZA Institute of Labor Economics, Discussion Paper 17116',
		year: 2024,
		url: 'https://docs.iza.org/dp17116.pdf'
	},
	'fallick-hassett-1999-union-certification': {
		authors: ['Fallick, B. C.', 'Hassett, K. A.'],
		title: 'Investment and Union Certification',
		container: 'Journal of Labor Economics',
		year: 1999,
		volume: '17',
		pages: '570–589',
		url: 'https://www.federalreserve.gov/econres/feds/investment-and-union-certification.htm'
	},
	'bradley-kim-tian-2017-unions-innovation': {
		authors: ['Bradley, D.', 'Kim, I.', 'Tian, X.'],
		title: 'Do Unions Affect Innovation?',
		container: 'Management Science',
		year: 2017,
		volume: '63',
		pages: '2251–2271',
		url: 'https://pubsonline.informs.org/doi/references/10.1287/mnsc.2015.2414'
	},
	'wolfers-zitzewitz-2004-prediction-markets': {
		authors: ['Wolfers, J.', 'Zitzewitz, E.'],
		title: 'Prediction Markets',
		container: 'National Bureau of Economic Research, Working Paper 10504',
		year: 2004,
		url: 'https://www.nber.org/system/files/working_papers/w10504/w10504.pdf'
	},
	'berg-nelson-rietz-2008-prediction-markets': {
		authors: ['Berg, J. E.', 'Nelson, F. D.', 'Rietz, T. A.'],
		title: 'Prediction Market Accuracy in the Long Run',
		container: 'International Journal of Forecasting',
		year: 2008,
		volume: '24',
		pages: '285–300',
		url: 'https://econpapers.repec.org/RePEc:eee:intfor:v:24:y:2008:i:2:p:285-300'
	},
	'sirolly-2025-wash-trading': {
		authors: ['Sirolly, A.', 'Ma, H.', 'Kanoria, Y.', 'Sethi, R.'],
		title: 'Network-Based Detection of Wash Trading',
		year: 2025,
		url: 'https://gamblingharm.org/wp-content/uploads/2025/11/Polymarket-Wash-Trading-Study.pdf'
	},
	'covers-2026-polymarket-ios': {
		title: 'Polymarket Removes Waitlist, Launches for American iOS Users',
		container: 'Covers',
		year: 2026,
		url: 'https://covers.com/industry/polymarket-removes-waitlist-launches-for-american-ios-users-may-12-2026'
	},
	'scotus-2026-flaherty-kalshiex': {
		title: 'Docket for 26-299: Flaherty v. KalshiEX',
		container: 'Supreme Court of the United States',
		year: 2026,
		url: 'https://www.supremecourt.gov/docket/docketfiles/html/public/26-299.html'
	},
	'scotus-2026-robinhood-dreitzer': {
		title: 'Docket for 26-338: Robinhood Derivatives v. Dreitzer',
		container: 'Supreme Court of the United States',
		year: 2026,
		url: 'https://www.supremecourt.gov/search.aspx?filename=/docket/docketfiles/html/public/26-338.html'
	},
	'azar-marinescu-steinbaum-2022-concentration': {
		authors: ['Azar, J.', 'Marinescu, I.', 'Steinbaum, M.'],
		title: 'Labor Market Concentration',
		container: 'Journal of Human Resources',
		year: 2022,
		volume: '57',
		pages: 'S167–S199',
		url: 'https://jhr.uwpress.org/content/57/s/s167.full.pdf'
	},
	'manning-2021-monopsony': {
		authors: ['Manning, A.'],
		title: 'Monopsony in Labor Markets: A Review',
		container: 'ILR Review',
		year: 2021,
		volume: '74',
		pages: '3–26',
		url: 'https://ideas.repec.org/a/sae/ilrrev/v74y2021i1p3-26.html'
	},
	'lii-29-usc-159': {
		title: '29 U.S. Code § 159: Representatives and elections',
		container: 'Legal Information Institute, Cornell Law School',
		url: 'https://www.law.cornell.edu/uscode/text/29/159'
	},
	'nlrb-employer-union-obligations': {
		title: 'Employer/Union Rights and Obligations',
		container: 'National Labor Relations Board',
		url: 'https://www.nlrb.gov/about-nlrb/rights-we-protect/your-rights/employer-union-rights-and-obligations'
	},
	'hannon-2010-pullman': {
		authors: ['Hannon, M.'],
		title: 'The Pullman Strike of 1894',
		container: 'University of Minnesota Law Library',
		year: 2010,
		url: 'https://librarycollections.law.umn.edu/documents/darrow/trialpdfs/Pullman_Strike.pdf'
	},
	'fpf-2025-sb-53': {
		authors: ['Gluck, J.'],
		title: "California's SB 53: The First Frontier AI Law, Explained",
		container: 'Future of Privacy Forum',
		year: 2025,
		url: 'https://fpf.org/blog/californias-sb-53-the-first-frontier-ai-law-explained/'
	},
	'ca-bpc-22757-15': {
		title: 'California Business and Professions Code § 22757.15',
		container: 'California Public Law',
		url: 'https://california.public.law/codes/business_and_professions_code_section_22757.15'
	},
	'sec-2020-accelerated-filer': {
		title: 'Accelerated Filer and Large Accelerated Filer Definitions',
		container: 'U.S. Securities and Exchange Commission',
		year: 2020,
		url: 'https://www.sec.gov/rules-regulations/2020/03/accelerated-filer-large-accelerated-filer-definitions'
	},
	'berry-khan-rezende-2020-gsib': {
		authors: ['Berry, J.', 'Khan, A.', 'Rezende, M.'],
		title: 'How Do U.S. Global Systemically Important Banks Lower Their Capital Surcharges?',
		container: 'FEDS Notes, Board of Governors of the Federal Reserve System',
		year: 2020,
		url: 'https://www.federalreserve.gov/econres/notes/feds-notes/how-do-us-global-systemically-important-banks-lower-their-capital-surcharges-20200131.html'
	},
	'fischer-christ-2019-dark-money': {
		authors: ['Fischer, B.', 'Christ, M.'],
		title:
			'New Reports Show Why the FEC Needs to Clarify Disclosure Requirements for Dark Money Groups—and Why Congress Should Go Even Further',
		container: 'Campaign Legal Center',
		year: 2019,
		url: 'https://campaignlegal.org/update/new-reports-show-why-fec-needs-clarify-disclosure-requirements-dark-money-groups-and-why'
	},
	'bowman-2026-capital-rules': {
		authors: ['Bowman, M. W.'],
		title: 'Capital Rules for the Real Economy',
		container: 'Board of Governors of the Federal Reserve System',
		year: 2026,
		url: 'https://www.federalreserve.gov/newsevents/speech/bowman20260312a.htm'
	},
	'dharmapala-2023-bunching': {
		authors: ['Dharmapala, D.'],
		title: "Estimating Firms' Responses to Securities Regulation Using a Bunching Approach",
		container: 'European Corporate Governance Institute, Finance Working Paper 867/2023',
		year: 2023,
		url: 'https://www.ecgi.global/sites/default/files/2026-10/fin-867-2023_estimating_firms_responses_to_securities_regulation_using_a.pdf'
	},
	'fec-recording-receipts': {
		title: 'Recording receipts',
		container: 'Federal Election Commission',
		url: 'https://www.fec.gov/help-candidates-and-committees/keeping-records/recording-receipts/'
	},
	'ars-16-971': {
		title: 'Arizona Revised Statutes 16-971',
		container: 'Arizona State Legislature',
		url: 'https://www.azleg.gov/ars/16/00971.htm'
	},
	'ars-16-972': {
		title:
			'Arizona Revised Statutes 16-972: Campaign media spending; transfer records; written notice; donor opt-out; disclosure of previous records',
		container: 'Arizona State Legislature',
		url: 'https://www.azleg.gov/ars/16/00972.htm'
	},
	'azcourts-2026-prop-211': {
		title: "Arizona Supreme Court Upholds Voters' Right to Know Act",
		container: 'Arizona Supreme Court',
		year: 2026,
		url: 'https://www.azcourts.gov/Portals/0/NewsReleaseArizonaSupremeCourtUpholdsVotersRighttoKnowAct.pdf'
	},
	'fed-2026-financial-stability-report': {
		title: 'Financial Stability Report, November 2026',
		container: 'Board of Governors of the Federal Reserve System',
		year: 2026,
		url: 'https://www.federalreserve.gov/publications/files/financial-stability-report-20261113.pdf'
	},
	'bis-2026-circular-ai': {
		authors: ['Frost, J.', 'Kansal, R.', 'Rishabh, K.', 'Shreeti, V.', 'Zhang, L. S. Y.'],
		title: 'Circular relationships among AI firms',
		container: 'Bank for International Settlements, BIS Bulletin 137',
		year: 2026,
		url: 'https://www.bis.org/publications/bulletin-137-circular-relationships-among-ai-firms.pdf'
	},
	'boe-2026-financial-stability-report': {
		title: 'Financial Stability Report, November 2026',
		container: 'Bank of England',
		year: 2026,
		url: 'https://www.bankofengland.co.uk/financial-stability-report/2026/november-2026'
	},
	'oracle-2026-10q': {
		title: 'Oracle Corporation, Form 10-Q for the quarter ended August 31, 2026',
		container: 'U.S. Securities and Exchange Commission, EDGAR',
		year: 2026,
		url: 'https://www.sec.gov/Archives/edgar/data/1341439/000119312526389274/orcl-20260831.htm'
	},
	'crs-2026-circular-finance': {
		title: 'The Role of Circular Finance in Funding AI Investment',
		container: 'Congressional Research Service, In Focus IF13349',
		year: 2026,
		url: 'https://www.everycrsreport.com/reports/IF13349.html'
	},
	'pwc-2025-guarantees': {
		title: '23.6 Guarantees',
		container: 'PwC, Financial statement presentation guide',
		year: 2025,
		url: 'https://viewpoint.pwc.com/dt/us/en/pwc/accounting_guides/financial_statement_/financial_statement___18_US/chapter_23_commitmen_US/236_guarantees_US.html'
	},
	'pwc-2025-vie-disclosure': {
		title: '18.4 Variable interest entities (VIEs)',
		container: 'PwC, Financial statement presentation guide',
		year: 2025,
		url: 'https://viewpoint.pwc.com/dt/us/en/pwc/accounting_guides/financial_statement_/financial_statement___18_US/chapter_18_consolida_US/184_variable_interes_US.html'
	},
	'usc-15-78m': {
		title: '15 U.S. Code § 78m(j): Off-balance sheet transactions',
		container: 'Legal Information Institute',
		url: 'https://www.law.cornell.edu/uscode/text/15/78m'
	},
	'paul-weiss-2026-sec-ai': {
		authors: ['Apps, A. M.', 'Carlin, J. P.', 'Huntington, D. S.', 'Richardson, I. C.', 'Goldstein, C. J.', 'Rebo, S.'],
		title: 'Increased SEC Scrutiny of AI-Industry Relationship Risk Disclosures',
		container: 'Paul, Weiss, Rifkind, Wharton & Garrison',
		year: 2026,
		url: 'https://www.paulweiss.com/insights/client-memos/increased-sec-scrutiny-of-ai-industry-relationship-risk-disclosures'
	},
	'pwc-2026-major-customers': {
		title: '25.7 Segment disclosures',
		container: 'PwC, Financial statement presentation guide',
		year: 2026,
		url: 'https://viewpoint.pwc.com/dt/us/en/pwc/accounting_guides/financial_statement_/financial_statement___18_US/chapter_25_segment_r_US/257a_segment_asu_23_07.html'
	},
	'ecfr-2020-item-101': {
		title: '17 CFR 229.101 (Item 101), Description of business, as of October 1, 2020',
		container: 'Electronic Code of Federal Regulations',
		year: 2020,
		url: 'https://www.ecfr.gov/on/2020-10-01/title-17/section-229.101'
	},
	'sec-2020-item-101': {
		title: 'Modernization of Regulation S-K Items 101, 103, and 105',
		container: 'U.S. Securities and Exchange Commission, Federal Register',
		year: 2020,
		url: 'https://www.federalregister.gov/documents/2020/10/08/2020-19182/modernization-of-regulation-s-k-items-101-103-and-105'
	},
	'pwc-2025-revenue-disclosures': {
		title: '33.4 Revenue disclosures',
		container: 'PwC, Financial statement presentation guide',
		year: 2025,
		url: 'https://viewpoint.pwc.com/dt/us/en/pwc/accounting_guides/financial_statement_/financial_statement___18_US/Chapter-33--Revenue-and-contract-costs/33-4-Revenue-disclosures-ASC-606.html'
	},
	'pwc-2024-primary-beneficiary': {
		title: '5.1 Identifying the primary beneficiary of a VIE',
		container: 'PwC, Consolidation guide',
		year: 2024,
		url: 'https://viewpoint.pwc.com/dt/us/en/pwc/accounting_guides/consolidation_and_eq/consolidation_and_eq_US/chapter_5_identifying_the/5_1_identifying_the.html'
	},
	'sec-2021-mda': {
		title: "Management's Discussion and Analysis, Selected Financial Data, and Supplementary Financial Information",
		container: 'U.S. Securities and Exchange Commission, Federal Register',
		year: 2021,
		url: 'https://www.federalregister.gov/documents/2021/01/11/2020-26090/managements-discussion-and-analysis-selected-financial-data-and-supplementary-financial-information'
	},
	'pwc-2024-related-parties': {
		title: '26.2 Related party scope and relevant guidance',
		container: 'PwC, Financial statement presentation guide',
		year: 2024,
		url: 'https://viewpoint.pwc.com/dt/us/en/pwc/accounting_guides/financial_statement_/financial_statement___18_US/chapter_26_related_p_US/262_scope_and_releva_US.html'
	},
	'kpmg-2026-equity-method': {
		title: 'Equity method of accounting: Executive summary',
		container: 'KPMG',
		year: 2026,
		url: 'https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2026/equity-method-accounting-executive-summary.pdf'
	},
	'usc-15-78l': {
		title: '15 U.S. Code § 78l(g): Registration requirements for securities',
		container: 'Legal Information Institute',
		url: 'https://www.law.cornell.edu/uscode/text/15/78l'
	},
	'meta-2026-10q': {
		title: 'Meta Platforms, Inc., Form 10-Q for the quarter ended September 30, 2026',
		container: 'U.S. Securities and Exchange Commission, EDGAR',
		year: 2026,
		url: 'https://www.sec.gov/Archives/edgar/data/1326801/000162828026066773/meta-20260930.htm'
	},
	'nvidia-2026-10q': {
		title: 'NVIDIA Corporation, Form 10-Q for the quarter ended July 26, 2026',
		container: 'U.S. Securities and Exchange Commission, EDGAR',
		year: 2026,
		url: 'https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm'
	},
	'snider-2026-nvidia-guarantee': {
		authors: ['Snider, S.'],
		title: "Nvidia Backs OpenAI's Ohio Data Center Buildout With $105B Guarantee",
		container: 'Data Center Knowledge',
		year: 2026,
		url: 'https://www.datacenterknowledge.com/data-center-construction/nvidia-backs-openai-s-ohio-data-center-buildout-with-105b-guarantee'
	},
	'toms-hardware-2026-openai-round': {
		title: 'OpenAI raises $110 billion in largest-ever private tech funding round, Nvidia throws in $30 billion',
		container: "Tom's Hardware",
		year: 2026,
		url: 'https://www.tomshardware.com/tech-industry/artificial-intelligence/openai-raises-110-billion-in-largest-ever-private-tech-funding-round'
	},
	'fed-2023-svb-review': {
		title: "Review of the Federal Reserve's Supervision and Regulation of Silicon Valley Bank",
		container: 'Board of Governors of the Federal Reserve System',
		year: 2023,
		url: 'https://www.federalreserve.gov/publications/files/svb-review-20230428.pdf'
	},
	'treasury-2023-joint-statement': {
		title: 'Joint Statement by the Department of the Treasury, Federal Reserve, and FDIC',
		container: 'U.S. Department of the Treasury',
		year: 2023,
		url: 'https://home.treasury.gov/news/press-releases/jy1337'
	},
	'carpenter-2018': {
		title: 'Carpenter v. United States',
		container: 'Supreme Court of the United States, via Legal Information Institute',
		year: 2018,
		url: 'https://www.law.cornell.edu/supremecourt/text/16-402'
	},
	'pew-2019-privacy': {
		authors: ['Auxier, B.', 'Rainie, L.', 'Anderson, M.', 'Perrin, A.', 'Kumar, M.', 'Turner, E.'],
		title:
			'Americans and Privacy: Concerned, Confused and Feeling Lack of Control Over Their Personal Information',
		container: 'Pew Research Center',
		year: 2019,
		url: 'https://www.pewresearch.org/internet/2019/11/15/americans-and-privacy-concerned-confused-and-feeling-lack-of-control-over-their-personal-information/'
	},
	'gao-2011-fed-emergency-assistance': {
		title:
			'Federal Reserve System: Opportunities Exist to Strengthen Policies and Processes for Managing Emergency Assistance',
		container: 'U.S. Government Accountability Office, GAO-11-696',
		year: 2011,
		url: 'https://www.gao.gov/products/gao-11-696'
	},
	'hansen-mcmahon-prat-2018-fomc': {
		authors: ['Hansen, S.', 'McMahon, M.', 'Prat, A.'],
		title: 'Transparency and Deliberation Within the FOMC: A Computational Linguistics Approach',
		container: 'Quarterly Journal of Economics',
		year: 2018,
		volume: '133',
		pages: '801–870',
		url: 'https://academic.oup.com/qje/article/133/2/801/4582916'
	},
	'gardner-woolley-2017-fomc': {
		authors: ['Gardner, J.', 'Woolley, J. T.'],
		title: "Enhancing the Fed's transparency didn't hurt its deliberations",
		container: 'LSE USAPP blog',
		year: 2017,
		url: 'https://blogs.lse.ac.uk/usappblog/2017/02/20/enhancing-the-feds-transparency-didnt-hurt-its-deliberations'
	},
	'howe-2026-cook-committee': {
		authors: ['Howe, A.'],
		title: 'Trump announces committee investigation of Fed Governor Lisa Cook',
		container: 'SCOTUSblog',
		year: 2026,
		url: 'https://www.scotusblog.com/2026/10/trump-announces-committee-investigation-of-fed-governor-lisa-cook/'
	},
	'buckley-1976': {
		title: 'Buckley v. Valeo, 424 U.S. 1',
		container: 'Supreme Court of the United States, via Legal Information Institute',
		year: 1976,
		url: 'https://www.law.cornell.edu/supremecourt/text/424/1'
	},
	'brown-socialist-workers-1982': {
		title: "Brown v. Socialist Workers '74 Campaign Committee, 459 U.S. 87",
		container: 'Supreme Court of the United States, via Legal Information Institute',
		year: 1982,
		url: 'https://www.law.cornell.edu/supremecourt/text/459/87'
	},
	'citizens-united-2010': {
		title: 'Citizens United v. Federal Election Commission, syllabus',
		container: 'Supreme Court of the United States, via Legal Information Institute',
		year: 2010,
		url: 'https://www.law.cornell.edu/supct/html/08-205.ZS.html'
	},
	'citizens-united-2010-opinion': {
		title: 'Citizens United v. Federal Election Commission, opinion of the Court',
		container: 'Supreme Court of the United States, via Legal Information Institute',
		year: 2010,
		url: 'https://www.law.cornell.edu/supct/html/08-205.ZO.html'
	},
	'doe-v-reed-scalia-2010': {
		title: 'Doe v. Reed, Justice Scalia, concurring in the judgment',
		container: 'Supreme Court of the United States, via Legal Information Institute',
		year: 2010,
		url: 'https://www.law.cornell.edu/supct/html/09-559.ZC4.html'
	},
	'protectmarriage-2009': {
		title: 'ProtectMarriage.com v. Bowen, No. 2:09-cv-00058, memorandum and order',
		container: 'U.S. District Court for the Eastern District of California, via Justia',
		year: 2009,
		url: 'https://cases.justia.com/federal/district-courts/california/caedce/2:2009cv00058/186477/88/0.pdf'
	},
	'protectmarriage-2014': {
		title: 'ProtectMarriage.com v. Bowen, No. 11-17884',
		container: 'U.S. Court of Appeals for the Ninth Circuit',
		year: 2014,
		url: 'https://cdn.ca9.uscourts.gov/datastore/opinions/2014/05/20/11-17884.pdf'
	},
	'fec-2013-swp': {
		title: 'AO 2012-38: Socialist Workers Party',
		container: 'Federal Election Commission',
		year: 2013,
		url: 'https://www.fec.gov/updates/ao-2012-38-socialist-workers-party'
	},
	'fec-2017-digest': {
		title: 'Week of April 17 – April 21, 2017',
		container: 'Federal Election Commission, Weekly Digest',
		year: 2017,
		url: 'https://www.fec.gov/updates/week-april-17-april-21-2017'
	},
	'afpf-v-bonta-2021': {
		title: 'Americans for Prosperity Foundation v. Bonta',
		container: 'Supreme Court of the United States',
		year: 2021,
		url: 'https://www.supremecourt.gov/opinions/20pdf/19-251_p86b.pdf'
	},
	'weiner-2025-dark-money': {
		authors: ['Weiner, D. I.'],
		title: 'New Study Shows Runaway Influence of Dark Money in Politics',
		container: 'Brennan Center for Justice',
		year: 2025,
		url: 'https://www.brennancenter.org/our-work/analysis-opinion/new-study-shows-runaway-influence-dark-money-politics'
	},
	'ifs-2025-braseth-report': {
		title: 'OpenSecrets Campaign Finance Data',
		container: 'Institute for Free Speech',
		year: 2025,
		url: 'https://ifs.org/wp-content/uploads/2025/02/045-5-Braseth-Report.pdf'
	},
	'vandewalker-2026-disclosure': {
		authors: ['Vandewalker, I.'],
		title: 'A Better Balance for Campaign Finance Disclosure',
		container: 'Brennan Center for Justice',
		year: 2026,
		url: 'https://www.brennancenter.org/media/15728/download/2026_05_fec-disclosure_insight_final.pdf'
	},
	'ec-2026-ai-act-enforcement': {
		title: 'Commission starts enforcing AI Act rules and new transparency requirements on 2 August',
		container: 'European Commission',
		year: 2026,
		url: 'https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_26_1714/IP_26_1714_EN.pdf'
	},
	'caidp-ab-2013': {
		title: 'Training Data Transparency (AB 2013)',
		container: 'Center for AI and Digital Policy',
		url: 'https://www.caidp.org/cases/training-data-transparency/'
	},
	'knight-2026-xai-v-bonta': {
		title: 'X.AI v. Bonta',
		container: 'Knight First Amendment Institute at Columbia University',
		year: 2026,
		url: 'https://knightcolumbia.org/cases/xai-v-bonta'
	},
	'ec-2025-dma-apple-meta': {
		title: 'Commission finds Apple and Meta in breach of the Digital Markets Act',
		container: 'European Commission',
		year: 2025,
		url: 'https://digital-strategy.ec.europa.eu/en/news/commission-finds-apple-and-meta-breach-digital-markets-act'
	},
	'mlex-2025-meta-dma-challenge': {
		title: 'Meta contests EU fine for breaching DMA at court',
		container: 'MLex',
		year: 2025,
		url: 'https://www.mlex.com/mlex/articles/2396130/meta-contests-eu-fine-for-breaching-dma-at-court'
	},
	'nouwens-2020-dark-patterns': {
		authors: ['Nouwens, M.', 'Liccardi, I.', 'Veale, M.', 'Karger, D.', 'Kagal, L.'],
		title: 'Dark Patterns after the GDPR: Scraping Consent Pop-ups and Demonstrating their Influence',
		container: 'CHI Conference on Human Factors in Computing Systems',
		year: 2020,
		url: 'https://arxiv.org/abs/2001.02479'
	},
	'calprivacy-2026-drop': {
		title: 'DROP Data Broker Deletions, How Do They Work?',
		container: 'California Privacy Protection Agency',
		year: 2026,
		url: 'https://privacy.ca.gov/2026/07/drop-data-broker-deletions-how-do-they-work/'
	},
	'rosengren-comati-svb': {
		authors: ['Rosengren, E.', 'Comati, N.'],
		title: 'Failure of SVB Oversight: Reacting to Incurred Losses Versus Risks Taken',
		container: 'Golub Center for Finance and Policy, MIT',
		url: 'https://mitsloan.mit.edu/sites/default/files/inline-files/Rosengren%20%26%20Comati%20-%20Failure%20of%20SVB%20Oversight.pdf'
	},
	'albaek-1997-concrete': {
		authors: ['Albæk, S.', 'Møllgaard, P.', 'Overgaard, P. B.'],
		title: 'Government-Assisted Oligopoly Coordination? A Concrete Case',
		container: 'Journal of Industrial Economics',
		year: 1997,
		volume: '45',
		pages: '429–443',
		url: 'https://ideas.repec.org/a/bla/jindec/v45y1997i4p429-443.html'
	},
	'cain-loewenstein-moore-2005-conflicts': {
		authors: ['Cain, D. M.', 'Loewenstein, G.', 'Moore, D. A.'],
		title: 'The Dirt on Coming Clean: Perverse Effects of Disclosing Conflicts of Interest',
		container: 'Journal of Legal Studies',
		year: 2005,
		volume: '34',
		pages: '1–25',
		url: 'https://ideas.repec.org/a/ucp/jlstud/v34y2005p1-25.html'
	},
	'jin-leslie-2003-grade-cards': {
		authors: ['Jin, G. Z.', 'Leslie, P.'],
		title: 'The Effects of Information on Product Quality: Evidence from Restaurant Hygiene Grade Cards',
		container: 'Quarterly Journal of Economics',
		year: 2003,
		volume: '118',
		pages: '409–451',
		url: 'https://econ.umd.edu/publication/effects-information-product-quality-evidence-restaurant-hygiene-grade-cards'
	},
	'rand-2006-sarbanes-oxley': {
		title: 'RAND Study Shows Sarbanes-Oxley Act Had Short-Lived Effect on Small Businesses',
		container: 'RAND Corporation',
		year: 2006,
		url: 'https://www.rand.org/news/press/2006/05/08.html'
	},
	'davidoff-rose-2014-small-ipo': {
		authors: ['Davidoff Solomon, S.', 'Rose, P.'],
		title: 'Disappearing Small IPOs and Lifecycle of Small Firms',
		container: 'Harvard Law School Forum on Corporate Governance',
		year: 2014,
		url: 'https://corpgov.law.harvard.edu/2014/03/06/disappearing-small-ipo-and-lifecycle-of-small-firm/'
	},
	'kwon-ma-zimmermann-2024-concentration': {
		authors: ['Kwon, S. Y.', 'Ma, Y.', 'Zimmermann, K.'],
		title: '100 Years of Rising Corporate Concentration',
		container: 'American Economic Review',
		year: 2024,
		volume: '114',
		pages: '2111–2140',
		url: 'https://www.aeaweb.org/doi/10.1257/aer.20220621'
	},
	'bfi-2023-rising-concentration': {
		title: 'Economic Finding: 100 Years of Rising Corporate Concentration',
		container: 'Becker Friedman Institute for Economics, University of Chicago',
		year: 2023,
		url: 'https://bfi.uchicago.edu/wp-content/uploads/2023/04/100-Years-of-Rising-Corporate-Concentrationv2.pdf'
	},
	'jacobs-2022-rising-concentration': {
		authors: ['Jacobs, R.'],
		title: 'Rising Corporate Concentration Continues a 100-Year Trend',
		container: 'Chicago Booth Review',
		year: 2022,
		url: 'https://www.chicagobooth.edu/review/rising-corporate-concentration-continues-100-year-trend'
	},
	'grullon-larkin-michaely-2019-concentration': {
		authors: ['Grullon, G.', 'Larkin, Y.', 'Michaely, R.'],
		title: 'Are US Industries Becoming More Concentrated?',
		container: 'Review of Finance',
		year: 2019,
		volume: '23',
		pages: '697–743',
		url: 'https://econpapers.repec.org/RePEc:oup:revfin:v:23:y:2019:i:4:p:697-743.'
	},
	'autor-patterson-van-reenen-2023-local-concentration': {
		authors: ['Autor, D.', 'Patterson, C.', 'Van Reenen, J.'],
		title: 'Local and National Concentration Trends in Jobs and Sales: The Role of Structural Transformation',
		container: 'National Bureau of Economic Research, Working Paper 31130',
		year: 2023,
		url: 'https://www.nber.org/papers/w31130'
	},
	'rinz-2022-local-concentration': {
		authors: ['Rinz, K.'],
		title: 'Labor Market Concentration, Earnings, and Inequality',
		container: 'Journal of Human Resources',
		year: 2022,
		volume: '57',
		pages: 'S251–S283',
		url: 'https://ideas.repec.org/a/uwp/jhriss/v57y2022isps251-s283.html'
	},
	'de-loecker-eeckhout-unger-2020-markups': {
		authors: ['De Loecker, J.', 'Eeckhout, J.', 'Unger, G.'],
		title: 'The Rise of Market Power and the Macroeconomic Implications',
		container: 'Quarterly Journal of Economics',
		year: 2020,
		volume: '135',
		pages: '561–644',
		url: 'https://econpapers.repec.org/RePEc:oup:qjecon:v:135:y:2020:i:2:p:561-644'
	},
	'benkard-miller-yurukoglu-2026-markups': {
		authors: ['Benkard, C. L.', 'Miller, N.', 'Yurukoglu, A.'],
		title: 'The Rise of Market Power and the Macroeconomic Implications: Comment',
		container: 'Stanford Graduate School of Business',
		year: 2026,
		url: 'https://web.stanford.edu/~lanierb/research/Compustat_Markups_2026_02.pdf'
	},
	'farronato-fradkin-mackay-2023-self-preferencing': {
		authors: ['Farronato, C.', 'Fradkin, A.', 'MacKay, A.'],
		title: 'Self-Preferencing at Amazon: Evidence from Search Rankings',
		container: 'National Bureau of Economic Research, Working Paper 30894',
		year: 2023,
		url: 'https://www.nber.org/system/files/working_papers/w30894/w30894.pdf'
	},
	'zhu-liu-2018-competing-with-complementors': {
		authors: ['Zhu, F.', 'Liu, Q.'],
		title: 'Competing with Complementors: An Empirical Look at Amazon.com',
		container: 'Strategic Management Journal',
		year: 2018,
		volume: '39',
		pages: '2618–2642',
		url: 'https://econpapers.repec.org/RePEc:bla:stratm:v:39:y:2018:i:10:p:2618-2642'
	},
	'lee-musolff-2026-platform-guided-search': {
		authors: ['Lee, K. H.', 'Musolff, L.'],
		title: 'Two-Sided Markets Shaped by Platform-Guided Search',
		container: 'Econometrica',
		year: 2026,
		volume: '94',
		pages: '2081–2115',
		url: 'https://www.econometricsociety.org/publications/econometrica/2026/11/01/Two-Sided-Markets-Shaped-by-Platform-Guided-Search'
	},
	'cjeu-2024-google-shopping': {
		title: 'Judgment of the Court in Case C-48/22 P, Google and Alphabet v Commission (Google Shopping)',
		container: 'Court of Justice of the European Union, Press Release No 135/24',
		year: 2024,
		url: 'https://curia.europa.eu/jcms/upload/docs/application/pdf/2024-09/cp240135en.pdf'
	},
	'ec-2026-google-dma-fine': {
		title: 'Commission fines Google €890 million for breaches of the Digital Markets Act',
		container: 'European Commission',
		year: 2026,
		url: 'https://digital-strategy.ec.europa.eu/en/news/commission-fines-google-eu890-million-breaches-digital-markets-act'
	},
	'evans-kessides-1994-golden-rule': {
		authors: ['Evans, W. N.', 'Kessides, I. N.'],
		title: 'Living by the "Golden Rule": Multimarket Contact in the U.S. Airline Industry',
		container: 'Quarterly Journal of Economics',
		year: 1994,
		volume: '109',
		pages: '341–366',
		url: 'https://ideas.repec.org/a/oup/qjecon/v109y1994i2p341-366..html'
	},
	'khan-2019-separation': {
		authors: ['Khan, L. M.'],
		title: 'The Separation of Platforms and Commerce',
		container: 'Columbia Law Review',
		year: 2019,
		volume: '119',
		url: 'https://columbialawreview.org/content/the-separation-of-platforms-and-commerce/'
	},
	'fed-bank-holding-company-act': {
		title: 'Bank Holding Company Act of 1956',
		container: 'Board of Governors of the Federal Reserve System',
		url: 'https://www.federalreserve.gov/frrs/regulations/bank-holding-company-act-of-1956.htm'
	},
	'ec-2026-cloud-gatekeepers': {
		title: "Commission designates Amazon's and Microsoft's cloud services under the Digital Markets Act",
		container: 'European Commission, IP/26/2704',
		year: 2026,
		url: 'https://europa.eu/newsroom/ecpc-failover/pdf/ip-26-2704_en.pdf'
	},
	'cma-2026-cloud-business-software': {
		title: 'CMA announces package of actions on business software and cloud services',
		container: 'UK Competition and Markets Authority',
		year: 2026,
		url: 'https://www.gov.uk/government/news/cma-announces-package-of-actions-on-business-software-and-cloud-services'
	},
	'ftc-2025-ai-partnerships': {
		title: 'FTC Issues Staff Report on AI Partnerships & Investments Study',
		container: 'Federal Trade Commission',
		year: 2025,
		url: 'https://www.ftc.gov/news-events/news/press-releases/2025/01/ftc-issues-staff-report-ai-partnerships-investments-study'
	},
	'gutierrez-philippon-2019-free-entry': {
		authors: ['Gutiérrez, G.', 'Philippon, T.'],
		title: 'The Failure of Free Entry',
		container: 'National Bureau of Economic Research, Working Paper 26001',
		year: 2019,
		url: 'https://www.nber.org/papers/w26001'
	},
	'white-house-2015-occupational-licensing': {
		title: 'Occupational Licensing: A Framework for Policymakers',
		container: 'The White House',
		year: 2015,
		url: 'https://obamawhitehouse.archives.gov/sites/default/files/docs/licensing_report_final_nonembargo.pdf'
	},
	'ftc-doj-2016-certificate-of-need': {
		title: 'Joint Statement on Certificate-of-Need Laws and South Carolina House Bill 3250',
		container: 'Federal Trade Commission and U.S. Department of Justice',
		year: 2016,
		url: 'https://www.ftc.gov/system/files/documents/advocacy_documents/joint-statement-federal-trade-commission-antitrust-division-u.s.department-justice-certificate-need-laws-south-carolina-house-bill-3250/160111ftc-doj-sclaw.pdf'
	},
	'johnson-shriver-goldberg-2023-gdpr': {
		authors: ['Johnson, G. A.', 'Shriver, S. K.', 'Goldberg, S. G.'],
		title: 'Privacy and Market Concentration: Intended and Unintended Consequences of the GDPR',
		container: 'Management Science',
		year: 2023,
		volume: '69',
		pages: '5695–5721',
		url: 'https://pubsonline.informs.org/doi/10.1287/mnsc.2023.4709'
	},
	'watzinger-schnitzer-2022-bell-breakup': {
		authors: ['Watzinger, M.', 'Schnitzer, M.'],
		title: 'The Breakup of the Bell System and its Impact on US Innovation',
		container: 'Centre for Economic Policy Research, Discussion Paper 17635',
		year: 2022,
		url: 'https://cepr.org/publications/dp17635'
	},
	'nrc-2006-telecommunications-research': {
		title: 'Renewing U.S. Telecommunications Research',
		container: 'National Academies Press',
		year: 2006,
		url: 'https://www.nationalacademies.org/read/11711/chapter/4'
	},
	'cma-2016-baa-breakup': {
		title: 'CMA report shows benefits of BAA break-up',
		container: 'UK Competition and Markets Authority',
		year: 2016,
		url: 'https://www.gov.uk/government/news/cma-report-shows-benefits-of-baa-break-up'
	},
	'cma-2016-baa-evaluation': {
		title: "BAA airports: Evaluation of the Competition Commission's 2009 market investigation remedies",
		container: 'UK Competition and Markets Authority',
		year: 2016,
		url: 'https://assets.publishing.service.gov.uk/media/57399d43ed915d152d00000b/evaluation_of_baa__market_investigation_remedies.pdf'
	},
	'crandall-2001-structural-remedies': {
		authors: ['Crandall, R. W.'],
		title: 'The Failure of Structural Remedies in Sherman Act Monopolization Cases',
		container: 'AEI-Brookings Joint Center for Regulatory Studies, Working Paper 01-05',
		year: 2001,
		url: 'https://www.brookings.edu/wp-content/uploads/2016/06/03_monopoly_crandall.pdf'
	},
	'borenstein-bushnell-2015-electricity': {
		authors: ['Borenstein, S.', 'Bushnell, J.'],
		title: 'The U.S. Electricity Industry After 20 Years of Restructuring',
		container: 'National Bureau of Economic Research, Working Paper 21113',
		year: 2015,
		url: 'https://www.nber.org/papers/w21113'
	},
	'us-v-microsoft-2001': {
		title: 'United States v. Microsoft Corp., 253 F.3d 34',
		container: 'U.S. Court of Appeals for the D.C. Circuit, via Justia',
		year: 2001,
		url: 'https://law.justia.com/cases/federal/appellate-courts/F3/253/34/576095/'
	},
	'diaz-2025-google-chrome': {
		authors: ['Diaz, J.'],
		title: 'In a major antitrust ruling, a judge lets Google keep Chrome but levies other penalties',
		container: 'NPR',
		year: 2025,
		url: 'https://www.npr.org/2025/09/02/nx-s1-5478625/google-chrome-doj-antitrust-ruling'
	},
	'perlman-2026-dc-circuit-arguments': {
		authors: ['Perlman, M.'],
		title: 'DC Circ. Tees Up Google, Meta Cases For January Arguments',
		container: 'Law360',
		year: 2026,
		url: 'https://www.law360.com/articles/2558630/dc-circ-tees-up-google-meta-cases-for-january-arguments'
	},
	'constantin-2026-google-ad-exchange': {
		authors: ['Constantin, A. M.'],
		title: 'A US court says Google keeps its ad exchange. The Commission said only a sale would work',
		container: 'The Next Web',
		year: 2026,
		url: 'https://thenextweb.com/news/google-ad-exchange-no-divestiture-brinkema-ruling-eu-adtech-2-95bn-structural-remedy-dma'
	},
	'schiff-2026-google-ad-tech': {
		authors: ['Schiff, A.'],
		title: "The Court Just Unsealed Judge Brinkema's Remedies Decision In The Google Ad Tech Antitrust Case. Here's Your TL;DR",
		container: 'AdExchanger',
		year: 2026,
		url: 'https://www.adexchanger.com/platforms/the-court-just-unsealed-judge-brinkemas-remedies-decision-in-the-google-ad-tech-antitrust-case-heres-your-tldr/'
	},
	'liu-stanfield-2025-presidential-ties': {
		authors: ['Liu, C.', 'Stanfield, J.'],
		title: 'Do Firms Use Connections to the President to Avoid Antitrust Scrutiny?',
		container: 'ProMarket',
		year: 2025,
		url: 'https://www.promarket.org/2025/08/13/do-firms-use-connections-to-the-president-to-avoid-antitrust-scrutiny/'
	},
	'mehta-srinivasan-zhao-2020-merger-politics': {
		authors: ['Mehta, M. N.', 'Srinivasan, S.', 'Zhao, W.'],
		title: 'The Politics of M&A Antitrust',
		container: 'Journal of Accounting Research',
		year: 2020,
		volume: '58',
		pages: '5–53',
		url: 'https://ideas.repec.org/a/bla/joares/v58y2020i1p5-53.html'
	},
	'fidrmuc-roosenboom-zhang-2018-merger-lobbying': {
		authors: ['Fidrmuc, J. P.', 'Roosenboom, P.', 'Zhang, Q.'],
		title: 'Antitrust merger review costs and acquirer lobbying',
		container: 'Journal of Corporate Finance',
		year: 2018,
		volume: '51',
		pages: '72–97',
		url: 'https://repub.eur.nl/pub/107394'
	},
	'doj-ftc-2023-merger-guidelines': {
		title: 'Merger Guidelines',
		container: 'U.S. Department of Justice and Federal Trade Commission',
		year: 2023,
		url: 'https://www.justice.gov/d9/2023-12/2023%20Merger%20Guidelines.pdf'
	},
	'doj-2023-merger-guidelines-status': {
		title: '2023 Merger Guidelines',
		container: 'U.S. Department of Justice, Antitrust Division',
		url: 'https://www.justice.gov/atr/2023-merger-guidelines'
	},
	'gross-lawson-2005-telecom-mergers': {
		authors: ['Gross, G.', 'Lawson, S.'],
		title: 'FCC OKs telecom mergers with conditions',
		container: 'Computerworld',
		year: 2005,
		url: 'https://www.computerworld.com/article/1693495/fcc-oks-telecom-mergers-with-conditions.html'
	},
	'easterbrook-1984-limits-of-antitrust': {
		authors: ['Easterbrook, F. H.'],
		title: 'Limits of Antitrust',
		container: 'Texas Law Review',
		year: 1984,
		volume: '63',
		url: 'https://chicagounbound.uchicago.edu/journal_articles/1153'
	},
	'demsetz-1973-industry-structure': {
		authors: ['Demsetz, H.'],
		title: 'Industry Structure, Market Rivalry, and Public Policy',
		container: 'Journal of Law and Economics',
		year: 1973,
		volume: '16',
		pages: '1–9',
		url: 'https://chicagounbound.uchicago.edu/jle/vol16/iss1/3/'
	},
	'peltzman-2019-demsetz': {
		authors: ['Peltzman, S.'],
		title: 'Sam Peltzman on Harold Demsetz',
		container: 'UCLA Department of Economics',
		year: 2019,
		url: 'https://economics.ucla.edu/sam-peltzman-on-harold-demsetz'
	},
	'autor-dorn-katz-patterson-van-reenen-2017-superstar-firms': {
		authors: ['Autor, D.', 'Dorn, D.', 'Katz, L. F.', 'Patterson, C.', 'Van Reenen, J.'],
		title: 'The Fall of the Labor Share and the Rise of Superstar Firms',
		container: 'National Bureau of Economic Research, Working Paper 23396',
		year: 2017,
		url: 'https://www.nber.org/papers/w23396'
	},
	'cowgill-prat-valletti-2024-political-power': {
		authors: ['Cowgill, B.', 'Prat, A.', 'Valletti, T.'],
		title: 'Political Power and Market Power',
		container: 'National Bureau of Economic Research, Working Paper 33255',
		year: 2024,
		url: 'https://www.nber.org/papers/w33255'
	},
	'botosh-2020-israel-concentration-law': {
		authors: ['Botosh, N.'],
		title: 'A Description and Analysis of the Implementation of the Concentration Law and Its Economic Impact on the Israeli Economy',
		container: 'Knesset Research and Information Center',
		year: 2020,
		url: 'https://m.knesset.gov.il/EN/activity/mmm/DescriptionandAnalysisConcentrationLaw.pdf'
	},
	'bundeskartellamt-sector-inquiries': {
		title: 'Sector inquiries',
		container: 'Bundeskartellamt',
		url: 'https://www.bundeskartellamt.de/EN/Tasks/Sector_inquiries/Sector_inquiries_node.html'
	},
	'germany-gwb-32f': {
		title: 'Gesetz gegen Wettbewerbsbeschränkungen (German Competition Act), § 32f',
		container: 'Gesetze im Internet',
		url: 'https://www.gesetze-im-internet.de/gwb/__32f.html'
	},
	'cbo-2019-minimum-wage': {
		title: 'The Effects on Employment and Family Income of Increasing the Federal Minimum Wage',
		container: 'Congressional Budget Office',
		year: 2019,
		url: 'https://www.cbo.gov/system/files/2019-07/CBO-55410-MinimumWage2019.pdf'
	},
	'cbo-2023-raise-the-wage-act': {
		title: 'The Budgetary and Economic Effects of S. 2488, the Raise the Wage Act of 2023',
		container: 'Congressional Budget Office',
		year: 2023,
		url: 'https://www.cbo.gov/system/files/2023-12/The_Budgetary_and_Economic_Effects_of_S.%202488_the_Raise_the_Wage_Act_of_2023_1.pdf'
	},
	'neumark-shirley-2022-myth-or-measurement': {
		authors: ['Neumark, D.', 'Shirley, P.'],
		title: 'Myth or Measurement: What Does the New Minimum Wage Research Say about Minimum Wages and Job Loss in the United States?',
		container: 'National Bureau of Economic Research, Working Paper 28388',
		year: 2022,
		url: 'https://www.nber.org/papers/w28388'
	},
	'cengiz-dube-lindner-zipperer-2019-low-wage-jobs': {
		authors: ['Cengiz, D.', 'Dube, A.', 'Lindner, A.', 'Zipperer, B.'],
		title: 'The Effect of Minimum Wages on Low-Wage Jobs: Evidence from the United States Using a Bunching Estimator',
		container: 'National Bureau of Economic Research, Working Paper 25434',
		year: 2019,
		url: 'https://www.nber.org/papers/w25434'
	},
	'dube-2019-minimum-wage-review': {
		authors: ['Dube, A.'],
		title: 'Impacts of minimum wages: review of the international evidence',
		container: 'HM Treasury',
		year: 2019,
		url: 'https://assets.publishing.service.gov.uk/media/6960e4e656321405090869aa/impacts_of_minimum_wages_review_of_the_international_evidence_Arindrajit_Dube_web.pdf'
	},
	'low-pay-commission-2025-report': {
		title: 'National Minimum Wage: Low Pay Commission Report 2025',
		container: 'Low Pay Commission',
		year: 2026,
		url: 'https://assets.publishing.service.gov.uk/media/69b941c526909a1423961249/E03534727_NMW_LPC_Report_2025_Accessible_Corr_Slip.pdf'
	},
	'jardim-2022-seattle-minimum-wage': {
		authors: ['Jardim, E.', 'Long, M. C.', 'Plotnick, R.', 'van Inwegen, E.', 'Vigdor, J.', 'Wething, H.'],
		title: 'Minimum-Wage Increases and Low-Wage Employment: Evidence from Seattle',
		container: 'American Economic Journal: Economic Policy',
		year: 2022,
		volume: '14',
		pages: '263–314',
		url: 'https://www.aeaweb.org/articles?id=10.1257/pol.20180578'
	},
	'neumark-nizalova-2007-longer-run': {
		authors: ['Neumark, D.', 'Nizalova, O.'],
		title: 'Minimum Wage Effects in the Longer Run',
		container: 'Journal of Human Resources',
		year: 2007,
		volume: '42',
		pages: '435–452',
		url: 'https://jhr.uwpress.org/content/42/2/435'
	},
	'clemens-wither-2019-great-recession': {
		authors: ['Clemens, J.', 'Wither, M.'],
		title: 'The Minimum Wage and the Great Recession: Evidence of Effects on the Employment and Income Trajectories of Low-Skilled Workers',
		container: 'Journal of Public Economics',
		year: 2019,
		volume: '170',
		pages: '53–67',
		url: 'https://econweb.ucsd.edu/~j1clemens/pdfs/MinWageGreatRecessionJPubEc.pdf'
	},
	'harasztosi-lindner-2019-who-pays': {
		authors: ['Harasztosi, P.', 'Lindner, A.'],
		title: 'Who Pays for the Minimum Wage?',
		container: 'American Economic Review',
		year: 2019,
		volume: '109',
		pages: '2693–2727',
		url: 'https://www.aeaweb.org/doi/10.1257/aer.20171445'
	},
	'kambayashi-kawaguchi-yamada-2010-japan-deflation': {
		authors: ['Kambayashi, R.', 'Kawaguchi, D.', 'Yamada, K.'],
		title: 'The Minimum Wage in a Deflationary Economy: The Japanese Experience, 1994–2003',
		container: 'IZA Institute of Labor Economics, Discussion Paper 4949',
		year: 2010,
		url: 'https://docs.iza.org/dp4949.pdf'
	},
	'oecd-2022-minimum-wages-inflation': {
		title: 'Minimum wages in times of rising inflation',
		container: 'Organisation for Economic Co-operation and Development',
		year: 2022,
		url: 'https://www.oecd.org/content/dam/oecd/en/publications/reports/2022/12/minimum-wages-in-times-of-rising-inflation_943520c9/8792bb79-en.pdf'
	},
	'clear-2024-seattle-review': {
		title: 'Minimum wage increases and low-wage employment: Evidence from Seattle (Jardim et al., 2022)',
		container: 'U.S. Department of Labor, Clearinghouse for Labor Evaluation and Research',
		year: 2024,
		url: 'https://clear.dol.gov/Study/Minimum-wage-increases-and-low-wage-employment-Evidence-Seattle-Jardim-et-al-2022'
	},
	'crs-2024-state-minimum-wages': {
		title: 'State Minimum Wages: An Overview',
		container: 'Congressional Research Service, Report R43792',
		year: 2024,
		url: 'https://www.everycrsreport.com/reports/R43792.html'
	},
	'lucca-nadauld-shen-2019-college-tuition': {
		authors: ['Lucca, D.', 'Nadauld, T.', 'Shen, K.'],
		title: 'Credit Supply and the Rise in College Tuition: Evidence from the Expansion in Federal Student Aid Programs',
		container: 'The Review of Financial Studies',
		year: 2019,
		volume: '32',
		pages: '423–466',
		url: 'https://econpapers.repec.org/RePEc:oup:rfinst:v:32:y:2019:i:2:p:423-466.'
	},
	'nakamoto-2008-bitcoin': {
		authors: ['Nakamoto, S.'],
		title: 'Bitcoin: A Peer-to-Peer Electronic Cash System',
		year: 2008,
		url: 'https://bitcoin.org/bitcoin.pdf'
	},
	'bernanke-james-1990-gold-standard': {
		authors: ['Bernanke, B.', 'James, H.'],
		title: 'The Gold Standard, Deflation, and Financial Crisis in the Great Depression: An International Comparison',
		container: 'National Bureau of Economic Research, Working Paper 3488',
		year: 1990,
		url: 'https://www.nber.org/papers/w3488'
	},
	'national-archives-electoral-college': {
		title: 'What is the Electoral College?',
		container: 'National Archives',
		url: 'https://www.archives.gov/electoral-college/about'
	},
	'madison-1788-federalist-39': {
		authors: ['Madison, J.'],
		title: 'The Federalist No. 39',
		container: 'The Avalon Project, Yale Law School',
		year: 1788,
		url: 'https://avalon.law.yale.edu/18th_century/fed39.asp'
	},
	'hamilton-1788-federalist-68': {
		authors: ['Hamilton, A.'],
		title: 'The Federalist No. 68',
		container: 'The Avalon Project, Yale Law School',
		year: 1788,
		url: 'https://avalon.law.yale.edu/18th_century/fed68.asp'
	},
	'lopez-2026-popular-vote-compact': {
		authors: ['Lopez, A.'],
		title: 'An effort to circumvent the Electoral College may be within reach. But hurdles remain',
		container: 'NPR, via Oregon Public Broadcasting',
		year: 2026,
		url: 'https://www.opb.org/article/2026/11/21/effort-to-circumvent-electoral-college-may-be-within-reach-but-hurdles-remain/'
	},
	'cbo-2020-single-payer': {
		title: 'How CBO Analyzes the Costs of Proposals for Single-Payer Health Care Systems That Are Based on Medicare’s Fee-for-Service Program',
		container: 'Congressional Budget Office, Working Paper 2020-08',
		year: 2020,
		url: 'https://www.cbo.gov/system/files/2020-12/56811-Single-Payer.pdf'
	},
	'marcum-2018-court-term-limits': {
		authors: ['Marcum, A.'],
		title: 'Arguments Against 18-Year Term Limits for the Supreme Court',
		container: 'R Street Institute, Policy Study 161',
		year: 2018,
		url: 'https://www.rstreet.org/wp-content/uploads/2018/12/161.pdf'
	},
	'carey-2006-term-limits': {
		authors: ['Carey, J. M.', 'Niemi, R. G.', 'Powell, L. W.', 'Moncrief, G. F.'],
		title: 'The Effects of Term Limits on State Legislatures: A New Survey of the 50 States',
		container: 'Legislative Studies Quarterly',
		year: 2006,
		volume: '31',
		pages: '105–134',
		url: 'https://doi.org/10.3162/036298006x201742'
	},
	'chetty-2016-absolute-mobility': {
		authors: ['Chetty, R.', 'Grusky, D.', 'Hell, M.', 'Hendren, N.', 'Manduca, R.', 'Narang, J.'],
		title: 'The Fading American Dream: Trends in Absolute Income Mobility since 1940 (executive summary)',
		year: 2016,
		url: 'https://economics.mit.edu/sites/default/files/2023-07/abs_mobility_summary.pdf'
	},
	'kalla-broockman-2016-donor-access': {
		authors: ['Kalla, J. L.', 'Broockman, D. E.'],
		title: 'Campaign Contributions Facilitate Access to Congressional Officials: A Randomized Field Experiment',
		container: 'American Journal of Political Science',
		year: 2016,
		volume: '60',
		pages: '545–558',
		url: 'https://econpapers.repec.org/RePEc:wly:amposc:v:60:y:2016:i:3:p:545-558'
	},
	'richter-2009-lobbying-and-taxes': {
		authors: ['Richter, B. K.', 'Samphantharak, K.', 'Timmons, J. F.'],
		title: 'Lobbying and Taxes',
		container: 'American Journal of Political Science',
		year: 2009,
		volume: '53',
		pages: '893–909',
		url: 'https://ideas.repec.org/a/wly/amposc/v53y2009i4p893-909.html'
	},
	'elkjaer-klitgaard-2024-responsiveness': {
		authors: ['Elkjær, M. A.', 'Klitgaard, M. B.'],
		title: 'Economic Inequality and Political Responsiveness: A Systematic Review',
		container: 'Perspectives on Politics',
		year: 2024,
		volume: '22',
		pages: '318–337',
		url: 'https://doi.org/10.1017/S1537592721002188'
	},
	'enns-2015-reconsidering-the-middle': {
		authors: ['Enns, P. K.'],
		title: 'Reconsidering the Middle: A Reply to Martin Gilens',
		container: 'Perspectives on Politics',
		year: 2015,
		volume: '13',
		pages: '1072–1074',
		url: 'https://www.cambridge.org/core/journals/perspectives-on-politics/article/reconsidering-the-middle-a-reply-to-martin-gilens/E7F81CA9E682686316488FC3F488840D'
	},
	'huber-huo-stephens-2019-top-income-shares': {
		authors: ['Huber, E.', 'Huo, J.', 'Stephens, J. D.'],
		title: 'Power, policy, and top income shares',
		container: 'Socio-Economic Review',
		year: 2019,
		volume: '17',
		pages: '231–253',
		url: 'https://academic.oup.com/ser/article/17/2/231/4096441'
	},
	'ipsos-2025-populism': {
		title: '"The system is broken": Ipsos study across 31 countries reveals deepening distrust in politics and elites',
		container: 'Ipsos',
		year: 2025,
		url: 'https://www.ipsos.com/en-uk/system-broken-ipsos-study-across-31-countries-reveals-deepening-distrust-politics-and-elites'
	},
	'pew-2024-global-elections': {
		authors: ['Wike, R.', 'Fagan, M.', 'Clancy, L.'],
		title: 'Global Elections in 2024: What We Learned in a Year of Political Disruption',
		container: 'Pew Research Center',
		year: 2024,
		url: 'https://www.pewresearch.org/global/2024/12/11/global-elections-in-2024-what-we-learned-in-a-year-of-political-disruption/'
	},
	'orth-2026-republican-approval': {
		authors: ['Orth, T.'],
		title: 'Trump is losing Republicans on inflation, but not on immigration',
		container: 'YouGov',
		year: 2026,
		url: 'https://yougov.com/en-us/articles/56191-trump-is-losing-republicans-on-inflation-but-not-on-immigration'
	},
	'condon-2026-trump-family-deals': {
		authors: ['Condon, B.'],
		title: "How the Trump family's business deals could open the door for future presidents to profit from office",
		container: 'Associated Press, via PBS News',
		year: 2026,
		url: 'https://www.pbs.org/newshour/politics/how-the-trump-familys-business-deals-could-open-the-door-for-future-presidents-to-profit-from-office'
	},
	'tucker-2025-pardons': {
		authors: ['Tucker, E.'],
		title: "Trump's latest pardons benefit an array of political allies and public figures",
		container: 'Associated Press, via KSAT',
		year: 2025,
		url: 'https://www.ksat.com/news/politics/2025/05/29/trumps-latest-pardons-benefit-an-array-of-political-allies-and-public-figures/'
	},
	'jaureguy-2025-libra': {
		authors: ['Jaureguy, M.'],
		title: "$LIBRA scandal: Milei used presidential role to spread 'scam,' commission concludes",
		container: 'Buenos Aires Herald',
		year: 2025,
		url: 'https://buenosairesherald.com/politics/libra-crypto-scandal-milei-used-presidential-role-to-spread-alleged-scam-congress-report-concludes'
	},
	'buenos-aires-herald-2026-recession': {
		title: 'Recession is now official: GDP fell 1.6% in the third quarter',
		container: 'Buenos Aires Herald',
		year: 2026,
		url: 'https://buenosairesherald.com/economics/recession-is-now-official-gdp-fell-1-6-in-the-third-quarter'
	},
	'buenos-aires-herald-2026-imf': {
		title: 'IMF unlocks US$900 million for Argentina following board approval',
		container: 'Buenos Aires Herald',
		year: 2026,
		url: 'https://buenosairesherald.com/economics/imf-unlocks-us900-million-for-argentina-following-board-approval'
	},
	'gillespie-2026-argentina-swap-line': {
		authors: ['Gillespie, P.', 'Tobias, M.', 'Olivera Doll, I.'],
		title: 'Argentina pays US swap line, bondholders in boost for Milei',
		container: 'Bloomberg, via Buenos Aires Times',
		year: 2026,
		url: 'https://batimes.com.ar/news/economy/argentina-pays-us-swap-line-bondholders-in-boost-for-milei.phtml'
	},
	'al-jazeera-2026-magyar': {
		title: "Peter Magyar sworn in as Hungary's PM, ending Orban's 16 years in power",
		container: 'Al Jazeera',
		year: 2026,
		url: 'https://www.aljazeera.com/news/2026/5/9/peter-magyar-sworn-in-as-hungarys-pm-ending-orbans-16-years-in-power'
	},
	'deloy-2023-greek-elections': {
		authors: ['Deloy, C.'],
		title: 'General Elections in Greece, 25th June 2023',
		container: 'European Elections Monitor, Robert Schuman Foundation',
		year: 2023,
		url: 'https://old.robert-schuman.eu/en/doc/oee/oee-2055-en.pdf'
	},
	'kathimerini-2024-poll': {
		title: 'Ruling conservatives lead with lower percentage in poll',
		container: 'Kathimerini',
		year: 2024,
		url: 'https://www.ekathimerini.com/news/1251576/ruling-conservatives-lead-with-lower-percentage-in-poll/'
	},
	'kokkinidis-2024-kasselakis': {
		authors: ['Kokkinidis, T.'],
		title: 'SYRIZA in Disarray as Ousted Leader Kasselakis Eyes New Party',
		container: 'Greek Reporter',
		year: 2024,
		url: 'https://greekreporter.com/2024/11/09/syriza-ousted-leader-kasselakis-new-party/'
	},
	'nyfed-2026-recent-graduates': {
		title: 'The Labor Market for Recent College Graduates',
		container: 'Federal Reserve Bank of New York',
		year: 2026,
		url: 'https://www.newyorkfed.org/research/college-labor-market'
	},
	'nar-2026-first-time-buyers': {
		title: 'First-Time Home Buyer Share Inches Up to 22%, Median Age Remains at Record High of 40',
		container: 'National Association of Realtors',
		year: 2026,
		url: 'https://www.nar.realtor/newsroom/first-time-home-buyer-share-inches-up-to-22-median-age-remains-at-record-high-of-40'
	},
	'nar-2021-profile-highlights': {
		authors: ['Lautz, J.', 'Dunn, M.', 'Snowden, B.', 'Christopherson, M.', 'Holmes, S.'],
		title: '2021 Profile of Home Buyers and Sellers (highlights)',
		container: 'National Association of Realtors',
		year: 2021,
		url: 'https://www.nar.realtor/sites/default/files/documents/2021-highlights-from-the-profile-of-home-buyers-and-sellers-11-11-2021.pdf'
	},
	'florida-realtors-2026-first-time-buyers': {
		title: 'First-time buyer age holds at 40, with cash purchases shaping the median',
		container: 'Florida Realtors',
		year: 2026,
		url: 'https://www.floridarealtors.org/news-media/news-articles/2026/11/first-time-buyer-age-holds-40-cash-purchases-shaping-median'
	},
	'census-2026-age-at-first-marriage': {
		title: 'Table MS-2. Estimated Median Age at First Marriage, by Sex: 1890 to Present',
		container: 'US Census Bureau',
		year: 2026,
		url: 'https://www.census.gov/data/tables/time-series/demo/families/marital.html'
	},
	'us-constitution-tenth-amendment': {
		title: 'Tenth Amendment',
		container: 'Legal Information Institute, Cornell Law School',
		url: 'https://www.law.cornell.edu/constitution/tenth_amendment'
	},
	'madison-1788-federalist-45': {
		authors: ['Madison, J.'],
		title: 'The Federalist No. 45',
		container: 'The Avalon Project, Yale Law School',
		year: 1788,
		url: 'https://avalon.law.yale.edu/18th_century/fed45.asp'
	},
	'house-judiciary-2022-digital-markets': {
		title: 'Investigation of Competition in Digital Markets, Part I',
		container: 'U.S. House Committee on the Judiciary, Committee Print 117-8',
		year: 2022,
		url: 'https://www.govinfo.gov/content/pkg/CPRT-117HPRT47832/html/CPRT-117HPRT47832.htm'
	},
	'us-constitution-transcript': {
		title: 'The Constitution of the United States: A Transcription',
		container: 'National Archives',
		url: 'https://www.archives.gov/founding-docs/constitution-transcript'
	},
	'usc-31-714': {
		title: '31 U.S. Code § 714: Audit of Financial Institutions Examination Council, Federal Reserve Board, Federal reserve banks, Federal Deposit Insurance Corporation, and Office of Comptroller of the Currency',
		container: 'Legal Information Institute, Cornell Law School',
		url: 'https://www.law.cornell.edu/uscode/text/31/714'
	},
	'usc-52-30104': {
		title: '52 U.S. Code § 30104: Reporting requirements',
		container: 'Legal Information Institute, Cornell Law School',
		url: 'https://www.law.cornell.edu/uscode/text/52/30104'
	},
	'usc-15-4': {
		title: '15 U.S. Code § 4: Jurisdiction of courts; duty of United States attorneys; procedure',
		container: 'Legal Information Institute, Cornell Law School',
		url: 'https://www.law.cornell.edu/uscode/text/15/4'
	},
	'usc-12-461': {
		title: '12 U.S. Code § 461: Reserve requirements',
		container: 'Legal Information Institute, Cornell Law School',
		url: 'https://www.law.cornell.edu/uscode/text/12/461'
	},
	'usc-29-152': {
		title: '29 U.S. Code § 152: Definitions',
		container: 'Legal Information Institute, Cornell Law School',
		url: 'https://www.law.cornell.edu/uscode/text/29/152'
	},
	'crs-2025-trade-agreement-authority': {
		title: 'Congressional and Executive Authority Over Foreign Trade Agreements',
		container: 'Congressional Research Service, Report R47679',
		year: 2025,
		url: 'https://www.everycrsreport.com/reports/R47679.html'
	},
	'crs-2026-trump-v-slaughter': {
		title: 'Trump v. Slaughter and the Future of For-Cause Removal Protections',
		container: 'Congressional Research Service, Legal Sidebar LSB11448',
		year: 2026,
		url: 'https://www.everycrsreport.com/reports/LSB11448.html'
	},
	'crs-2026-reconciliation': {
		title: 'The Reconciliation Process: Frequently Asked Questions',
		container: 'Congressional Research Service, Report R48444',
		year: 2026,
		url: 'https://www.everycrsreport.com/reports/R48444.html'
	},
	'crs-2023-nlra-preemption': {
		title: 'Supreme Court Considers Preemption Under the National Labor Relations Act',
		container: 'Congressional Research Service, Legal Sidebar LSB10912',
		year: 2023,
		url: 'https://www.everycrsreport.com/reports/LSB10912.html'
	},
	'brooks-2025-alaska-dividend': {
		authors: ['Brooks, J.'],
		title: "Alaska's 2025 Permanent Fund dividend will be $1,000 and arrives starting Oct. 2",
		container: 'Juneau Empire',
		year: 2025,
		url: 'https://www.juneauempire.com/2025/09/19/alaskas-2025-permanent-fund-dividend-will-be-1000-and-arrives-starting-oct-2/'
	},
	'shrm-2023-strikes': {
		title: 'Prepare for Strikes—and Know When They May Be Unlawful',
		container: 'SHRM',
		year: 2023,
		url: 'https://www.shrm.org/in/topics-tools/employment-law-compliance/prepare-for-strikes'
	}
} satisfies Record<string, Source>;

// The ids are the literal keys above, so an unknown id fails `npm run check`. Entries are exported as plain
// `Source`s, so readers see every optional field.
export type SourceId = keyof typeof sourceData;
export const sources: Record<SourceId, Source> = sourceData;
