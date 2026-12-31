// The styles this package builds. One style is bundled per build (TEMPLATE_STYLE, see vite.config.js and scripts/run.mjs); each becomes its own
// system template in the DSPLAY CMS, with the name, description and type below. The folder of a style is src/styles/<id>/.

/** The media type these templates belong to in the DSPLAY CMS. */
export const CMS_TYPE = 'HealthTip';

/** What the zips are called: zips/<ZIP_PREFIX>-<id>.zip */
export const ZIP_PREFIX = 'health-tip';

export const STYLES = [
  { id: 'fresh', name: 'Fresh', description: 'Light green with a beating heart and moving lights.' },
  { id: 'sky', name: 'Sky', description: 'Light blue and calm; easy to read in a bright room.' },
  { id: 'peach', name: 'Peach', description: 'Warm peach tones with rounded letters.' },
  { id: 'energy', name: 'Energy', description: 'Vivid pink with white text.' },
];

export const DEFAULT_STYLE = STYLES[0].id;

export const findStyle = (id) => STYLES.find((style) => style.id === id);
