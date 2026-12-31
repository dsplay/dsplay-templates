# "Quote of the day" template

DSPLAY templates for the "Quote of the day" media type (answer `quote-of-the-day/1` of the player gateway): the quote of the day, its author when it has one and a time bar.

Four styles, one zip each: Dawn, Paper, Night and Vivid (`src/styles.js`).

```sh
npm start --workspace=templates/quote-of-the-day        # dev server; `-- paper` picks another style
npm test --workspace=templates/quote-of-the-day
npm run zip:all --workspace=templates/quote-of-the-day  # zips/quote-of-the-day-<style>.zip
```
