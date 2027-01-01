# "Space photo of the day" template

DSPLAY templates for the "Space photo of the day" media type (answer `space-photo-of-the-day/1` of the player gateway). A photo of the NASA Image Library a day, with its title, a short explanation and its credit.

Four styles, one zip each: Cosmos, Observatory, Orbit, Light (`src/styles.js`).

```sh
npm start --workspace=templates/space-photo-of-the-day        # dev server; `-- observatorio` picks another style
npm test --workspace=templates/space-photo-of-the-day
npm run zip:all --workspace=templates/space-photo-of-the-day  # zips/space-photo-of-the-day-<style>.zip
```
