# alerts-impact (M-024)

DSPLAY alert template, **brutalist** (`-impact`): flat plate in the alert color, perforation, striped frame, symbol in ink and
the message on a white block with a thick border and a hard shadow. 

## What the alert says: media fields
The symbol and the message are the media's own fields (the ALERT media form in the DSPLAY app), read with `useMedia()`:

| Field | Notes |
|---|---|
| `icon` | alkaline, biological, chemical, co2, cross, death, electrical, explosion, fire, frost, heat, magnetism, radiation, radio, warning (unknown/empty: `warning`) |
| `alert_message` | trimmed, up to 1000 characters; empty = only the symbol, full screen |

An alert made before these were media fields kept both in the template variables `icon` (selection) and `alert_message` (long text); the template still reads them as a fallback (`src/utils/alert-content.js`).

## Variables (CMS): the look
| Key | Type | Default | Notes |
|---|---|---|---|
| `color_primary` | color | `#FFD600` | plate color; the symbol uses ink `#141414` if contrast >= 7:1, else white if >= 4.5:1 |
| `show_holes` | bool | `true` | perforation layer |
| `animation_enabled` | bool | `true` | `false` = everything static (no entrance, no pulse) |

Not read on purpose (the background is the flat plate): `background_image`, `background_image_portrait`, `background_color`,
`background_overlay_*`, `background_fit`. No logo (safety alert).

## Develop
From the repository root (the dev server builds the shared `@dsplay/*` libraries first):
```bash
npm install
npm start -- --filter=dsplay-template-alerts-impact   # http://localhost:5182/ (strictPort)
npm run zip -- --filter=./templates/alerts-impact      # template.zip, ready for the CMS
```
Inside this folder: `npm test`, `npm run linter`; `CHROME=<chrome-headless-shell> node scripts/check-layout.mjs` (needs the dev server running) measures every format and message; `scripts/shot.sh <name> <w> <h> "<query>"` takes a screenshot into `docs/screenshots/`.
Scenarios by URL: `/?icon=fire&alert_message=Perigo&color_primary=%23D50000&show_holes=false&animation_enabled=false`.
Media fields by URL: `/?media_icon=fire&media_alert_message=Saia+agora` (the media wins over `icon`/`alert_message`; `media_alert_message=` empty = only the symbol).

## Notes
- Oswald **700** (woff2 + woff, SIL OFL, from `@fontsource/oswald` 5.2.5) is embedded; no synthetic bold.
- 1 rem = 10 px on the design screen; `src/hooks/use-rem-scale.js` scales `<html>` (the 5.2.3 lib has no `useRootScale`).
- Animation: the plate fades in once (0.5 s), then the symbol pulses (opacity only); holes, frame, block and shadow never move. Hard shadows have blur 0 (tested in `src/sanity.test.js`).
- Legacy bundle: every `*-legacy` chunk parses as ES5 (tested with `acorn`); `es5Polyfills` in `vite.config.js` lowers the plugin's `polyfills-legacy` (Chrome 44 safe) without touching the browserslist.
- Loading: `Loader reveal` (no loader screen, no entrance: the alert is urgent), per `.team/regra-loading-padrao.md`; fonts listed with weight.
