# "On this day" template

DSPLAY templates for the "On this day" media type (answer `on-this-day/1` of the player gateway). Up to three facts of the date, taken from Wikipedia, each with its year, and the credit of the source.

Four styles, one zip each: Almanac, Archive, Newspaper, Milestones (`src/styles.js`).

```sh
npm start --workspace=templates/on-this-day        # dev server; `-- arquivo` picks another style
npm test --workspace=templates/on-this-day
npm run zip:all --workspace=templates/on-this-day  # zips/on-this-day-<style>.zip
```
