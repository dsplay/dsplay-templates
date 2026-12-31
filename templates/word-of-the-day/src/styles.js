// The styles this package builds. One style is bundled per build (TEMPLATE_STYLE, see vite.config.js and scripts/run.mjs); each becomes its own
// system template in the DSPLAY CMS, with the name, description and type below. The folder of a style is src/styles/<id>/.

/** The media type these templates belong to in the DSPLAY CMS. */
export const CMS_TYPE = 'WordOfTheDay';

/** What the zips are called: zips/<ZIP_PREFIX>-<id>.zip */
export const ZIP_PREFIX = 'word-of-the-day';

export const STYLES = [
  { id: 'dictionary', name: 'Dictionary', description: 'A cream dictionary page with a classic serif.' },
  { id: 'chalkboard', name: 'Chalkboard', description: 'A green board with yellow highlights.' },
  { id: 'blue', name: 'Blue', description: 'A light blue sky with a rounded face.' },
  { id: 'sunny', name: 'Sunny', description: 'Warm yellow and orange with a rounded face.' },
];

export const DEFAULT_STYLE = STYLES[0].id;

export const findStyle = (id) => STYLES.find((style) => style.id === id);
