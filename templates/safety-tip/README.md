# "Safety tip" template

DSPLAY templates for the "Safety tip" media type (answer `safety-tip/1` of the player gateway): one workplace safety tip, a short sentence that says why and a time bar.

Four styles, one zip each: Alert, Safety sign, Panel and Notice (`src/styles.js`).

```sh
npm start --workspace=templates/safety-tip        # dev server; `-- panel` picks another style
npm test --workspace=templates/safety-tip
npm run zip:all --workspace=templates/safety-tip  # zips/safety-tip-<style>.zip
```
