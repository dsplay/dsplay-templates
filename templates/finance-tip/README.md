# "Money tips" template

DSPLAY templates for the "Money tips" media type (answer `finance-tip/1` of the player gateway): one tip, a short sentence that says why and a time bar.

Four styles, one zip each: Vault, Mint, Paper and Orange (`src/styles.js`).

```sh
npm start --workspace=templates/finance-tip        # dev server; `-- mint` picks another style
npm test --workspace=templates/finance-tip
npm run zip:all --workspace=templates/finance-tip  # zips/finance-tip-<style>.zip
```
