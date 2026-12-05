import { error } from '@sveltejs/kit';
import { findArticle } from '$lib/articles';
import type { PageLoad } from './$types';

// Plain HTML: no JavaScript ships on article routes, but the layout's CSS still loads.
export const csr = false;

export const load: PageLoad = ({ params }) => {
	const article = findArticle(params.path);
	if (!article) error(404, 'Not found');
	return { article };
};
