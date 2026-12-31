# "Sunrise and sunset" template

Today's sunrise, sunset and daylight, through the gateway (`dsplay.sunrise-sunset/1`). No AI and no external source: the gateway computes it. The answer carries times, dates and the place name; every word is in `src/i18n.js`.

- **Floor: Android 6** (`Chrome >= 44`). Its WebView has no CSS variables, grid or flex `gap`, so each style's colours are set inline (`LOOK` in `src/styles/<id>/index.js`).
- The layout is computed from the window in `src/lib/layout.js`, chosen by the screen's proportions. A column narrower than 200 px is a horizontal strip turned on its side.
- The screen moves the sun itself (`momentAt` in `src/lib/model.js`): the answer brings several days, so it stays right offline. Times are shown as the gateway wrote them, on the place's own clock.
- The sun pulses in elements of its own, over the arc's drawing: old WebViews do not animate transforms inside an SVG.
- A media can stay on screen for hours: the sun and the time beside it (`clockAt`, also on the place's clock) follow every change of minute (`src/lib/use-now.js`).
- Every style is bright, enters in sequence and never stands still: turning rays, drifting lights, sparkles and the time bar.
- The entrance starts from `dsplay-ready` (root `docs/entrance-style.md`).
