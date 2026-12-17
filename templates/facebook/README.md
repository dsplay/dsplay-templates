![DSPLAY - Digital Signage](https://developers.dsplay.tv/assets/images/dsplay-logo.png)

# DSPLAY - Facebook

A React [HTML-based template](https://developers.dsplay.tv/docs/html-templates) for the [DSPLAY - Digital Signage](https://dsplay.tv/) **Facebook posts** media type, with two styles chosen by the `style` variable (same layout, other skin):

- **`neo`** (default), neomorphism: one smooth base color, an elevated card, the photo in a notched well, a notched text well, a Facebook seal, an elevated QR tile and metric chips.
- **`impact`**, brutalist: a flat plate of one color, white blocks with a thick ink border and a hard shadow, Oswald titles, the Facebook tile in ink.

New template (the `facebook-posts` of the monorepo is untouched). Specs: `.team/specs/facebook-neo.md`, `facebook-impact.md`, `redes-sociais-neo-base.md`, `redes-sociais-impact-base.md` and the addendum `redes-sociais-estilo-unico.md`.

## Supported screen formats

Same in both styles (`docs/screenshots/neo/` and `docs/screenshots/impact/`, each with text only, media only and five photos):

| Format | Screenshot |
|---|---|
| Landscape 1920x1080 (also 16:9, 4:3, 4K) | `landscape-*.png` |
| Portrait 1080x1920 | `portrait-*.png` |
| Square 1080x1080 | `square-*.png` |
| Wide 1920x480 | `wide-*.png` |
| H bar 1920x52 (flat, no media, no QR) | `h-bar-*.png` |
| V bar 200x1920 (flat, no media, no QR) | `v-bar-*.png` |

Other sizes fall into the layout of the closest ratio (`x1280`, `x1024`, `x768`, `x4k`). States (no posts, accent, logo, ignored neo variables on impact, background photo, dark, no QR): `docs/states/`.

## Media data

`data.user` (`name`, `pic`, optional `username`) and `data.posts[]` (`text`, `created`, `link`, `media[]` with `urls`, `reactions{like,love,wow,haha...}`, `comments`, `shares`). The user's name and picture come only from the account in the media. One post at a time, `duration / posts` each; several photos crossfade every 5 s (up to 5). Reactions are the sum of every key of `reactions`. A post with no `link` draws no QR.

## Template variables

| Key | Type | Default | Style | Description |
|---|---|---|---|---|
| `style` | `neo` \| `impact` | `neo` | both | Style (Neumorphism / Impact) |
| `color_primary` | color | empty = the default of the style | both | Accent color. **neo**: seal, icons, @user, hashtags (`#1F5FA3` light / `#6DB3F2` dark; used as text only with 4.5:1 on the base). **impact**: the color of the background plate (`#FFD600`); the ink and white are chosen to read on it |
| `background_image`, `background_image_portrait` | image | empty | both | **neo**: photo behind the card (the card stays opaque). **impact**: replaces the plate |
| `show_user`, `show_qr_code`, `show_date`, `show_metrics`, `show_network_icon` | bool | `true` | both | Show/hide each block (the neighbor takes the space) |
| `media_fit` | `contain` \| `cover` | `contain` | both | Photo fit |
| `logo`, `logo_url`, `color_logo_background` | image / text / color | empty | both | Company logo: upload, then public `http(s)` link (8 s). **No default logo**: with neither, no logo tile is drawn |
| `animation_enabled` | bool | `true` | both | Crossfade between posts and the entrance fade; `false` swaps dry |
| `theme` | `light` \| `dark` | `light` | neo only | Theme *(estilo Neomorfismo)* |
| `background_color` | color | `#E4E9F0` / `#23272E` | neo only | Base color; the shadows are derived from it *(estilo Neomorfismo)* |
| `relief_strength` | `normal` \| `strong` | `normal` | neo only | Relief strength *(estilo Neomorfismo)* |
| `show_text_panel` | bool | `true` | neo only | Notched text well (landscape and portrait) *(estilo Neomorfismo)* |

With `style=impact` the four neo-only variables are read and ignored. The manifest keeps `color_primary` empty on purpose: the default depends on the style, so it is resolved in code. The CMS does not hide a field by the value of another, so the labels of the neo-only keys carry the suffix "(estilo Neomorfismo)" (to be confirmed with the CMS team). A filled `color_primary` holds when the style changes (a pink accent becomes a pink plate).

The keys of the old facebook-posts (`color_1..4`, `text_bg_*`, `image_fit`, `overlay*`) are **not read**: reconfigure in the CMS. Register these as Template Vars (same name and type) when configuring the template in the DSPLAY CMS.

## Local development

`npm install && npm start` (port 5215). `public/dsplay-data.js` builds the mock media from URL parameters: `?style=neo|impact`, `case=long|short|medium|textonly|mediaonly|multi|video|noavatar|nouser|empty|nometrics|one|two|big`, `posts=N`, `duration=ms`, `locale=en_US`, plus any template variable (`color_primary=D50000`, `theme=dark`, `logo=...`, ...). The layout follows the window size.

## For developers

- `src/components/app` picks the skin (`src/skins/neo` or `src/skins/impact`) from `style`; only that skin's components are mounted. Shared: `deck` (rotation and crossfade), `icons`, hooks, and the post/text/date/stage utils.
- Each skin has its `layout.js` (geometry of every format, rem of the design screen), its components and a `style.sass` that loads them **under the root class** `.style-neo` / `.style-impact`: no rule of one skin applies to the other. Neo draws its relief by `theme.js` (inline shadows); impact only has hard shadows (blur 0) and `ink.js`.
- Fonts: `fonts.sass` has the three faces (Roboto 400, Roboto 700, Oswald 700); each skin lists the ones it uses in `Loader fonts`, so neo never asks for Oswald and impact never for Roboto 400.
- Text: names use `FittedText` of `@dsplay/react-template-utils`; the post text is fitted by `src/util/clamp.js` (box area, no DOM measuring) with `-webkit-line-clamp` as a safety net.
- Translations: `src/i18n.js`. Entrance: `Loader reveal`; the blocks fade in from `.dsplay-ready` (`src/style.sass`, off under reduced motion).

## Packing

`npm run zip` builds and zips the output to `template.zip`.
