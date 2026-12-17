![DSPLAY - Digital Signage](https://developers.dsplay.tv/assets/images/dsplay-logo.png)

# DSPLAY - X

A React [HTML-based template](https://developers.dsplay.tv/docs/html-templates) for the [DSPLAY - Digital Signage](https://dsplay.tv/) **X (Twitter)** media type. Cycles through the user's recent posts, one at a time. Two styles of the **same layout**, chosen by the `style` variable:

- `neo` (default): neomorphism. One smooth base color, an elevated card, a notched media well, chips, a white QR tile.
- `impact`: brutalist. A flat plate (`color_primary`, yellow by default) with white blocks, ink borders and hard shadows, Oswald + Roboto Bold.

Standalone (does not touch `twitter-basic`). Specs: `.team/specs/twitter-neo.md`, `twitter-impact.md`, the two bases and the addendum `redes-sociais-estilo-unico.md`.

## Supported screen formats

Both styles: Landscape 1920x1080 (also 16:9, 4:3, 4K), Portrait 1080x1920, Square 1080x1080, Wide 1920x480, H bar 1920x52 (one line: glyph, @user, text, short date), V bar 200x1920 (glyph, avatar, name, text, metrics). Captures: `docs/screenshots/<style>/<format>-<post>.png` (long, text-only, media-only, five-media) and `docs/states/<style>/` (extra sizes, no posts, no user, 280 chars, video, broken media, logo, background photo, accent colors, neo-only variables with `impact`).

## Media data

`media.result.data.user` (`name`, `username`, `pic`) and `media.result.data.posts[]` (`text`, `created`, `media[].urls`, `link`, `likes`, `shares`). The name and the picture come **only** from the media, never from a variable. A post with no `link` has no QR tile. Time per post = duration / number of posts (at most `postCount`, or `duration / 10 s`).

## Template variables

Labels for the CMS (pt / en / es) are in `docs/variaveis.md`.

| Key | Type | Default | Used by |
|---|---|---|---|
| `style` | `neo` \| `impact` | `neo` | both |
| `color_primary` | color | empty = the default of the style (neo `#1F5FA3`/`#6DB3F2`, impact `#FFD600`) | neo: accent (X glyph, icons, `@user`, hashtags; under 4.5:1 on the base the text color is used); impact: the plate |
| `background_image`, `background_image_portrait` | image | empty | neo: photo behind the card; impact: replaces the plate (not on the bars) |
| `show_user`, `show_qr_code`, `show_date`, `show_metrics`, `show_network_icon` | bool | `true` | both |
| `media_fit` | `contain` \| `cover` | `contain` | both |
| `logo`, `logo_url`, `color_logo_background` | image / text / color | empty | both. The logo tile exists only when the operator sends a logo (upload, then public `http(s)` link, 8 s limit); there is **no default logo** and no `show_logo` |
| `animation_enabled` | bool | `true` | both |
| `theme`, `background_color`, `relief_strength` | | `light`, empty, `normal` | **neo only** (read and ignored in `impact`) |

The legacy keys of `twitter-basic` (`primary_color`, `secondary_color`, `bg_horizontal`, `overlay`, ...) are **not read**: the operator configures the new template again. `color_primary` is empty in `template-variables.json` on purpose: the default depends on the style and is resolved in code.

## Local development

`npm install && npm start` (port 5211). `public/dsplay-data.js` builds the mock media from URL parameters (see the header of the file): `?style=impact`, `?post=3` (one post, no rotation), `?empty=1`, `?user=0`, `?media=0|1|5|video|tall|broken`, `?text=...`, `?locale=en_US`, `?debug=1`, plus any template variable (`theme=dark`, `color_primary=%23D50000`, `logo_url=http://...`, ...).

## Packing (release build)

`npm run zip` builds and writes `template.zip` for the DSPLAY Web Manager. `npm run linter`, `npm test`.

## More

Conventions (kebab-case, sass, hooks, exact versions, legacy WebView invariants): see `AGENTS.md`.
