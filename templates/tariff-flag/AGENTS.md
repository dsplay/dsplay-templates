# "Tariff flag" template

Brazil's electricity tariff flag of the month, from ANEEL's open data through the gateway (`tariff-flag/1`). No AI and nothing to configure.

- **Floor: Android 6** (`Chrome >= 44`), not the 4.4 of the older templates. Android 6's stock WebView still has no CSS variables, grid or flex `gap`, so the flag's colours are set inline (`src/lib/colors.js`).
- The layout is computed from the window in `src/lib/layout.js`, chosen by the screen's proportions. A column narrower than 200 px is a horizontal strip turned on its side.
- Every style enters in sequence and never stands still: the flag waving and glowing, its turning ring, the moving stripes, drifting lights, the beating dot of the month and the time bar.
- The entrance starts from `dsplay-ready` (root `docs/entrance-style.md`).
- The cost is per 100 kWh **before taxes**, and the screen says so.
