# "Word of the day" template

The word, its pronunciation, class, meaning, example and translation come from the gateway. The template never writes any of them.

- **Floor: Android 6** (`Chrome >= 44`), not the 4.4 of the older templates. Android 6's stock WebView still has no CSS variables, grid or flex `gap`.
- The layout is computed from the window in `src/lib/layout.js` (boxes and font sizes), chosen by the screen's proportions. A column narrower than 200 px is a horizontal strip turned on its side. A strip shows "word = meaning" only.
- The answer has one word per date; the template shows the screen's own date and turns at midnight while on screen.
- Every style enters in sequence and never stands still: the speech balloons swinging and glowing, their turning ring, drifting lights and the time bar.
- The entrance starts from `dsplay-ready` (root `docs/entrance-style.md`).
