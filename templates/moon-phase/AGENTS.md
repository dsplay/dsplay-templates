# "Moon phase" template

Today's moon and the next four principal phases, through the gateway (`dsplay.moon-phase/1`). No AI and no external source: the gateway computes it. The answer carries ids, numbers and dates; every word is in `src/i18n.js`.

- **Floor: Android 6** (`Chrome >= 44`). Its WebView has no CSS variables, grid or flex `gap`, so each style's colours are set inline (`LOOK` in `src/styles/<id>/index.js`).
- The layout is computed from the window in `src/lib/layout.js`, chosen by the screen's proportions. A column narrower than 200 px is a horizontal strip turned on its side.
- The lit side depends on the hemisphere (`litPath` in `src/lib/model.js`).
- Every style enters in sequence and never stands still: drifting lights, twinkling stars, the glowing and floating moon, its orbit and the time bar.
- The entrance starts from `dsplay-ready` (root `docs/entrance-style.md`).
