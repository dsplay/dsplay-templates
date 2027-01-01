# "Year progress" template

The day of the year, the days left, how much of the year has passed and, when asked, the month, quarter and week. No gateway, no network: a `MESSAGE` media whose fields (`show_month`, `show_quarter`, `show_week`) the player hands to the template. A missing switch is on.

- **Floor: Android 6** (`Chrome >= 44`). Its WebView has no CSS variables, grid or flex `gap`, so each style's colours are set inline (`LOOK` in `src/styles/<id>/index.js`) and every box is placed by `src/lib/layout.js`.
- Everything is computed by the screen's own calendar (`src/lib/model.js`) and follows the clock while the media is on screen. A percentage only reaches 100 when the period is over.
- `LOOK.main` picks how the year is drawn: `ring`, `dots` (one per day), `band` (a bar) or `cells` (a meter).
- A strip (5:1 or wider) is one line: the year, its bar, the percentage and, from 8:1, the days left.
- The screen never stands still: the fill breathes, today's dot beats, the time bar runs. The entrance starts from `dsplay-ready` (root `docs/entrance-style.md`).
