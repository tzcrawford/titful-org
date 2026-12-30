import { expect, type Locator, type Page } from '@playwright/test';

// The panel an accordion trigger controls. The triggers carry no aria-controls, so the panel is found
// inside the same item.
export function panelFor(trigger: Locator): Locator {
	return trigger.locator('xpath=ancestor::*[@data-slot="accordion-item"]').locator('[data-slot="accordion-content"]');
}

export const headerNav = (page: Page) => page.getByRole('navigation', { name: 'Main navigation' });
export const menuButton = (page: Page) => headerNav(page).getByRole('button', { name: 'Menu', exact: true });
export const headerMenu = (page: Page) => headerNav(page).locator('#header-menu');

// Opens the header's menu and returns it. Works with JavaScript on or off.
export async function openHeaderMenu(page: Page): Promise<Locator> {
	await menuButton(page).click();
	const menu = headerMenu(page);
	await expect(menu).toBeVisible();
	return menu;
}
