// The styles this package builds. One style is bundled per build (TEMPLATE_STYLE, see vite.config.js and scripts/run.mjs); each becomes its own
// system template in the DSPLAY CMS, with the name, description and type below. The folder of a style is src/styles/<id>/.

/** The media type these templates belong to in the DSPLAY CMS. */
export const CMS_TYPE = 'SustainabilityTip';

/** What the zips are called: zips/<ZIP_PREFIX>-<id>.zip */
export const ZIP_PREFIX = 'sustainability-tip';

export const STYLES = [
  { id: 'folha', name: 'Leaf', description: 'Deep green with light leaves.' },
  { id: 'broto', name: 'Sprout', description: 'Light green with rounded letters.' },
  { id: 'oceano', name: 'Ocean', description: 'Light blue, calm and clear.' },
  { id: 'terra', name: 'Earth', description: 'Warm sand and brown tones.' },
];

export const DEFAULT_STYLE = STYLES[0].id;

export const findStyle = (id) => STYLES.find((style) => style.id === id);
