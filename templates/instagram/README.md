![DSPLAY - Digital Signage](https://developers.dsplay.tv/assets/images/dsplay-logo.png)

# DSPLAY - Instagram

A React [HTML-based template](https://developers.dsplay.tv/docs/html-templates) for the [DSPLAY - Digital Signage](https://dsplay.tv/) **Instagram** media type. One template, two styles chosen by the `style` variable: **`neo`** (neomorphic: one smooth base color, soft relief, rounded corners; the default) and **`impact`** (brutalist: flat plate, thick ink borders, hard shadows, Oswald). The layout (zones and formats) is the same.

## Features

- `style` = `neo` (default) or `impact`.
- `display_mode` = `post` (default): the full post (photo, caption, user, QR, date, likes and comments).
- `display_mode` = `image_only`: the photo fills the screen and the user sits in a small chip. Posts without media are skipped. The H and V bars have no `image_only` variant (they show the post).
- Several photos of a post cross-fade (800 ms, one every 5 s, up to 5); a video shows its thumbnail with a play triangle (no playback).
- A long caption shows its beginning with an ellipsis; **hashtags that close the caption are dropped, whole, before anything is cut**. Links show only the domain.
- The text is always on an opaque surface, so its contrast does not depend on the photo or the background image.
- **No default logo**: a logo is drawn only when the operator sends one. The user's name and photo come only from the media (the account), never from a variable. A post with no link has no QR.

## Supported screen formats

Screenshots of every style × format × post type (text only, media only, five photos) are in `docs/screenshots/<style>-<format>-<type>.png` (`land`, `port`, `sq`, `wide`, `h`, `v`; `text`, `media`, `five`). `image_only`: `docs/screenshots/<style>-image-only-*.png`. Extra sizes (4:3, 16:9, 4K, tall tablet): `<style>-extra-*.png`. States (colors, no link, no logo, background image, no posts, dark, other-style variables ignored): `docs/states/`. Android 6 (Chrome 44) validation: `docs/android6/`.

| Format | Layout |
|---|---|
| Landscape 1920x1080 (also 16:9, 4:3, 4K) | photo well + user, caption, footer |
| Portrait 1080x1920 | stacked |
| Square 1080x1080 | stacked, compact |
| Wide 1920x480 | one row |
| H bar 1920x52 | one line: glyph, @user, text, short date (no QR) |
| V bar 200x1920 | column: glyph, avatar, name, text, metrics |

## Media data

`media.result.data.user` (`name`, `username`, `pic`) and `media.result.data.posts[]` (`text`, `created`, `media[]` with `type` and `urls.md`, `link`, `likes`, `comments`).

## Template variables

| Key | Type | Default | Applies to | Description |
|---|---|---|---|---|
| `style` | `neo` \| `impact` | `neo` | both | Estilo / Style / Estilo: Neomorfismo / Neumorphism · Impacto (brutalista) / Impact (brutalist) |
| `display_mode` | `post` \| `image_only` | `post` | both | Modo de exibição / Display mode |
| `color_primary` | color | empty = default of the style (neo: `#B3205F` light / `#FF7AA8` dark; impact: Instagram orange `#FF9500`) | both | Cor de destaque / Accent color. **In `impact` it is the color of the plate.** In `neo` it is the accent; below 4.5:1 on the base it is dropped for text |
| `background_image`, `background_image_portrait` | image | empty | both | Imagem de fundo. In `impact` it replaces the plate (not in the H and V bars); in `neo` it shows behind the card |
| `theme` | `light` \| `dark` | `light` | **neo only** | Tema (estilo Neomorfismo) |
| `background_color` | color | `#E4E9F0` / `#23272E` | **neo only** | Cor da base (estilo Neomorfismo) |
| `relief_strength` | `normal` \| `strong` | `normal` | **neo only** | Intensidade do relevo (estilo Neomorfismo) |
| `show_user`, `show_qr_code`, `show_date`, `show_metrics`, `show_network_icon` | bool | `true` | both | Mostrar usuário / QR code / data / curtidas e comentários / ícone da rede |
| `media_fit` | `cover` \| `contain` | `cover` | both | Ajuste da mídia |
| `logo`, `logo_url`, `color_logo_background` | image / text / color | empty / empty / white | both | Company logo: upload, then public `http(s)` link (8 s limit). Nothing is drawn without it. |
| `animation_enabled` | bool | `true` | both | Fade of the blocks and cross-fade between posts |

The `neo`-only variables are read and ignored when `style=impact` (no error, no visual effect). `show_logo`, `profile_picture` and `user_screen_name` no longer exist. The keys of `instagram-basic` / `instagram-image-only` are not read; the operator configures again. The CMS cannot hide a field by the value of another: the three neo-only labels carry the suffix "(estilo Neomorfismo)" (to be confirmed by Paulo).

In `image_only` the variables `show_qr_code`, `show_date`, `show_metrics`, `show_network_icon` and `logo*` have no effect; `show_user=false` hides the user chip.

## Local development

`npm install && npm start` (port 5213). `?style=neo|impact` picks the style. `public/dsplay-data.js` builds the mock media from URL parameters (local SVG photos in `public/test-assets`, works offline): `?only=2`, `n=1..6`, `text=short|medium|long|280|hashtags|none`, `media=none|1|5|video|wide`, `logo=1`, `pic=1` (proves the variables are ignored), `nolink=1`, `empty=1`, `bg=1`, `display_mode=image_only`, `color_primary=%23D50000`, `theme=dark`... see the header of the file.

## For developers

- Both styles share logic and structure: `src/hooks`, `src/util` (stage, post, text, fit, date, logo, color), `src/components/*/index.jsx`. Where the look differs, a component has `neo.jsx` + `impact.jsx` (and `neo.sass` + `impact.sass`) and its `index.jsx` picks one by `style`. Only the active skin is mounted.
- Geometry per format (rem of the design screen): `src/util/layout-neo.js`, `src/util/layout-impact.js`; formats and scale: `src/util/stage.js`.
- Colors: neo `src/util/theme.js`; impact `src/util/plate.js`.
- Variables are read only in `src/hooks/use-settings.js`.
- Translations: `src/i18n.js`. Loading: `Loader reveal`; the faces it waits for depend on the style (neo: Roboto 400/700; impact: Oswald 700 and Roboto 700).

## Packing

`npm run zip` builds and zips the output to `template.zip` (the three font faces ship in it; the player only downloads the ones the style uses).
