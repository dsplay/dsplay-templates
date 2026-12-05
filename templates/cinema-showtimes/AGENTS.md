# AGENTS.md

Guidance for AI agents (and humans) working in this repository.

## What this project is

The DSPLAY **Cinema Showtimes** template: a React app (Vite) that draws the `cinema-showtimes/2` answer of the player gateway (`media.result`): the films now playing in a city, each with a QR code to its ticket page, and the logos of the cinema chain and the ticket seller. The data contract is in `README.md` and in the API (`apps/api/src/player-gateway/providers/cinema-showtimes/model.ts` in dsplay-web-apps); change them together.

## Structure

```
src/lib/model.js          <-- reads the answer defensively, pages the films, formats dates without Intl
src/components/app        <-- Loader, language, the screen-format class
src/components/main       <-- one page: header and the films of the page (`iteration % pages`)
src/components/film       <-- a card: poster, title, the QR code
src/components/empty      <-- the "no films" message
public/dsplay-data.js     <-- a realistic answer for the dev server
```

## Rules

- Kebab-case file names, `.sass` (indented) styles, every component in its own folder with an `index.jsx`, imported by folder (see `boilerplates/react/AGENTS.md`).
- Old Android WebView (Chrome 45): no CSS variables, no flex `gap`, no CSS grid, no `Intl`; sizes in `em` over `1vmin`. The `browserslist` stays as it is (a sanity test asserts it).
- The package `name` stays `dsplay-template-cinema-showtimes`; versions are exact; never `workspace:*`.
- The answer is the source's text: never rewrite or translate a title or a genre; translate only the template's own words in `src/i18n.js`.
