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
- Run `npm install` in a new checkout or worktree. In a fresh clone, also run `npx playwright install chromium` once.
- Run `npm run verify` before each commit. It runs `npm run check` (svelte-check, which also fails on Svelte 3/4 syntax), the production build, and the Playwright suite in `tests/`.
- Add each new public route to `tests/routes.ts`, so the marker, asset and narrow-screen checks cover it.
- Articles are plain HTML routes (`csr = false`), served by `src/routes/[...path=article]/` from the registry in `src/lib/articles.ts` (path, title, description) and `src/lib/article-components.ts` (path to component). Published paths never change: `/background` and `/pillars/transparency-rules`, `ip-abolition`, `trust-busting`, `full-reserve-banking`, `universal-basic-income`, `laissez-faire-bargaining`, and `/what-titful-doesnt-include` with its topics (`/what-titful-doesnt-include/minimum-wage` and the rest). A new article is one entry in each file. `tests/article-routes.spec.ts` checks every registry entry with JavaScript off, and `tests/routes.ts` picks the routes up from the registry. When a story writes one of the empty articles, remove it from `notWrittenYet` in that spec. A written pillar's home-page accordion shows a summary instead of the article: a component in `src/lib/components/content/what-is/pillars/summaries/`, with the same `<section id>` as the article and a "Read the full article" link to its route, made with `ArticleButton` (`src/lib/components/ui-custom/ArticleButton.svelte`). Swap it into the `pillars` list in `AcronymDetails.svelte`, give that entry its `href` so the row shows its "Read article" button, and add the pillar to `summarizedOnHomePage` in that spec. The home page shows a short Background above the accordion, always visible: `BackgroundSummary.svelte`, next to its article `Background.svelte`. Its text was approved word for word, and it may claim nothing the article doesn't. Its heading and description come from the registry. `/what-titful-doesnt-include` is a separate route with JavaScript, because it holds the accordion of left-out topics (`doesnt-include/Topics.svelte`). The home page introduces it in its own section, `#doesnt-include` (`doesnt-include/DoesntInclude.svelte`). The header links straight to the route, not to that section. That link reads "Not included" below 640px, because the header row has no room for the full title: `tests/navigation.spec.ts` checks that the links fit on one line down to 320px. A new topic is an article under that path plus its summary in `Topics.svelte`, in the same order. `inProgress: true` in the registry marks a stub: its page and its row then say it is still being written. Remove the flag when the article is finished. Both accordions are `ArticleAccordion` (`src/lib/components/ui-custom/ArticleAccordion.svelte`).
- Article copy cites a source with `<Cite source="id" />` (`src/lib/components/ui-custom/Cite.svelte`), placed after periods and commas and before colons and semicolons. Define each source once in `src/lib/sources.ts`; an unknown id fails `npm run check`. On an article route it renders a superscript numbered by first citation, and the route adds the References section; embedded on the home page it renders an inline link. `tests/citations.spec.ts` fails on an external link in an article body outside References.
- Heading sizes (`h1` to `h6`) are set once in `src/routes/layout.css`, and each level stays clearly larger than the next. In `.article-copy`, links to other pages of the site are blue, while citations and source links stay near-black. `ArticleButton` is the exception: it uses the greys of the site's controls. The CSS decides from the `href`, so write a page link as a plain `<a href={resolve('/pillars/...')}>`, never as an absolute `https://titful.org` URL. `tests/typography.spec.ts` checks both.
- `npm run test:controls` checks that keyboard focus is visible and pressed controls are readable (`tests/controls/`). It is report only: `verify` doesn't run it and CI doesn't fail on it. Report any failure to Zack; don't change the style to fix one unless he asks.
- `npm run test:update-script` tests `install/5-restart-site.sh` (CAP-12) in a Docker container with no network and stubbed `sudo`, `git`, `npm` and `systemctl`. Set `UPDATE_TEST_IMAGE` to a local image with bash, curl, python3 and sudo. `verify` and CI don't run it. Test install scripts only this way, never on the live host.
- `npm run test:reinstall-https` tests `install/0-full-install.sh`, `3-root-service-setup.sh` and `4-ssl-setup.sh` (CAP-13) the same way, with a fake nginx directory and stubbed `nginx`, `certbot`, `apt`, `dig` and `curl`. A rerun keeps TLS, and script 4 exits 1 unless DNS is ready or `--http-only` is passed. `verify` and CI don't run it.
- CI (`.github/workflows/ci.yml`) runs `npm run verify` on Node 24 for every push, then `npm run test:controls` without failing the run.
