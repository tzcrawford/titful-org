// Plain data only (no components), so Playwright can import it. The components are in article-components.ts.
export type Article = {
	/** Public path, without a leading slash. Published URLs: never rename one. */
	path: string;
	/** The page's heading, and the start of its `<title>` and link-preview title. */
	title: string;
	/** One line, for the meta description and the link-preview description. */
	description: string;
};

/** The page that lists the topics TITFUL leaves out. It has its own route, because its accordion needs JavaScript. */
export const doesntInclude: Article = {
	path: 'what-titful-doesnt-include',
	title: "What TITFUL doesn't include",
	description:
		'Why TITFUL leaves some well-meant policies out and what it offers instead.'
};

// The titles match the accordion triggers in AcronymDetails.svelte, and each pillar's slug is the id its
// component's <section> already carries.
export const articles: Article[] = [
	{
		path: 'background',
		title: 'Background',
		description: 'Why the framework focuses on institutional rules rather than individual office-holders.'
	},
	{
		path: 'pillars/transparency-rules',
		title: 'Transparency rules',
		description:
			'Why disclosure should scale with power and risk while private people keep their privacy, from AI circular investment to political money, and the strongest objection.'
	},
	{
		path: 'pillars/ip-abolition',
		title: 'Intellectual property abolition',
		description:
			'Why patents and copyright should end, how public funding could carry medicine, and the trade treaties in the way.'
	},
	{
		path: 'pillars/trust-busting',
		title: 'Trust busting',
		description:
			'Why monopolies should be broken up into companies with one job each, the barriers that protect them, and the strongest objection.'
	},
	{
		path: 'pillars/full-reserve-banking',
		title: 'Full reserve banking',
		description:
			'Why banks should keep every deposit on hand, who credit expansion hurts, and how the Fed could phase full reserve in.'
	},
	{
		path: 'pillars/universal-basic-income',
		title: 'Universal basic income',
		description:
			'The case for one version of universal basic income: a check to every adult, taxed back as income rises, what it costs, and how a balanced budget could pay for it.'
	},
	{
		path: 'pillars/laissez-faire-bargaining',
		title: 'Laissez-faire (collective) bargaining',
		description:
			'Why workers and employers should bargain with no government restrictions on either side, the rules that block each side today, and the strongest objection.'
	},
	{
		path: 'what-titful-doesnt-include/minimum-wage',
		title: 'Minimum wage',
		description:
			'Why TITFUL leaves minimum wage out: it is good in direction and bad in practice, and universal basic income is the more direct answer.'
	}
];

export function findArticle(path: string): Article | undefined {
	return articles.find((article) => article.path === path);
}
