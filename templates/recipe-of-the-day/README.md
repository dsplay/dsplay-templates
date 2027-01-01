# "Recipe of the day" template

DSPLAY templates for the "Recipe of the day" media type (answer `recipe-of-the-day/1` of the player gateway). A simple recipe a day, with its time, servings, ingredients and steps.

Four styles, one zip each: Tablecloth, Garden, Bistro, Tomato (`src/styles.js`).

```sh
npm start --workspace=templates/recipe-of-the-day        # dev server; `-- horta` picks another style
npm test --workspace=templates/recipe-of-the-day
npm run zip:all --workspace=templates/recipe-of-the-day  # zips/recipe-of-the-day-<style>.zip
```
