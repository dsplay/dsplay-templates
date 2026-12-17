# AGENTS.md

Guidance for AI agents (and humans) working in this repository.

## What this project is

`dsplay-template-twitter`: the X (Twitter) posts template with two styles of the same layout, `neo` (neomorphism) and `impact` (brutalist), picked by the `style` variable (spec `.team/specs/redes-sociais-estilo-unico.md` + the neo and impact specs). A **standalone** React + Vite + Sass project; it is the base for `instagram` and `facebook` (same structure, other glyph/colors). Node 22.22.2+ (see `.nvmrc`).

## Layout

- `src/components/app` picks the skin by `settings.style` and mounts only that one (its DOM and its font list for the Loader). `src/components/neo/*` and `src/components/impact/*` hold the components of each skin; `src/components/icon` is shared.
- Every sass file of a skin is wrapped in its root class (`.style-neo` / `.style-impact`, set on `.app`): no rule of one style applies to the other. `src/style.sass` and `src/styles` are shared (no shadow, no skin rule).
- `src/util/neo/` (`layout.js`, `theme.js`: relief shadows derived from the base) and `src/util/impact/` (`layout.js`, `palette.js`: plate, ink, contrast rule). Shared: `stage.js` (format from the window ratio), `fit.js` (text size by estimate + `-webkit-line-clamp`), `post.js`, `metrics.js`, `date.js`, `media.js`, `logo.js`, `color.js`.
- `src/hooks`: `use-settings` (every variable; computes only the theme of the active style), `use-posts`, `use-images`, `use-crossfade`, `use-logo`, `use-stage`.
- `index.html` paints the color of the style (base or plate) before any script.

## Rules (do not regress)

- Android 6.0 / Chrome 45 final CSS: no `filter`, `backdrop-filter`, `gap`, `grid`, `inset:`, `var(--`, `clamp(`, `aspect-ratio`, `min()/max()`, `clip-path`, `text-shadow`. Soft `box-shadow` only in neo (inline, <= 10 per screen); impact only hard shadows (blur 0, <= 4). `src/sanity.test.js` enforces it per skin on the authored sass and on `build/`.
- Neo draws no hard block and impact no relief; a skin never imports the other's utils.
- Fonts: neo Roboto 400/700, impact Oswald 700 + Roboto 700; all are in the package, the Loader waits only for the faces of the active style.
- No default logo in the networks; name and avatar come only from the media; empty `link` = no QR.
- `browserslist` keeps `Chrome >= 45` / `Android >= 4.4`; `build.minify` stays `'terser'`; the polyfills chunk is lowered to ES5 in `vite.config.js`.
- Entrance = Loader `reveal` mode: only `opacity` animations, from `.dsplay-ready`, with a `prefers-reduced-motion` block.
- Template data only through the `@dsplay/react-template-utils` hooks. New keys in snake_case. Legacy `twitter-basic` keys are not read.
- Dependencies pinned to exact versions (`.npmrc`). Kebab-case file names; each component in its own folder with `index.jsx`; styles in `.sass`.
- Every visible static string goes through `t()` with en/pt/es/it/de/nl in `src/i18n.js`.

## Commands

`npm start` (5211), `npm run linter`, `npm test`, `npm run build`, `npm run zip`.
