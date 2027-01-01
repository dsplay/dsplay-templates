// The styles this package builds. One style is bundled per build (TEMPLATE_STYLE, see vite.config.js and scripts/run.mjs); each becomes its own
// system template in the DSPLAY CMS, with the name, description and type below. The folder of a style is src/styles/<id>/.

/** The media type these templates belong to in the DSPLAY CMS. */
export const CMS_TYPE = 'Riddle';

/** What the zips are called: zips/<ZIP_PREFIX>-<id>.zip */
export const ZIP_PREFIX = 'riddle';

export const STYLES = [
  { id: 'misterio', name: 'Mystery', description: 'Deep purple with a yellow answer.' },
  { id: 'lousa', name: 'Blackboard', description: 'A green board with yellow highlights.' },
  { id: 'pop', name: 'Pop', description: 'Bright yellow with a rounded face.' },
  { id: 'neon', name: 'Neon', description: 'Dark blue with cyan light.' },
];

export const DEFAULT_STYLE = STYLES[0].id;

export const findStyle = (id) => STYLES.find((style) => style.id === id);
