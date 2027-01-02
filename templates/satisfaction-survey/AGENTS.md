# AGENTS.md

Guidance for AI agents (and humans) working in this template.

## What this project is

The DSPLAY **Satisfaction survey** template (`Survey` type): a QR code a visitor scans to answer a short survey on the phone. The data is the media's (`SATISFACTION_SURVEY`, `apps/api` in `dsplay-web-apps`, `player-gateway/providers/survey`): the link, title, text, language, whether it is open, the company's three colours, logo and photo.

- A player that speaks to the gateway gets it as `media.result` (a link signed for its own screen); the others get `media.surveyUrl`, `media.surveyTitle`, `media.surveyText`, `media.surveyLang`, `media.surveyBackground`, `media.surveyTextColor`, `media.surveyAccent`, `media.surveyLogo`, `media.surveyPhoto`. Keep both in step with `dsplay-web-apps`.
- There are no template variables: the look belongs to the media, so the screen and the phone page match.
- Logo and photo arrive as `data:` URLs (they work offline); anything else is ignored.

## Rules

- One design, rearranged by the shape of the region (`src/lib/survey.js`: `layoutOf`, `sizesOf`); the text shrinks until it fits.
- Legacy WebView: `Chrome >= 45`, `Android >= 4.4`. No CSS variables, flex `gap`, `inset` or `min()`.
- The template's own words are in six languages in `src/lib/survey.js`.

## Commands

`npm start`, `npm test`, `npm run linter`, `npm run zip`.
