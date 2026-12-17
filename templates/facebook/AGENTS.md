# AGENTS.md

Guidance for AI agents (and humans) working in this repository.

## What this project is

`dsplay-template-facebook`: the Facebook posts template with two styles chosen by the `style` variable (`neo` neomorphic, default; `impact` brutalist). Specs `.team/specs/facebook-neo.md`, `facebook-impact.md`, the two `redes-sociais-*-base.md` and the addendum `redes-sociais-estilo-unico.md` (it wins where they conflict). A **standalone** React + Vite + Sass project. Node 22.22.2+.

## Layout

- `src/components/app`: reads `style`, picks `src/skins/<style>` and mounts only that skin. `deck` (rotation, 800 ms crossfade) and `icons` are shared.
- `src/skins/neo`, `src/skins/impact`: `layout.js` (boxes of every format), `components/*`, `style.sass`, and `theme.js` (neo, relief shadows derived from the base) or `ink.js` (impact, plate + readable ink). A skin's `style.sass` loads its components **under** `.style-neo` / `.style-impact`.
- `src/util`: `post.js`, `clamp.js` + `fit.js` (text fitting by estimate), `date.js`, `stage.js`, `logo.js`, `color.js`. `src/hooks`: `use-settings` (every variable; neo-only ones are ignored by impact), `use-logo`, `use-stage`.

## Rules (do not regress)

- Android 6.0 / Chrome 45 final CSS: no `filter`, `backdrop-filter`, `gap`, `grid`, `inset:`, `var(--`, `clamp(`, `aspect-ratio`, `min()/max()`, `clip-path`, `text-shadow`, `text-stroke`. neo allows soft `box-shadow` (inline, <= 10 per screen); impact only hard ones (blur 0). `src/sanity.test.js` enforces it on the sass and on `build/`.
- A rule of one skin never applies to the other: every skin selector under its root class; no neo shadow in impact, no hard shadow in neo; no inline relief from JS in impact.
- Fonts: neo = Roboto 400 + 700; impact = Oswald 700 + Roboto 700 (set in the skin's `fonts` for the Loader). No logo is drawn unless the operator sends one: no default, no DSPLAY mark.
- `color_primary` empty = the default of the style (in code; the manifest has no default). The name and picture of the user come only from `media.result.data.user`; a post with no link draws no QR.
- `browserslist` keeps `Chrome >= 45` / `Android >= 4.4`; `build.minify` stays `'terser'`; the polyfills chunk is lowered to ES5 in `vite.config.js`.
- Entrance = Loader `reveal`: only `opacity` animations, from `.dsplay-ready`, with a `prefers-reduced-motion` block. Template data only through `@dsplay/react-template-utils`; new keys in snake_case; legacy `facebook-posts` keys are not read.
- Exact dependency versions; kebab-case file names, one folder per component with `index.jsx`; styles in `.sass`; every visible string through `t()` (en, pt, es, it, de, nl).

## Commands

`npm start` (5215), `npm run linter`, `npm test`, `npm run build`, `npm run zip`.
