# Quiz template

DSPLAY templates for the Quiz media type (answer `quiz/1` of the player gateway): one question, four options, a countdown, then the right answer and a short explanation.

Four styles, one zip each: Stage, Bright, Neon and Chalkboard (`src/styles.js`).

```sh
npm start --workspace=templates/quiz        # dev server; TEMPLATE_STYLE=neon picks another style
npm test --workspace=templates/quiz
npm run zip:all --workspace=templates/quiz  # zips/quiz-<style>.zip
```
