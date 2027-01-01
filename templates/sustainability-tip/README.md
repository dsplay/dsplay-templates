# "Sustainability tip" template

DSPLAY templates for the "Sustainability tip" media type (answer `sustainability-tip/1` of the player gateway): one tip, a short sentence that says why and a time bar.

Four styles, one zip each: Leaf, Sprout, Ocean and Earth (`src/styles.js`).

```sh
npm start --workspace=templates/sustainability-tip        # dev server; `-- broto` picks another style
npm test --workspace=templates/sustainability-tip
npm run zip:all --workspace=templates/sustainability-tip  # zips/sustainability-tip-<style>.zip
```
