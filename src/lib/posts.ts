// The blog's registry (CAP-22). Plain data only (no components), so Playwright can import it. The components are
// in post-components.ts.
export type Post = {
	/** Public path, without a leading slash. Published URLs: never rename one. */
	path: `blog/${string}`;
	/** The post's heading, and the start of its `<title>` and link-preview title. */
	title: string;
	/** The day it was published, as YYYY-MM-DD. */
	date: string;
	/** One line: the Blog page's summary, the post's meta and link-preview description, and its text in the feed. */
	summary: string;
};

/** The blog's names and its feed's address. /blog and /blog/rss.xml are permanent: never rename them. */
export const blog = {
	title: 'Blog',
	/** Under the heading on the Blog page and the home page, and the Blog page's and the feed's description. */
	description: 'News from TITFUL.',
	feedTitle: 'TITFUL.org blog',
	feedPath: '/blog/rss.xml'
};

// Add a new post at the top of the list: of two posts from the same day, the one listed first counts as newer.
export const posts: Post[] = [
	{
		path: 'blog/titful-org-is-up',
		title: 'TITFUL.org is up',
		date: '2026-12-30',
		summary: "The site is live, with an article on each of TITFUL's six policies."
	}
];

/** Newest first, by date. Posts of the same day keep the order they have in the list. */
export function newestFirst(list: readonly Post[]): Post[] {
	return [...list].sort((a, b) => b.date.localeCompare(a.date));
}

/** Noon UTC on a post's day, so no US time zone shows the day before. */
export function publishedAt(date: string): Date {
	return new Date(`${date}T12:00:00Z`);
}

const dayFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' });

/** A post's date as the site shows it, like "December 30, 2026". */
export function formatDate(date: string): string {
	return dayFormat.format(publishedAt(date));
}

export function findPost(path: string): Post | undefined {
	return posts.find((post) => post.path === path);
}
