# "Productivity tip" template

DSPLAY templates for the "Productivity tip" media type (answer `productivity-tip/1` of the player gateway): one tip, a short sentence that says why and a time bar.

Four styles, one zip each: Focus, Planner, Cloud and Energy (`src/styles.js`).

```sh
npm start --workspace=templates/productivity-tip        # dev server; `-- agenda` picks another style
npm test --workspace=templates/productivity-tip
npm run zip:all --workspace=templates/productivity-tip  # zips/productivity-tip-<style>.zip
```
