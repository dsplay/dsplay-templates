// The styles this package builds. One style is bundled per build (TEMPLATE_STYLE, see vite.config.js and scripts/run.mjs); each becomes its own
// system template in the DSPLAY CMS, with the name, description and type below. The folder of a style is src/styles/<id>/.

/** The media type these templates belong to in the DSPLAY CMS. */
export const CMS_TYPE = 'SafetyTip';

/** What the zips are called: zips/<ZIP_PREFIX>-<id>.zip */
export const ZIP_PREFIX = 'safety-tip';

export const STYLES = [
  { id: 'alert', name: 'Alert', description: 'Charcoal with yellow hazard stripes, a hard hat and moving lights.' },
  { id: 'sign', name: 'Safety sign', description: 'Green and white, like the safety signs of a workplace.' },
  { id: 'panel', name: 'Panel', description: 'A clean light panel with blue accents; easy to read in a bright room.' },
  { id: 'notice', name: 'Notice', description: 'A notice card floating over an orange wall.' },
];

export const DEFAULT_STYLE = STYLES[0].id;

export const findStyle = (id) => STYLES.find((style) => style.id === id);
