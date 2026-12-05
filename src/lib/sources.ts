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
	'bartscher-2022-bpea-draft': {
		authors: ['Bartscher, A. K.', 'Kuhn, M.', 'Schularick, M.', 'Wachtel, P.'],
		title: 'Monetary Policy and Racial Inequality',
		container: 'BPEA Conference Drafts, Brookings Institution',
		year: 2022,
		url: 'https://www.brookings.edu/wp-content/uploads/2022/03/SP22_BPEA_Bartscher-et-al_conf-draft.pdf'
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
	'bartscher-2022-nyfed-sr959': {
		authors: ['Bartscher, A. K.', 'Kuhn, M.', 'Schularick, M.', 'Wachtel, P.'],
		title: 'Monetary Policy and Racial Inequality',
		container: 'Federal Reserve Bank of New York Staff Reports, No. 959',
		year: 2022,
		url: 'https://www.newyorkfed.org/research/staff_reports/sr959'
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
	}
} satisfies Record<string, Source>;

// The ids are the literal keys above, so an unknown id fails `npm run check`. Entries are exported as plain
// `Source`s, so readers see every optional field.
export type SourceId = keyof typeof sourceData;
export const sources: Record<SourceId, Source> = sourceData;
