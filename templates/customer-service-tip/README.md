# "Customer service tip" template

DSPLAY templates for the "Customer service tip" media type (answer `customer-service-tip/1` of the player gateway): one tip, a short sentence that says why and a time bar.

Four styles, one zip each: Sunny, Cream, Turquoise and Wine (`src/styles.js`).

```sh
npm start --workspace=templates/customer-service-tip        # dev server; `-- creme` picks another style
npm test --workspace=templates/customer-service-tip
npm run zip:all --workspace=templates/customer-service-tip  # zips/customer-service-tip-<style>.zip
```
