import { rss } from '$lib/feed';
import { posts } from '$lib/posts';
import type { RequestHandler } from './$types';

// The blog's feed, at a permanent address: never rename it.
export const GET: RequestHandler = () =>
	new Response(rss(posts), { headers: { 'content-type': 'application/rss+xml; charset=utf-8' } });
