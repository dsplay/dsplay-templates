# "Recipe of the day" template

The recipe comes from the gateway. The template never writes any of it. A narrow column shows the ingredients and then the method; a strip says name, time and ingredients. The template shows the screen's own date and turns at midnight while on screen.

- **Floor: Android 6** (`Chrome >= 44`), not the 4.4 of the older templates. Android 6's stock WebView still has no CSS variables, grid or flex `gap`.
- The layout is computed from the window in `src/lib/layout.js` (boxes and font sizes), chosen by the screen's proportions. A column narrower than 200 px is a horizontal strip turned on its side.
- Every style enters in sequence and never stands still: the floating icon, drifting lights and the time bar. What changes while on screen is timed in CSS (`Phase` in `components/board/block.jsx`).
- The entrance and the timers start from `dsplay-ready` (root `docs/entrance-style.md`).
