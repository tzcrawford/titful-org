import { test, expect, type Page } from '@playwright/test';
import { panelFor } from './locators';
import { openRoute } from './routes';

// CAP-5: every FAQ has an answer, in the article-copy styling. The wording isn't checked here.

const questions = [
	'Is this socialism?',
	'Is this capitalism?',
	'Who could implement this?',
	'Is TITFUL a political party?',
	'Can I support some of these and not others?'
];

const trigger = (page: Page, question: string) =>
	page.locator('#faqs').getByRole('button', { name: question, exact: true });

test.beforeEach(async ({ page }) => {
	await openRoute(page, '/');
});

test('the questions are in order', async ({ page }) => {
	await expect(page.locator('#faqs [data-slot="accordion-trigger"]')).toHaveText(questions);
});

for (const question of questions) {
	test(`"${question}" opens to an answer`, async ({ page }) => {
		await trigger(page, question).click();
		const panel = panelFor(trigger(page, question));
		const answer = panel.locator('.article-copy');
		await expect(answer).toBeVisible();
		await expect(answer).toHaveText(/\S/);
		// Nothing sits outside the styled wrapper.
		expect((await panel.innerText()).trim()).toBe((await answer.innerText()).trim());
		await expect(panel.locator('sup')).toHaveCount(0);
	});
}

// Ties each answer to its question by its links, so swapped answers fail.
test('the socialism and capitalism answers sit under their own questions', async ({ page }) => {
	const socialism = trigger(page, 'Is this socialism?');
	await socialism.click();
	await expect(
		panelFor(socialism).locator('a[href="https://www.econlib.org/library/Enc/Socialism.html"]')
	).toBeVisible();

	const capitalism = trigger(page, 'Is this capitalism?');
	await capitalism.click();
	await expect(panelFor(capitalism).locator('.article-copy')).toBeVisible();
	await expect(panelFor(capitalism).locator('a')).toHaveCount(0);
});

test('the political party answer links to the Contact page', async ({ page }) => {
	const question = trigger(page, 'Is TITFUL a political party?');
	await question.click();
	await panelFor(question).getByRole('link', { name: 'online', exact: true }).click();
	await expect(page).toHaveURL(/\/contact$/);
});

test('"How to pursue it" leads from an open answer to its section', async ({ page }) => {
	const question = trigger(page, 'Who could implement this?');
	await question.click();
	const heading = page.locator('#how-to-pursue h2');
	// Start with the section out of view, so a dead link can't pass.
	await page.locator('footer').scrollIntoViewIfNeeded();
	await expect(heading).not.toBeInViewport();

	await panelFor(question).getByRole('link', { name: 'How to pursue it', exact: true }).click();
	await expect(page).toHaveURL(/\/#how-to-pursue$/);
	await expect(heading).toBeInViewport();
});

test('the link to "How to pursue it" has a different color from the source links', async ({ page }) => {
	const links = await page.locator('#faqs .article-copy a').evaluateAll((all) =>
		all.map((link) => ({ href: link.getAttribute('href')!, color: getComputedStyle(link).color }))
	);
	const section = links.filter(({ href }) => href.endsWith('#how-to-pursue'));
	const sources = links.filter(({ href }) => href.startsWith('https:'));
	expect(section).toHaveLength(1);
	expect(sources.length, 'source links').toBeGreaterThan(0);
	for (const { href, color } of sources) expect(color, `color of ${href}`).not.toBe(section[0].color);
});
