# "Did you know?" template

DSPLAY templates for the "Did you know?" media type (answer `did-you-know/1` of the player gateway): one surprising fact, a short sentence about it and a time bar.

Four styles, one zip each: Lamp, Magazine, Neon and Sticky note (`src/styles.js`).

```sh
npm start --workspace=templates/did-you-know        # dev server; `-- neon` picks another style
npm test --workspace=templates/did-you-know
npm run zip:all --workspace=templates/did-you-know  # zips/did-you-know-<style>.zip
```
