![DSPLAY - Digital Signage](https://developers.dsplay.tv/assets/images/dsplay-logo.png)

# DSPLAY - Chinese Horoscope Templates

Eight [HTML-based templates](https://developers.dsplay.tv/docs/html-templates) for the [DSPLAY - Digital Signage](https://dsplay.tv/) platform, all for the **Chinese Horoscope** media type: the same eight looks as the [western horoscope](../horoscope), with our own drawings of the twelve animals. Each style is built into its own zip and becomes its own system template in the CMS.

It fetches nothing and holds no key: the player hands the gateway's answer to the template as `media.result`.

## The answer (`chinese-horoscope/1`)

```jsonc
{
  "schema": "chinese-horoscope/1", "period": "daily" /* or "yearly" */, "date": "2027-03-15", "lang": "pt", "generatedAt": "2027-03-15T00:05:00Z",
  "year": { "year": 2027, "animal": "goat", "element": "fire", "from": "2027-02-06", "to": "2028-01-25" }, // the current Chinese year
  "animals": [ // 12: rat ox tiger rabbit dragon snake horse goat monkey rooster dog pig
    {
      "animal": "rat",
      "element": "water",            // fixed: wood fire earth metal water
      "years": [1936, 1948, 1960, 1972, 1984, 1996, 2008, 2020], // birth years, ascending
      "keyword": "Esperteza",        // a short word, in `lang`
      "text": "...",                 // two sentences (daily), three to four, up to ~500 characters (yearly)
      "love": 4, "work": 5, "health": 3, // 1 to 5
      "luckyNumber": 9,              // 1 to 99
      "luckyColor": "blue",          // red orange yellow green teal blue purple pink white gold
      "compatible": "dragon"         // another animal
    }
  ],
  "sources": [{ "text": "...", "url": "https://dsplay.tv", "license": "..." }]
}
```

Every screen says whether the reading is for the day (with the player's date) or for the year (`Chinese horoscope 2027 · Year of the Fire Goat`), and shows the recent birth years, the animal's element, a note that January and February births may belong to the previous animal, and that the text is written by AI for entertainment. Those words are the template's, in the screen's language (`dsplay_config.locale`): English, Portuguese, Spanish, French, German and Italian. The keyword and the text stay in the language of the answer.

An animal with no text or an unknown id is dropped; a missing element or birth years come from the table; a score outside 1 to 5 is clamped; an unknown lucky colour or match is left out. An answer with no usable animal shows one centered message.

## Which animal is shown

One a screen: `animals[iteration % 12]`. **Duo** draws two: pair `iteration % 6`.

## The styles

| Style (CMS name) | Zip |
|---|---|
| Starry Sky | `zips/chinese-horoscope-starry-sky.zip` |
| Duo | `zips/chinese-horoscope-duo.zip` |
| Daylight | `zips/chinese-horoscope-daylight.zip` |
| Golden Age | `zips/chinese-horoscope-golden-age.zip` |
| Candy | `zips/chinese-horoscope-candy.zip` |
| Neon Nights | `zips/chinese-horoscope-neon-nights.zip` |
| Gazette | `zips/chinese-horoscope-gazette.zip` |
| Spectrum | `zips/chinese-horoscope-spectrum.zip` |

The name and description of each (`src/styles.js`) are written next to its zip as `zips/chinese-horoscope-<style>.json`: the zip carries no name or type, so type those in the CMS. Each has a landscape, portrait, square and horizontal and vertical banner layout, drawn on fixed plates scaled to the screen as in the western horoscope.

## Develop and build

Install from the repository root; then, in `templates/chinese-horoscope`:

```sh
npm start -- golden-age   # any style by its id, http://localhost:3000
npm test
npm run zip:all           # lint, then every style: zips/*.zip + *.json
```

On the dev server add `?iteration=7`, `?locale=en` (`es`, `fr`, `de`, `it`) or `?period=yearly` (long texts). `/test-assets/format.html?w=1920&h=1080` shows any screen size.

See [AGENTS.md](AGENTS.md) for the code shared with the western horoscope.
