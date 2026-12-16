---
"@dsplay/react-template-utils": minor
---

`Loader` in `reveal` mode shows the layout as soon as the images are in (class `dsplay-ready`, and `ready` on `LoaderContext`), and the text apart, once the fonts are in (class `dsplay-text-ready`). Until then the text is drawn nearly transparent, so boxes, borders and pictures are on screen at once and a slow font no longer leaves the template empty; it still never shows a fallback font. New `layoutTimeout` (default 1500 ms) caps the wait for the images; `revealTimeout` (4000 ms) now caps the wait for the fonts only. The entrance animations written under `.dsplay-ready` keep working unchanged and now start with the layout.
