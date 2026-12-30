// The styles this package builds. One style is bundled per build (TEMPLATE_STYLE, see vite.config.js and scripts/run.mjs); each becomes its own
// system template in the DSPLAY CMS, with the name, description and type below. The folder of a style is src/styles/<id>/.

/** The media type these templates belong to in the DSPLAY CMS. */
export const CMS_TYPE = 'EconomicIndicators';

/** What the zips are called: zips/<ZIP_PREFIX>-<id>.zip */
export const ZIP_PREFIX = 'economic-indicators';

export const STYLES = [
  { id: 'night', name: 'Night', description: 'Dark, with blue charts.' },
  { id: 'light', name: 'Light', description: 'A clean light screen; easy to read in a bright room.' },
  { id: 'trading', name: 'Trading floor', description: 'Black and green, like a market board.' },
  { id: 'paper', name: 'Newspaper', description: 'Cream paper and dark red, like the business pages.' },
];

export const DEFAULT_STYLE = STYLES[0].id;

export const findStyle = (id) => STYLES.find((style) => style.id === id);
