# "Digital security" template

DSPLAY templates for the "Digital security" media type (answer `digital-security-tip/1` of the player gateway): one tip, a short sentence that says why and a time bar.

Four styles, one zip each: Shield, Light, Violet and Caution (`src/styles.js`).

```sh
npm start --workspace=templates/digital-security-tip        # dev server; `-- light` picks another style
npm test --workspace=templates/digital-security-tip
npm run zip:all --workspace=templates/digital-security-tip  # zips/digital-security-tip-<style>.zip
```
