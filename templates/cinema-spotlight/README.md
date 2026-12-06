![DSPLAY - Digital Signage](https://developers.dsplay.tv/assets/images/dsplay-logo.png)

# DSPLAY - Cinema spotlight

A [React](https://reactjs.org/) [HTML-based template](https://developers.dsplay.tv/docs/html-templates) for the [DSPLAY - Digital Signage](https://dsplay.tv/) platform, made for the **Films now playing** media (the type is still called Cinema showtimes in the code): the films now playing in a city, the poster, the age rating, the length, the genres and a QR code per film that opens its page to buy a ticket. The header wears the logo of the cinema chain the media is for and, when it is not the chain itself, the logo of the ticket seller.

It fetches nothing and holds no key: DSPLAY's player gateway answers the media with the `cinema-showtimes/2` document, the player hands it to the template as `media.result` and the template draws it. The screen shows one film at a time, large (poster, title, length, genres, synopsis, cast and the QR code), and moves to the next film during the play, each film getting the same time (at least 5 seconds; the least important films are left out when the duration is short); zones, thin horizontal bars and vertical bars have layouts of their own, see AGENTS.md).

> Built with [Vite](https://vitejs.dev/), requires Node.js 22.22.2+, 24.15.0+, or 26+. Only players that speak the gateway protocol play this media type.

## The answer (`cinema-showtimes/2`)

```jsonc
{
  "schema": "cinema-showtimes/2",
  "source": "ingresso",
  "city": { "name": "São Paulo" },
  "chain": { "name": "Cinemark", "logo": "https://…svg", "color": "#DD0000" },   // or null: the cinema chain the media is for
  "ticketSite": { "name": "Ingresso.com", "logo": "https://…svg", "color": "#1f1f1f" },
  "films": [                    // the ones on the most screens first, already cut to the media's "films on the screen"
    {
      "id": "29919", "title": "…",
      "poster": "https://…", "banner": "https://…",   // either may be null
      "genres": ["Ação", "Aventura"], "rating": "16 anos", "ratingColor": "#EC1D25", "durationMin": 159,
      "ticketUrl": "https://…",                       // the QR code
      "synopsis": "…", "cast": ["…"]                  // optional (the first five names are drawn)
    }
  ]
}
```

The logos are white marks meant for a colored plate, so each brand carries the plate's `color`. The ticket seller is drawn only when its name differs from the chain's. A film with no title is dropped, a missing poster leaves a plain panel, and an answer with no film shows "no films showing". The text of the answer is the source's own (Portuguese for Ingresso.com); the template translates only its own words (pt, en, es).

## Develop

```bash
npm install        # once, from the repository root
npm start          # from this folder: http://localhost:5173
```

`public/dsplay-data.js` holds a realistic answer; add `?iteration=1` to the URL to see the next page and `?locale=en` for English. Run `npm run zip` to build `template.zip`, which is uploaded to the CMS as a system, responsive template of the **Films now playing** type.

## Notes for old screens

The browsers on the oldest Android players (Chrome 45 / Android 4.4): no CSS variables, no flex `gap`, no `Intl` (dates are formatted by hand), no CSS grid. The sizes are in `em` against `1vmin`, so the page scales with the screen.
