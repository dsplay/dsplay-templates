# "Health and well-being" template

DSPLAY templates for the "Health and well-being" media type (answer `health-tip/1` of the player gateway): one tip, a short sentence that says why and a time bar.

Four styles, one zip each: Fresh, Sky, Peach and Energy (`src/styles.js`).

```sh
npm start --workspace=templates/health-tip        # dev server; `-- sky` picks another style
npm test --workspace=templates/health-tip
npm run zip:all --workspace=templates/health-tip  # zips/health-tip-<style>.zip
```
