# AGENTS.md

Guidance for AI agents (and humans) working in this repository. Each template/boilerplate/package also has its own `AGENTS.md` with the details specific to it; read that one first when working inside it.

## Layout

- `packages/` - libraries published to npm (`@dsplay/template-utils`, `@dsplay/template-manifest`, `@dsplay/react-template-utils`).
- `templates/<name>/` - one DSPLAY template each, `private`, delivered as `template.zip` uploaded to the CMS.
- `boilerplates/<name>/` - references people copy out of the monorepo to start a template. They must keep working standalone.
- `tools/` - repo scripts. `new-template.mjs`, `check-versions.mjs`, `validate-boilerplates.mjs`, `supply-chain.test.mjs`.

## Rules

- **npm workspaces + Turborepo.** Install from the root only. One lockfile, at the root; never commit a per-package `package-lock.json`.
- **Exact versions** for every dependency (`save-exact`). Internal packages are referenced by their real version, **never `workspace:*`**: a template or boilerplate copied out of the repo must still resolve. After changing a library's version run `npm run check-versions` (`-- --fix` re-pins).
- **Don't add scripts, installs or ranges that weaken the supply-chain config** in `.npmrc` (`ignore-scripts`, `min-release-age`) or the Dependabot cooldowns; `tools/supply-chain.test.mjs` asserts them.
- Boilerplates keep their own `.npmrc`, `.nvmrc` and `.github/`; templates rely on the root's.
- **Tailwind stays on 3.4.x; do not migrate to 4 while the templates must run on `Chrome >= 45` / `Android >= 4.4`** (the `browserslist` every template keeps, asserted by its sanity test). Tailwind 4 targets Chrome 111+. Compiling the hotel-rates sources with 4.3.3 and downleveling the result to Chrome 45 with Lightning CSS still leaves every utility inside `@layer utilities` (a browser without cascade layers, i.e. before Chrome 99, drops the whole block, so no class does anything), plus `@property`, `color-mix()`, `:where()`/`:is()` and `calc(var(--spacing) * n)` for all spacing. The 7 `npm audit` findings left (tailwindcss 3 -> chokidar/micromatch/braces/fast-glob, postcss-nested, postcss-selector-parser) are denial-of-service advisories on patterns and selectors parsed at **build time** from developer-written input; none of those packages is in the shipped bundle. They also show up under `--omit=dev` only because `flowbite-react` peer-depends on `tailwindcss`. Revisit when the support floor moves to Chrome 99+.
- **Root `overrides` (npm only honours them at the root, never in a workspace's own package.json).** `flowbite-react` -> `deepmerge-ts` 8.0.2: flowbite-react pins 7.1.5, which has a high advisory (GHSA-ggr8-5vv4-36mx, fixed in 8.x); verified on the menuboard-featured-products carousel. Drop that one once flowbite-react ships a release that depends on a fixed `deepmerge-ts`.
- **Every `eslint.config.js` must keep `files: ['**/*.{js,jsx}']`.** ESLint 9's flat config only matches `*.js` by default, so without it `eslint src` (which runs inside `npm run build`) silently skips every `.jsx` component. A `setState` called synchronously in an effect is reported by `react-hooks/set-state-in-effect`; fix it by deriving the value or using lazy initial state, and only where that would change timing/caching add an `eslint-disable-next-line` that says why.
- Library change? Add a changeset (`npm run changeset`). Templates and boilerplates are not versioned by Changesets.
- **A release re-pins every template and boilerplate to the new library version in the same PR**, so for 3 days (`min-release-age`) a boilerplate copied out of the repo cannot `npm install` (`ETARGET`). That is expected, not a bug; the boilerplate READMEs say what to do. Inside the workspace it is unaffected.
- **Dependabot PRs: analyze, test, one batch, one merge.** Never merge a Dependabot PR alone. Run the `dependabot-batch` skill (`.claude/skills/dependabot-batch/SKILL.md`): read each bump's changelog, test it in one integration worktree, fix what breaks, migrate and test framework majors before they enter, reject what raises the browser floor or weakens the supply-chain rules, then open ONE `⬆️ chore(deps): YYYY-MM-DD batch` PR and merge only that.
- New template: `npm run new-template -- --from <source> --name <name>`, then review the files it lists.
- **No template has a loader screen.** `Loader` runs in `reveal` mode (mounted hidden, the layout shown with the class `dsplay-ready` once the images are in, the text with `dsplay-text-ready` once the fonts are) and the template animates its own entrance from that class, written in the house style of [`docs/entrance-style.md`](docs/entrance-style.md): read it before adding a template or touching an entrance.

## Validation sizes (every template, every time)

A template must render, with nothing cut off, nothing outside the screen and no blank frame, at **all** of these sizes (width x height, px). Thin bars are real layouts (a bar under a channel), not an edge case: the 1920x81 and 1920x56 bars are mandatory.

| Group | Sizes |
|---|---|
| Landscape | 1920x1080, 1366x768, 1280x720, 1024x768, 800x480, 3840x2160 |
| Portrait | 1080x1920, 768x1024, 720x1280, 480x800 |
| Square | 1080x1080 |
| Zones | 1920x945, 1920x540, 1920x480 |
| Horizontal bars | 1920x240, 1920x120, **1920x81**, **1920x56** |
| Vertical bars | 240x1920, 120x1920, 81x1920, 56x1920 |

The same list lives in `tools/reference-sizes.mjs` (a test, `npm run test:repo`, fails when it and this table differ) and in the product repo's `docs/reference-screen-sizes.md`. **Fast way:** start the template's dev server (`npm start --workspace=templates/<name>`) and run `npm run size-matrix`: one page opens the template at all of these sizes at once, each in an iframe of the exact size (`?group=Zones` for one group, `?only=1920x56` for one size at full scale, `?q=iteration=1` to turn a page). How to check, by hand: run the template's dev server and open it at each size in Chrome (a viewport of exactly that size), with the longest realistic texts and with the `empty`/`outdated` scenarios of its `public/dsplay-data.js`. The pass criteria are the ones above plus: the entrance starts from `dsplay-ready`, the data is never fully static (an idle motion), and no loader screen is drawn. Android 4.4 / Chrome 45 is checked on a real device when one is available; say plainly when it was not.

## Test data

`public/dsplay-data.js` is the template's mock. It uses **example texts** and **images from free image providers by public URL** (e.g. `https://picsum.photos/seed/<word>/<w>/<h>` or Unsplash `images.unsplash.com`), chosen to fit the template's subject; never a local path, a file outside the template or a placeholder that is just a colour. A logo is a public URL too.

## Weather templates: the unit belongs to the media

The temperature unit is chosen in the Weather media, not in the template. The platform answers with `weather.display`: `unit` (`C`/`F`), `current.temp/min/max` already converted, `current.sunrise/sunset` in the location's clock and up to five forecast days. The template only writes them, with the unit letter (never converts, never has a `unit` variable). Without `weather.display` it falls back to the Celsius `weather.current` / `weather.forecast`, which stay as the older templates read them.

## Multi-page templates keep a reserve at the end

A template that splits the media's duration over pages (films, posts, cities, items) must not hand out the whole duration. The player counts the duration from when it starts showing the media, and the page loads (zip, scripts, React) before the template's own timers start, so the last page loses whatever the load took and shows shorter than the others. Keep `END_RESERVE_MS` (2.5 s, the `cinema-*` templates' `lib/model.js`) out of the share: the pages end that long before the media does, and the last page simply stays until the player cuts it. A slow load then eats the reserve, not the page. A test pins that the pages plus the reserve add up to the duration.

## First paint: never a white screen

Between one media and the next the player loads the page into a WebView, and until the first frame is drawn the screen shows whatever the WebView has. The template's `index.html` therefore paints the page itself before any script or font loads: an inline `<style>html, body { margin: 0; background: <default color> }</style>` in the `<head>`, and, right after `/dsplay-data.js`, a small inline script that reads `window.dsplay_template` (the media's variables) and sets the same color the app will draw (the theme's base, the operator's `background_color`, the plate color, the weather family color). Colors stored by the CMS come without `#`: add it. The script is wrapped in `try/catch` so the default color stays when anything is odd. Every template has it; a new one starts from the `weather-neo` `index.html`.

## Banners show today only

A horizontal or vertical bar (1920x56 to 1920x240, 56 to 240 x 1920) is read from a distance, so it shows what is true now and never the forecast days: city and country, icon, temperature with its unit, maximum and minimum (a small up/down triangle each, never `12/27`) and humidity, wind and sun, in that order of priority. What does not fit goes away whole, never cut in the middle; the city and country, the temperature and the logo stay. The forecast days belong to the other formats.

## Template, style and variation: when to create a new template

1. **Theme** is the subject (horoscope, jokes, weather, holidays, social networks).
2. **Concept** = the idea plus the layout structure. A real change of layout or of the idea (e.g. "shows everything at once" vs "one at a time") means a **new template**. The catalogue grows by concept, not by style.
3. **Style** = the look of the same layout structure (neo, impact, theme, colours, typography) means **the same template**, picked by a `style` variable. Criterion: same zones with another skin is a style; rearranged zones is a concept.
4. **Every template is responsive** and covers the sizes in "Validation sizes". A different format never justifies a new template.
5. **No excess of options**: if the layout stays, one style variable is enough; do not multiply variables to cover what would be another concept.
6. **Media-domain data stays in the media**, not as a template variable (like `weather.display` in the weather templates). Before changing a template, start from the latest `main`.
7. The `-neo` / `-impact` suffixes are no longer template names: they are values of `style`. Batches already merged stay as they are; the rule applies from now on.

## Verifying a change

```bash
npm run check-versions && npm run test:repo
npx turbo run build test --filter=<package>...      # the package and everything that depends on it
npm run validate-boilerplates                       # when touching boilerplates/ or packages/
```
