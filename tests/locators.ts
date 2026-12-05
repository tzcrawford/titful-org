import type { Locator, Page } from '@playwright/test';

// The panel a disclosure trigger controls. The Background collapsible's trigger carries
// aria-controls; the accordion triggers don't, so their panel is found inside the same item.
export async function panelFor(page: Page, trigger: Locator): Promise<Locator> {
	const id = await trigger.getAttribute('aria-controls');
	if (id) return page.locator(`[id="${id}"]`);
	return trigger.locator('xpath=ancestor::*[@data-slot="accordion-item"]').locator('[data-slot="accordion-content"]');
}
