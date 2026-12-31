import { error } from '@sveltejs/kit';
import { findPost } from '$lib/posts';
import type { PageLoad } from './$types';

// Plain HTML: no JavaScript ships on post routes.
export const csr = false;

export const load: PageLoad = ({ params }) => {
	const post = findPost(`blog/${params.slug}`);
	if (!post) error(404, 'Not found');
	return { post };
};
