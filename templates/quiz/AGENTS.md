# Quiz template

- **Floor: Android 6** (`Chrome >= 44`), not the 4.4 of the older templates. Android 6's stock WebView still has no CSS variables, grid or flex `gap`.
- The layout is computed from the window in `src/lib/layout.js` (boxes and font sizes), chosen by the screen's proportions. A column narrower than 1:20 is a horizontal strip turned 90 degrees.
- Every style enters in sequence and never stands still: drifting lights, the countdown bar, then the right option lighting up and breathing.
- The entrance starts from `dsplay-ready` (root `docs/entrance-style.md`).
