// The blog's RSS 2.0 feed (CAP-22), built from a list of posts and served by src/routes/blog/rss.xml/.
// Relative import, so Playwright can import this file too.
import { blog, newestFirst, publishedAt, type Post } from './posts';

// The feed's links are absolute and always the live site's: feed readers keep them.
const site = 'https://titful.org';

const entities: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' };
const escapeXml = (text: string) => text.replace(/[&<>"']/g, (character) => entities[character]);

const item = ({ path, title, date, summary }: Post) => `
		<item>
			<title>${escapeXml(title)}</title>
			<link>${escapeXml(`${site}/${path}`)}</link>
			<guid>${escapeXml(`${site}/${path}`)}</guid>
			<pubDate>${publishedAt(date).toUTCString()}</pubDate>
			<description>${escapeXml(summary)}</description>
		</item>`;

export function rss(posts: readonly Post[]): string {
	return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
	<channel>
		<title>${escapeXml(blog.feedTitle)}</title>
		<link>${site}/blog</link>
		<description>${escapeXml(blog.description)}</description>${newestFirst(posts).map(item).join('')}
	</channel>
</rss>
`;
}
