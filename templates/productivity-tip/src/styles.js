// The styles this package builds. One style is bundled per build (TEMPLATE_STYLE, see vite.config.js and scripts/run.mjs); each becomes its own
// system template in the DSPLAY CMS, with the name, description and type below. The folder of a style is src/styles/<id>/.

/** The media type these templates belong to in the DSPLAY CMS. */
export const CMS_TYPE = 'ProductivityTip';

/** What the zips are called: zips/<ZIP_PREFIX>-<id>.zip */
export const ZIP_PREFIX = 'productivity-tip';

export const STYLES = [
  { id: 'foco', name: 'Focus', description: 'Navy blue with cyan accents.' },
  { id: 'agenda', name: 'Planner', description: 'Warm white like a day planner.' },
  { id: 'nuvem', name: 'Cloud', description: 'Very light blue, easy on the eyes.' },
  { id: 'energico', name: 'Energy', description: 'Bright blue with yellow accents.' },
];

export const DEFAULT_STYLE = STYLES[0].id;

export const findStyle = (id) => STYLES.find((style) => style.id === id);
