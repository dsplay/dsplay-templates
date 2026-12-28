// The styles this package builds. One style is bundled per build (TEMPLATE_STYLE, see vite.config.js and scripts/run.mjs); each becomes its own
// system template in the DSPLAY CMS, with the name, description and type below. The folder of a style is src/styles/<id>/.

/** The media type these templates belong to in the DSPLAY CMS. */
export const CMS_TYPE = 'Quiz';

/** What the zips are called: zips/<ZIP_PREFIX>-<id>.zip */
export const ZIP_PREFIX = 'quiz';

export const STYLES = [
  { id: 'stage', name: 'Stage', description: 'A TV game show: deep purple with moving spotlights and gold letters; the right answer lights up green.' },
  { id: 'bright', name: 'Bright', description: 'A light, airy screen with rounded cards and floating colour; easy to read in a bright room.' },
  { id: 'neon', name: 'Neon', description: 'A dark screen with glowing pink and cyan outlines.' },
  { id: 'chalkboard', name: 'Chalkboard', description: 'A green school board with dashed chalk frames.' },
];

export const DEFAULT_STYLE = STYLES[0].id;

export const findStyle = (id) => STYLES.find((style) => style.id === id);
