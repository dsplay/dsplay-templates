# "Riddle" template

DSPLAY templates for the "Riddle" media type (answer `riddle/1` of the player gateway). A logic challenge, a countdown and then its answer; each play takes the next one of the list.

Four styles, one zip each: Mystery, Blackboard, Pop, Neon (`src/styles.js`).

```sh
npm start --workspace=templates/riddle        # dev server; `-- lousa` picks another style
npm test --workspace=templates/riddle
npm run zip:all --workspace=templates/riddle  # zips/riddle-<style>.zip
```
