# AGENTS.md

Guidance for AI agents (and humans) working in this repository.

## What this project is

The DSPLAY **Chinese Horoscope** media type's HTML templates: one React app built with Vite that **only displays** `media.result`, the `chinese-horoscope/1` document DSPLAY's player gateway answers, in one of **eight styles** chosen at build time. Each style is its own system template of the CMS type "Chinese Horoscope". See `README.md`.

It is the sibling of `templates/horoscope` (western signs) and works the same way: read that package's `AGENTS.md`, its rules apply here (no network code, plates instead of breakpoints, Android 4.4 limits, bundled fonts, `react-i18next` keys in English).

## Code shared with `templates/horoscope`

`@horoscope` (a Vite alias, `vite.config.js`) is `../horoscope/src`. Imported from there: the plates and text fitting, `Stage`, `FittedText`, `Meter`, `Empty`, the idle motions and mixins, each style's `style.sass`, banner `style.sass` and `fonts.sass` (with the font files), the common translations and the zip packer.

So **a change in `templates/horoscope/src` can change these zips**: run this package's tests and build too (`turbo.json` lists those files as inputs, but `--filter=...[base]` only picks packages whose own files changed). This package is not copy-out standalone.

## Where things are

| To change | Edit |
|---|---|
| What an answer becomes | `src/lib/model.js`, `src/lib/view.js` |
| The twelve drawings (one set for every style, our own) | `src/components/animal/art.js` |
| This template's own words | `src/i18n.js`, `src/lib/labels.js` |
| The banner skeleton (all styles but Duo and Gazette) | `src/components/strip` |
| A style | `src/styles/<id>/`: the JSX is its own, the sass only what differs from the western one |

## Commands

```sh
npm start [-- <style>]
npm run linter
npm test
npm run zip:all
```
