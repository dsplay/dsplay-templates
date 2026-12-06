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

## Layouts (one per shape of screen, chosen by `layoutOf(w, h)`)

| Layout | When (width / height) | What it draws |
|---|---|---|
| `cards` | landscape and square screens | header (chain, title, page, seller), films as poster cards with the QR code; 4 a page on landscape, 2 on square |
| `stack` | portrait, narrower than 4:5 | the films in rows (poster whole at the left, title, length and QR code at the right); 3 a page under 0.65, else 2 |
| `wide` | zones, 2.3:1 to 7:1 (1920x540, 1920x480) | the header a column at the left, each film a card in a row with its QR code under the title; 1 to 3 a page |
| `strip` | thin horizontal bars, 7:1 and thinner (1920x240 to 1920x56) | one line: chain plate, title and city, the films (small poster, rating, title), the seller's logo; no QR code, no meta line, no page number |
| `tall` | vertical bars, 1:4 and thinner (240x1920 to 56x1920) | the chain's plate, a column of posters with the rating, the seller's logo at the bottom; the titles only from 200 px wide |

The poster is always drawn whole (`background-size: contain`), never cropped.

Every change is checked with `npm run size-matrix` (root) at all the reference sizes, see the root `AGENTS.md`.

## Rules

- Kebab-case file names, `.sass` (indented) styles, every component in its own folder with an `index.jsx`, imported by folder (see `boilerplates/react/AGENTS.md`).
- Old Android WebView (Chrome 45): no CSS variables, no flex `gap`, no CSS grid, no `Intl`; sizes in `em` over `1vmin` (in the layouts below `vmin` itself: an `em` inside a larger font compounds). The `browserslist` stays as it is (a sanity test asserts it).
- The package `name` stays `dsplay-template-cinema-showtimes`; versions are exact; never `workspace:*`.
- The answer is the source's text: never rewrite or translate a title or a genre; translate only the template's own words in `src/i18n.js`.
