import type { Component } from 'svelte';
import TitfulOrgIsUp from '$lib/components/content/blog/TitfulOrgIsUp.svelte';

// One component per post, keyed by the path in posts.ts. A post is written once and rendered from this one
// component: on its own route and, while it's the newest, at the end of the home page.
export const postComponents: Record<string, Component> = {
	'blog/titful-org-is-up': TitfulOrgIsUp
};
