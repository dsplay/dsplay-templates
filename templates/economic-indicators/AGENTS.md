# "Economic indicators" template

Brazil's Selic, IPCA (month and 12 months) and CDI from the Central Bank, through the gateway (`dsplay.economic-indicators/1`). No AI. The answer carries only what the media ticked: one indicator fills the screen with its 12-month chart, two to four share it as cards.

- **Floor: Android 6** (`Chrome >= 44`). Its WebView has no CSS variables, grid or flex `gap`, so each style's colours are set inline (`LOOK` in `src/styles/<id>/index.js`).
- The layout is computed from the window in `src/lib/layout.js`, chosen by the screen's proportions. A column narrower than 200 px is a horizontal strip turned on its side.
- Every style enters in sequence and never stands still: drifting lights, a light crossing the cards, the beating last point of the line and the time bar.
- The entrance starts from `dsplay-ready` (root `docs/entrance-style.md`).
