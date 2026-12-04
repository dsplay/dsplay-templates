![DSPLAY - Digital Signage](https://developers.dsplay.tv/assets/images/dsplay-logo.png)

# DSPLAY - Cinema Showtimes

A [React](https://reactjs.org/) [HTML-based template](https://developers.dsplay.tv/docs/html-templates) for the [DSPLAY - Digital Signage](https://dsplay.tv/) platform, made for the **Cinema showtimes** media: the films a cinema shows today with the session times still to come, the poster, the age rating, and a QR code per film that opens its page to buy a ticket.

It fetches nothing and holds no key: DSPLAY's player gateway answers the media with the `cinema-showtimes/1` document, the player hands it to the template as `media.result` and the template draws it. Each play of the media turns the page (3 films a page on a landscape screen, 2 on the others).

> Built with [Vite](https://vitejs.dev/), requires Node.js 22.22.2+, 24.15.0+, or 26+. Only players that speak the gateway protocol play this media type.

## The answer (`cinema-showtimes/1`)

```jsonc
{
  "schema": "cinema-showtimes/1",
  "source": "ingresso",
  "theater": { "name": "Cinema Belas Artes", "city": "São Paulo" },
  "day": "2026-12-04",          // the first day with a session still to come
  "isToday": true,              // false when today is over and the list is tomorrow's
  "films": [                    // the busiest first, already cut to the media's "films on the screen"
    {
      "id": "29919", "title": "…", "originalTitle": "…" /* or null */,
      "poster": "https://…", "banner": "https://…",   // either may be null
      "genres": ["Ação", "Aventura"], "rating": "16 anos", "ratingColor": "#EC1D25", "durationMin": 159,
      "ticketUrl": "https://…",                       // the QR code
      "sessions": [{ "time": "17:20", "tags": ["Dolby Atmos", "Dublado"], "room": "Sala 4" }]
    }
  ]
}
```

A film with no title or no session is dropped, a missing poster leaves a plain panel, and an answer with no film shows "no sessions left today". The text of the answer is the source's own (Portuguese for Ingresso.com); the template translates only its own words (pt, en, es).

## Develop

```bash
npm install        # once, from the repository root
npm start          # from this folder: http://localhost:5173
```

`public/dsplay-data.js` holds a realistic answer; add `?iteration=1` to the URL to see the next page and `?locale=en` for English. Run `npm run zip` to build `template.zip`, which is uploaded to the CMS as a system, responsive template of the **Cinema showtimes** type.

## Notes for old screens

The browsers on the oldest Android players (Chrome 45 / Android 4.4): no CSS variables, no flex `gap`, no `Intl` (dates are formatted by hand), no CSS grid. The sizes are in `em` against `1vmin`, so the page scales with the screen.
