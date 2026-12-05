import { defineConfig, devices } from '@playwright/test';

// Not 4173, which `vite preview` uses, so a running preview doesn't block the suite.
const port = 4399;

// Tests run against the production build (`npm run build`), served the way the
// live site is served: `node build`. `npm test` builds first, so it never serves a stale build.
export default defineConfig({
	testDir: 'tests',
	fullyParallel: true,
	forbidOnly: !!process.env.CI,
	reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
	use: {
		baseURL: `http://127.0.0.1:${port}`,
		trace: 'retain-on-failure'
	},
	projects: [
		// The blocking suite. `npm test` and `npm run verify` run only this project.
		{ name: 'chromium', testIgnore: 'controls/**', use: { ...devices['Desktop Chrome'] } },
		// CAP-11 control checks: reported to Zack, never blocking. `npm run test:controls`.
		{ name: 'controls', testMatch: 'controls/**/*.spec.ts', use: { ...devices['Desktop Chrome'] } }
	],
	webServer: {
		command: 'node build',
		env: { HOST: '127.0.0.1', PORT: String(port) },
		url: `http://127.0.0.1:${port}`,
		reuseExistingServer: false,
		timeout: 30_000
	}
});
