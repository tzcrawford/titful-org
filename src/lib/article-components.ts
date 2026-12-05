import type { Component } from 'svelte';
import Background from '$lib/components/content/what-is/Background.svelte';
import TransparencyRules from '$lib/components/content/what-is/pillars/TransparencyRules.svelte';
import IntellectualPropertyAbolition from '$lib/components/content/what-is/pillars/IntellectualPropertyAbolition.svelte';
import TrustBusting from '$lib/components/content/what-is/pillars/TrustBusting.svelte';
import FullReserveBanking from '$lib/components/content/what-is/pillars/FullReserveBanking.svelte';
import UniversalBasicIncome from '$lib/components/content/what-is/pillars/UniversalBasicIncome.svelte';
import LaissezFaireBargaining from '$lib/components/content/what-is/pillars/LaissezFaireBargaining.svelte';

// One component per article, keyed by the path in articles.ts. Each article is written once,
// here and in the accordion, and rendered from this one component.
export const articleComponents: Record<string, Component> = {
	background: Background,
	'pillars/transparency-rules': TransparencyRules,
	'pillars/ip-abolition': IntellectualPropertyAbolition,
	'pillars/trust-busting': TrustBusting,
	'pillars/full-reserve-banking': FullReserveBanking,
	'pillars/universal-basic-income': UniversalBasicIncome,
	'pillars/laissez-faire-bargaining': LaissezFaireBargaining
};
