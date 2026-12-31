# "Word of the day" template

DSPLAY templates for the "Word of the day" media type (answer `word-of-the-day/1` of the player gateway): the word of the day with its meaning and an example, and a time bar.

Four styles, one zip each: Dictionary, Chalkboard, Blue and Sunny (`src/styles.js`).

```sh
npm start --workspace=templates/word-of-the-day        # dev server; `-- blue` picks another style
npm test --workspace=templates/word-of-the-day
npm run zip:all --workspace=templates/word-of-the-day  # zips/word-of-the-day-<style>.zip
```
