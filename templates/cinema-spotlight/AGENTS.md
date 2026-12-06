# AGENTS.md

Guidance for AI agents (and humans) working in this repository.

## What this project is

The DSPLAY **Cinema spotlight** template (the same answer as `templates/cinema-showtimes`, one film at a time instead of a grid): a React app (Vite) that draws the `cinema-showtimes/2` answer of the player gateway (`media.result`): the films now playing in a city, each with a QR code to its ticket page, and the logos of the cinema chain and the ticket seller. The data contract is in `README.md` and in the API (`apps/api/src/player-gateway/providers/cinema-showtimes/model.ts` in dsplay-web-apps); change them together.

## Structure

```
src/lib/model.js          <-- reads the answer defensively, plans the spotlight (one film a page, equal time each)
src/components/app        <-- Loader, language, the screen-format class
src/components/main       <-- the frame: backdrop, header, and the film on screen (changes on a timer inside one play)
src/components/spotlight  <-- one film: poster, title, chips, synopsis, cast, the QR code
src/components/empty      <-- the "no films" message
public/dsplay-data.js     <-- a realistic answer for the dev server
```

One play shows several films in turn: `planSpotlight` gives each the same slot (the media's duration minus the assembly time, split evenly) and drops the least important films when a slot would be under 5 s.

## Layouts (one per shape of screen, chosen by `layoutOf(w, h)`)

| Layout | When (width / height) | What it draws |
|---|---|---|
| `cards` | landscape and square screens | header, the poster whole at the left, title, chips, synopsis, cast and the QR code at the right |
| `stack` | portrait, narrower than 4:5 | the poster on top, title, chips and QR code below (no synopsis, no cast) |
| `wide` | zones, 2.3:1 to 7:1 | the header a column at the left, poster, title, QR code at the right edge |
| `strip` | thin horizontal bars, 7:1 and thinner | one line: poster, title, length; no QR code |
| `tall` | vertical bars, 1:4 and thinner | the poster whole with its rating and the title |

`synopsis` and `cast` are optional in the answer: when the source has none the lines are not drawn.

The poster is always drawn whole (`background-size: contain`), never cropped.

Every change is checked with `npm run size-matrix` (root) at all the reference sizes, see the root `AGENTS.md`.

## Rules

- Kebab-case file names, `.sass` (indented) styles, every component in its own folder with an `index.jsx`, imported by folder (see `boilerplates/react/AGENTS.md`).
- Old Android WebView (Chrome 45): no CSS variables, no flex `gap`, no CSS grid, no `Intl`; sizes in `em` over `1vmin` (in the layouts below `vmin` itself: an `em` inside a larger font compounds). The `browserslist` stays as it is (a sanity test asserts it).
- The package `name` stays `dsplay-template-cinema-spotlight`; versions are exact; never `workspace:*`.
- The answer is the source's text: never rewrite or translate a title or a genre; translate only the template's own words in `src/i18n.js`.
