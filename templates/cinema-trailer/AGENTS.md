# AGENTS.md

Guidance for AI agents (and humans) working in this repository.

## What this project is

The DSPLAY **Cinema trailer** template (the same answer as `templates/cinema-showtimes`, but the film's YouTube trailer instead of its poster): a React app (Vite) that plays the trailer of one film of the `cinema-showtimes/2` answer of the player gateway (`media.result`) and ends the media when the video ends. The data contract is in `README.md` and in the API (`apps/api/src/player-gateway/providers/cinema-showtimes/model.ts` in dsplay-web-apps); change them together.

## Structure

```
src/lib/model.js          <-- reads the answer defensively, picks the film of a play (`pickFilm`), the timeouts
src/components/app        <-- Loader, language, the screen-format class
src/components/main       <-- the video page (trailer + lower third) and the poster page (the fallback)
src/components/trailer    <-- the YouTube IFrame API player: muted, no controls, callbacks for state, length, end and error
src/components/spotlight  <-- one film's poster page, used by the fallback
src/components/empty      <-- the "no films" message
public/dsplay-data.js     <-- a realistic answer for the dev server
```

One play shows one film: the next one that has a trailer (`media.iteration` modulo the films with a trailer). The play ends through `window.DSPLAY.complete()` when the video ends, so the media's duration is only the upper limit; the poster page (no trailer, an error, or a video that has not started in `STARTUP_MS`) ends the media after `FALLBACK_MS`. Never let a play wait for the whole duration on a broken trailer. Verified on a real Android 14 box (SEI Robotics, app 4.6.2): the embed plays, `getDuration()` answers and `complete()` ends the media at the video's length; the oldest Android builds were not checked for `complete()`.

## Layouts (chosen by `layoutOf(w, h)`)

The video fills the region in every layout (YouTube letterboxes it inside the frame); what changes is the lower third over it (kicker, title, rating, length, genres, QR code):

| Layout | When (width / height) | Video page |
|---|---|---|
| `cards`, `wide` | landscape, square, and zones down to 2.3:1 | lower third: text at the left, QR code at the right |
| `stack` | portrait, narrower than 4:5 | lower third: text, the QR code below it |
| `strip`, `tall` | thin horizontal bars (7:1 and thinner), vertical bars (1:4 and thinner) | the video alone |

The poster page (fallback) uses the spotlight's layouts, see `templates/cinema-spotlight/AGENTS.md`.

Every change is checked with `npm run size-matrix` (root) at all the reference sizes, see the root `AGENTS.md`.

## Rules

- Kebab-case file names, `.sass` (indented) styles, every component in its own folder with an `index.jsx`, imported by folder (see `boilerplates/react/AGENTS.md`).
- Old Android WebView (Chrome 45): no CSS variables, no flex `gap`, no CSS grid, no `Intl`; sizes in `em` over `1vmin` (in the layouts below `vmin` itself: an `em` inside a larger font compounds). The `browserslist` stays as it is (a sanity test asserts it).
- The package `name` stays `dsplay-template-cinema-trailer`; versions are exact; never `workspace:*`.
- The answer is the source's text: never rewrite or translate a title or a genre; translate only the template's own words in `src/i18n.js`.
