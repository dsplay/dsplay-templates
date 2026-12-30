# "Tariff flag" template

DSPLAY templates for the "Electricity tariff flag" media type (answer `tariff-flag/1` of the player gateway): the month's flag, the extra cost per 100 kWh and the last six months.

Four styles, one zip each: Night, Light, Full color and Electricity bill (`src/styles.js`).

```sh
npm start --workspace=templates/tariff-flag        # dev server; `-- bill` picks another style, `?flag=yellow` another flag
npm test --workspace=templates/tariff-flag
npm run zip:all --workspace=templates/tariff-flag  # zips/tariff-flag-<style>.zip
```
