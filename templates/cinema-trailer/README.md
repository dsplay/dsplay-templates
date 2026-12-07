![DSPLAY - Digital Signage](https://developers.dsplay.tv/assets/images/dsplay-logo.png)

# DSPLAY - Cinema trailer

A [React](https://reactjs.org/) [HTML-based template](https://developers.dsplay.tv/docs/html-templates) for the [DSPLAY - Digital Signage](https://dsplay.tv/) platform, made for the **Films now playing** media (the type is still called Cinema showtimes in the code): the films now playing in a city, the poster, the age rating, the length, the genres and a QR code per film that opens its page to buy a ticket. The header wears the logo of the cinema chain the media is for and, when it is not the chain itself, the logo of the ticket seller.

It fetches nothing and holds no key: DSPLAY's player gateway answers the media with the `cinema-showtimes/2` document, the player hands it to the template as `media.result` and the template draws it. Each film that has a **YouTube trailer** in the answer can be played: one play shows the trailer of the next such film (`media.iteration` counts the plays), muted and without controls, filling the region, with the film's name, age rating, length and a QR code to its tickets at the bottom (thin and vertical regions draw the video alone). The play **ends when the video ends** (`DSPLAY.complete()`): the media's duration is only the longest it may take, so set it above the longest trailer (3 minutes covers most). A film with no trailer, or a trailer that cannot play (removed, embedding off, no network, not started in 15 s), becomes the film's poster page for 15 seconds and the media ends.

> Built with [Vite](https://vitejs.dev/), requires Node.js 22.22.2+, 24.15.0+, or 26+. Only players that speak the gateway protocol play this media type. The player needs internet access to YouTube (`www.youtube.com`) while it plays; YouTube may show an ad before a trailer, which this template cannot skip.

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
      "synopsis": "…", "cast": ["…"],                 // optional, drawn by the spotlight template
      "trailer": { "provider": "youtube", "id": "c6pRE7JfJkY" }   // optional: the video id; today only Ingresso.com has it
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

`public/dsplay-data.js` holds a realistic answer; add `?iteration=1` to the URL to see the next film and `?locale=en` for English. Run `npm run zip` to build `template.zip`, which is uploaded to the CMS as a system, responsive template of the **Films now playing** type.

## Notes for old screens

The browsers on the oldest Android players (Chrome 45 / Android 4.4): no CSS variables, no flex `gap`, no `Intl` (dates are formatted by hand), no CSS grid. The sizes are in `em` against `1vmin`, so the page scales with the screen.
