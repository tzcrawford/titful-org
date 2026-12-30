import type { Locator } from '@playwright/test';

// The panel an accordion trigger controls. The triggers carry no aria-controls, so the panel is found
// inside the same item.
export function panelFor(trigger: Locator): Locator {
	return trigger.locator('xpath=ancestor::*[@data-slot="accordion-item"]').locator('[data-slot="accordion-content"]');
}
