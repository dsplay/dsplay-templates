# "Safety tip" template

The tips are written and checked by AI in the gateway; the screen never says they replace the company's safety professional.

- **Floor: Android 6** (`Chrome >= 44`), not the 4.4 of the older templates. Android 6's stock WebView still has no CSS variables, grid or flex `gap`.
- The layout is computed from the window in `src/lib/layout.js` (boxes and font sizes), chosen by the screen's proportions. A column narrower than 200 px is a horizontal strip turned on its side.
- Every style enters in sequence and never stands still: the hard hat swinging and glowing, its turning ring, the moving hazard stripes, drifting lights and the time bar.
- The entrance starts from `dsplay-ready` (root `docs/entrance-style.md`).
