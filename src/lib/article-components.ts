import type { Component } from 'svelte';
import Background from '$lib/components/content/what-is/Background.svelte';
import TransparencyRules from '$lib/components/content/what-is/pillars/TransparencyRules.svelte';
import IntellectualPropertyAbolition from '$lib/components/content/what-is/pillars/IntellectualPropertyAbolition.svelte';
import TrustBusting from '$lib/components/content/what-is/pillars/TrustBusting.svelte';
import FullReserveBanking from '$lib/components/content/what-is/pillars/FullReserveBanking.svelte';
import UniversalBasicIncome from '$lib/components/content/what-is/pillars/UniversalBasicIncome.svelte';
import LaissezFaireBargaining from '$lib/components/content/what-is/pillars/LaissezFaireBargaining.svelte';
import MinimumWage from '$lib/components/content/what-is/doesnt-include/MinimumWage.svelte';

// One component per article, keyed by the path in articles.ts. Each article is written once and
// rendered from this one component. The home-page accordion shows the same component, or, for a
// written pillar, its summary in pillars/summaries/. The topics TITFUL leaves out are summarized on
// /what-titful-doesnt-include, in doesnt-include/Topics.svelte.
export const articleComponents: Record<string, Component> = {
	background: Background,
	'pillars/transparency-rules': TransparencyRules,
	'pillars/ip-abolition': IntellectualPropertyAbolition,
	'pillars/trust-busting': TrustBusting,
	'pillars/full-reserve-banking': FullReserveBanking,
	'pillars/universal-basic-income': UniversalBasicIncome,
	'pillars/laissez-faire-bargaining': LaissezFaireBargaining,
	'what-titful-doesnt-include/minimum-wage': MinimumWage
};
