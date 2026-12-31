// The styles this package builds. One style is bundled per build (TEMPLATE_STYLE, see vite.config.js and scripts/run.mjs); each becomes its own
// system template in the DSPLAY CMS, with the name, description and type below. The folder of a style is src/styles/<id>/.

/** The media type these templates belong to in the DSPLAY CMS. */
export const CMS_TYPE = 'FinanceTip';

/** What the zips are called: zips/<ZIP_PREFIX>-<id>.zip */
export const ZIP_PREFIX = 'finance-tip';

export const STYLES = [
  { id: 'vault', name: 'Vault', description: 'Deep green with gold accents and moving lights.' },
  { id: 'mint', name: 'Mint', description: 'Light mint green; easy to read in a bright room.' },
  { id: 'paper', name: 'Paper', description: 'Warm paper with teal accents and rounded letters.' },
  { id: 'orange', name: 'Orange', description: 'Bold orange with white text.' },
];

export const DEFAULT_STYLE = STYLES[0].id;

export const findStyle = (id) => STYLES.find((style) => style.id === id);
