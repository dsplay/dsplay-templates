# "World clocks (digital)" template

The media's cities, each at its own time, in digits. No gateway, no network: a `MESSAGE` media whose fields (`city_01`..`city_08`, `hour_format`, `logo_url`) the player hands to the template. The city names are the ones the analog world clocks use (`src/lib/cities.js`).

- **Floor: Android 6** (`Chrome >= 44`). Its WebView has no CSS variables, grid or flex `gap`, so each style's colours are set inline (`LOOK` in `src/styles/<id>/index.js`) and every cell is placed by `src/lib/layout.js`.
- Offsets come from the WebView's own tz database (`toLocaleString` with `timeZone`), so daylight saving needs no update. A zone it cannot resolve shows `--:--`, never a wrong time.
- The terminal's `config.timestamp`, when the player sends it, corrects a device clock that is off.
- A strip (5:1 or wider) is one row; cities that do not fit take turns (`TURN_MS`).
- The logo is the `brand` template variable, else the media's `logo_url`; neither means no logo.
- The screen never stands still: the colon blinks, sun and moon breathe, the time bar runs. The entrance starts from `dsplay-ready` (root `docs/entrance-style.md`).
