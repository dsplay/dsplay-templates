# "Space photo of the day" template

The photos come from the gateway (NASA Image Library): the credit stays on screen in every size, and NASA's logo is never used.

- The image is a resource of the gateway's answer: on a device its address is a local file. The template draws the caption even before (or without) the image.
- **Floor: Android 6** (`Chrome >= 44`), not the 4.4 of the older templates. Android 6's stock WebView still has no CSS variables, grid, `object-fit` on every build, or flex `gap`.
- The layout is computed from the window and the style's arrangement in `src/lib/layout.js`. A column narrower than 200 px is a horizontal strip turned on its side.
- Every style enters in sequence and never stands still. The entrance and the timers start from `dsplay-ready` (root `docs/entrance-style.md`).
