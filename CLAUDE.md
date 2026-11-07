# titful-org

Source for titful.org: a single-page SvelteKit site. Planning docs, decisions, and logs live in a separate repo, [`titful-org-bmad`](https://github.com/tzcrawford/titful-org-bmad), and don't belong here.

## Repo rules
- This repo holds site source, its build and CI config, and agent instructions. No planning, notes, or logs.
- Don't push, merge PRs, or change repo settings without explicit authorization.
- Run `git status` before editing, and don't sweep existing uncommitted changes into your commit.

## Stack
SvelteKit 2, Svelte 5, Tailwind CSS 4, shadcn-svelte, and TypeScript, built with `adapter-node`.

## Code
- Put page copy in `src/lib/components/content/`, the site's own building blocks in `src/lib/components/ui-custom/`, and vendored shadcn-svelte primitives in `src/lib/components/ui/`.
- `???`, `<++>`, and "Answer in progress." mark unfinished copy.

## Svelte
- Use Svelte 5 runes and current SvelteKit conventions.
- Use the Svelte plugin's MCP tools and skills for Svelte work. If they're missing, say so and check https://svelte.dev/docs rather than relying on recall.

## Checks
- Run `npm install` in a new checkout or worktree.
- Run `npm run check` after changing components. It's the only automated check; there's no test suite yet.
