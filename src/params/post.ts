import type { ParamMatcher } from '@sveltejs/kit';
import { findPost } from '$lib/posts';

// Matches only published posts. Without this, the client router takes /blog/rss.xml for a post, and a link to the
// feed followed on the home page shows a 404.
export const match: ParamMatcher = (param) => findPost(`blog/${param}`) !== undefined;
