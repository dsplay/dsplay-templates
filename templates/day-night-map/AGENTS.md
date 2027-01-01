# "Day and night map" template

A world map with the night side shaded as it is now, the sun overhead and up to eight cities with their times. No gateway, no network: a `MESSAGE` media whose fields (`city_01`..`city_08`, `hour_format`) the player hands to the template. No city at all is valid: the map alone.

- **Floor: Android 6** (`Chrome >= 44`). Its WebView has no CSS variables, grid or flex `gap`, so each style's colours are set inline (`LOOK` in `src/styles/<id>/index.js`) and every box is placed by `src/lib/layout.js`.
- The land is one precomputed SVG path (`src/lib/land.js`, Natural Earth, public domain). The night is computed from the sun's position (`src/lib/sun.js`) and drawn again each minute.
- City names and time zones are the ones the world clocks use (`src/lib/cities.js`), which also has each city's place on the map. `Local` has a card and no dot.
- A strip (5:1 or wider) is a small map and one row of cities; the ones that do not fit take turns (`TURN_MS`).
- The screen never stands still: the dots and the sun breathe, the time bar runs. The entrance starts from `dsplay-ready` (root `docs/entrance-style.md`).
