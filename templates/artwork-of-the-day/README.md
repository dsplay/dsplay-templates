# "Artwork of the day" template

DSPLAY templates for the "Artwork of the day" media type (answer `artwork-of-the-day/1` of the player gateway). A public domain painting of The Metropolitan Museum of Art a day, never cut, with its title, artist, year and medium.

Four styles, one zip each: Gallery, Museum, Night, Paper (`src/styles.js`).

```sh
npm start --workspace=templates/artwork-of-the-day        # dev server; `-- museu` picks another style
npm test --workspace=templates/artwork-of-the-day
npm run zip:all --workspace=templates/artwork-of-the-day  # zips/artwork-of-the-day-<style>.zip
```
