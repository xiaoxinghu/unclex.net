The machinery of unclex.net with no content in it: views, a design system and the RSS feed. `orga-build <content> --site <this folder>` renders a folder of org files with it; the content is github.com/xiaoxinghu/unclex. `orga.site.ts` is the site by URL: its `pages` map gives each route its view and its file, or with `{slug}` or `{path}` the files to make a page each from. orga-build is niche: read "A site apart from its content" in `../../orgapp/orgajs/packages/orga-build/README.org` before guessing at its API.

## Running it

Until an orga-build with `--site` is on npm, the CLI runs from a checkout of github.com/orgapp/orgajs (`pnpm install` and `pnpm --filter orga run build` for the parser it runs on, then `pnpm exec tsc --build --clean && pnpm exec tsc --build` for the types `bun run typecheck` reads):

```bash
node ../../orgapp/orgajs/packages/orga-build/cli.js dev <content> --site .
node ../../orgapp/orgajs/packages/orga-build/cli.js build <content> --site . -o <outDir>
```

Dev reloads content and views as they change and restarts on an `orga.site.ts` edit. `bun run typecheck` reads orga-build's types from the same checkout (see `tsconfig.json`).

## Content this site expects

- `intro.org`: the bio beside the feed, on `/` and `/writing`. `about/index.org`: the about page.
- `writing/**/*.org` are posts and `projects/*.org` or `projects/*/index.org` are projects, each a collection (`getCollection('writing')`). An org file deeper under `projects/` is a page of a project, in the `standalone` view.
- An org file names a view with `#+layout: <name in views>`, over the view its route gives it.
- Org keywords arrive lowercased: `#+relatedProjects:` is `data.relatedprojects`.

## Views

- A view renders a whole page and wraps itself in `RootLayout`; nothing wraps it. It receives the org file's exports, the page's `data`, `slug`, its `entry` from `orga-build:content`, and the compiled org as `children`.
- Shared pieces live in `views/_components.tsx` (`PostCard`, `AppRow`, `AppIcon`, `Get`, `Group`, `Facts`, `PageHead`…), the feed in `views/_feed.tsx`, the project and writing page frame in `views/_entry.tsx`, and content queries in `views/_content.ts`; reuse them for new lists and pages.
- An org page's `headings` (`{ level, id, text }`, as rendered) arrive as a prop with its other exports. What a list needs from another page's source (a post's word count) is computed by its route's `extend` in `orga.site.ts`, with `lib/org-meta.ts`, and read from `entry.extra`.
- Pages are static HTML with no JavaScript of their own. The one script is inline in `index.html`: it sets the theme before first paint and runs the theme switch and "Copy link" (elements marked `data-js` are hidden without it). Anything else interactive goes in its own module that starts with `'use client'` (an island); island props must be JSON-serializable.

## Styling

Plain CSS design system in `design/` (tokens, themes, base, `.page`, `.columns`, `.card`, `.prose`); read `docs/visual/tokens.org` before adding or changing styles. The site is a feed and a store: writing is posts in a feed (the home page), projects are apps in a store, and every page is cards in one centred column.

- Reference tokens for every colour, size, radius and space. Page-specific UI is custom CSS in one file per component or page, imported from its `.tsx` (e.g. `views/_post.css`), built from existing tokens.
- A theme (`design/themes.css`) changes the font, type sizes, corners and border weight as well as colour, so check a change in both Dawn and Tokyo Night. Mono text runs wider: leave room.
