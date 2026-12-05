import type { ParamMatcher } from '@sveltejs/kit';
import { findArticle } from '$lib/articles';

// Matches only published article paths, so any other path falls through to the 404 page.
export const match: ParamMatcher = (param) => findArticle(param) !== undefined;
